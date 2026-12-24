from __future__ import annotations

import contextvars
import json
import logging
import time
import uuid
from datetime import UTC, datetime

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi.errors import RateLimitExceeded
from sqlalchemy.exc import SQLAlchemyError
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.types import ASGIApp, Message, Receive, Scope, Send

from app.config import Settings, get_settings
from app.db import build_engine, build_session_factory
from app.routes.contact import router as contact_router
from app.routes.health import router as health_router
from app.security import limiter

request_id_ctx: contextvars.ContextVar[str] = contextvars.ContextVar("request_id", default="-")


class JsonLogFormatter(logging.Formatter):
    """Structured single-line JSON log formatter with request ID correlation."""

    _RESERVED = {
        "name",
        "msg",
        "args",
        "levelname",
        "levelno",
        "pathname",
        "filename",
        "module",
        "exc_info",
        "exc_text",
        "stack_info",
        "lineno",
        "funcName",
        "created",
        "msecs",
        "relativeCreated",
        "thread",
        "threadName",
        "processName",
        "process",
        "taskName",
    }

    def format(self, record: logging.LogRecord) -> str:
        payload: dict[str, object] = {
            "timestamp": datetime.now(UTC).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "request_id": request_id_ctx.get("-"),
            "message": record.getMessage(),
        }
        for key, value in record.__dict__.items():
            if key not in self._RESERVED and not key.startswith("_"):
                payload[key] = value
        return json.dumps(payload, default=str)


def configure_logging() -> None:
    """Configure root and portfolio loggers to emit structured JSON."""
    handler = logging.StreamHandler()
    handler.setFormatter(JsonLogFormatter())
    root = logging.getLogger()
    root.handlers.clear()
    root.addHandler(handler)
    root.setLevel(logging.INFO)


class MaxBodySizeMiddleware:
    """ASGI middleware rejecting requests whose body exceeds max_bytes."""

    def __init__(self, app: ASGIApp, max_bytes: int) -> None:
        self.app = app
        self.max_bytes = max_bytes

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        headers = {k.lower(): v for k, v in scope.get("headers", [])}
        content_length = headers.get(b"content-length")
        if content_length is not None:
            try:
                if int(content_length) > self.max_bytes:
                    response = JSONResponse(
                        status_code=413,
                        content={"ok": False, "error": "Request payload is too large."},
                    )
                    await response(scope, receive, send)
                    return
            except ValueError:
                pass

        received_bytes = 0

        async def limited_receive() -> Message:
            nonlocal received_bytes
            message = await receive()
            if message["type"] == "http.request":
                received_bytes += len(message.get("body", b""))
                if received_bytes > self.max_bytes:
                    raise _PayloadTooLargeError()
            return message

        try:
            await self.app(scope, limited_receive, send)
        except _PayloadTooLargeError:
            response = JSONResponse(
                status_code=413,
                content={"ok": False, "error": "Request payload is too large."},
            )
            await response(scope, receive, send)


class _PayloadTooLargeError(Exception):
    pass


def _extract_retry_after(exc: RateLimitExceeded) -> str:
    detail = getattr(exc, "detail", "") or ""
    if "hour" in detail:
        return "3600"
    if "minute" in detail:
        return "60"
    return "3600"


def create_app(settings_override: Settings | None = None) -> FastAPI:
    """Create and configure the FastAPI application instance."""
    configure_logging()
    logger = logging.getLogger("portfolio.app")
    settings = settings_override or get_settings()

    app = FastAPI(
        title="Syed Zohaib Karim — Portfolio API",
        version=settings.app_version,
        docs_url=None if settings.is_production else "/docs",
        redoc_url=None if settings.is_production else "/redoc",
        openapi_url=None if settings.is_production else "/openapi.json",
    )

    engine = build_engine(settings.database_url)
    app.state.settings = settings
    app.state.engine = engine
    app.state.session_factory = build_session_factory(engine)
    app.state.limiter = limiter

    # CORS restricted strictly to configured origins and GET/POST
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.allowed_origins_list,
        allow_credentials=False,
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type"],
    )

    # Enforce body size ceiling before route parsing
    app.add_middleware(MaxBodySizeMiddleware, max_bytes=settings.max_request_bytes)

    @app.middleware("http")
    async def security_and_request_context(request: Request, call_next):
        req_id = request.headers.get("x-request-id") or str(uuid.uuid4())
        token = request_id_ctx.set(req_id)
        start = time.perf_counter()
        try:
            response = await call_next(request)
        finally:
            request_id_ctx.reset(token)

        duration_ms = round((time.perf_counter() - start) * 1000, 2)
        response.headers["X-Request-ID"] = req_id
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"

        logger.info(
            "HTTP request completed",
            extra={
                "request_id": req_id,
                "method": request.method,
                "path": request.url.path,
                "status_code": response.status_code,
                "duration_ms": duration_ms,
            },
        )
        return response

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(_request: Request, exc: RequestValidationError):
        errors = exc.errors()
        first_msg = errors[0].get("msg", "Invalid input.") if errors else "Invalid input."
        cleaned_msg = first_msg.removeprefix("Value error, ").strip()
        return JSONResponse(
            status_code=422,
            content={"ok": False, "error": cleaned_msg},
        )

    @app.exception_handler(RateLimitExceeded)
    async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
        response = JSONResponse(
            status_code=429,
            content={
                "ok": False,
                "error": "Too many messages sent. Please try again later.",
            },
        )
        view_rate_limit = getattr(request.state, "view_rate_limit", None)
        if view_rate_limit is not None:
            response = request.app.state.limiter._inject_headers(response, view_rate_limit)
        if "retry-after" not in {k.lower() for k in response.headers}:
            response.headers["Retry-After"] = _extract_retry_after(exc)
        return response

    @app.exception_handler(SQLAlchemyError)
    async def sqlalchemy_exception_handler(_request: Request, _exc: SQLAlchemyError):
        logger.error("Unhandled database error during request processing.")
        return JSONResponse(
            status_code=503,
            content={
                "ok": False,
                "error": "Service temporarily unavailable. Please try again later.",
            },
        )

    @app.exception_handler(StarletteHTTPException)
    async def http_exception_handler(_request: Request, exc: StarletteHTTPException):
        detail = exc.detail if isinstance(exc.detail, str) else "Request failed."
        return JSONResponse(
            status_code=exc.status_code,
            content={"ok": False, "error": detail},
        )

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(_request: Request, exc: Exception):
        logger.error(
            "Unhandled server exception",
            extra={"error_type": exc.__class__.__name__},
        )
        return JSONResponse(
            status_code=500,
            content={"ok": False, "error": "An unexpected error occurred."},
        )

    app.include_router(health_router)
    app.include_router(contact_router)

    return app


app = create_app()
