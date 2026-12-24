from __future__ import annotations

import logging
from typing import Annotated

from fastapi import APIRouter, Depends, Request, Response
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.config import Settings, get_settings
from app.db import get_db
from app.models import ContactMessage
from app.schemas import ContactRequest, ContactResponse, ErrorResponse
from app.security import (
    get_client_ip,
    hash_ip,
    is_honeypot_triggered,
    limiter,
    truncate_user_agent,
)
from app.services.email import EmailDeliveryError, send_contact_email

logger = logging.getLogger("portfolio.contact")

router = APIRouter(prefix="/api", tags=["contact"])


def _per_ip_limit() -> str:
    return get_settings().rate_limit_per_ip


def _global_limit() -> str:
    return get_settings().rate_limit_global


@router.post(
    "/contact",
    response_model=ContactResponse,
    responses={
        413: {"model": ErrorResponse},
        422: {"model": ErrorResponse},
        429: {"model": ErrorResponse},
        503: {"model": ErrorResponse},
    },
    summary="Submit a portfolio contact message",
)
@limiter.limit(_per_ip_limit)
@limiter.shared_limit(_global_limit, scope="contact_global")
def submit_contact(
    request: Request,
    response: Response,
    payload: ContactRequest,
    db: Annotated[Session, Depends(get_db)],
) -> ContactResponse | JSONResponse:
    del response  # Used by SlowAPI to inject X-RateLimit headers
    settings: Settings = request.app.state.settings

    # Silent honeypot trap: return normal 200 without storing or emailing
    if is_honeypot_triggered(payload.website):
        logger.info("Honeypot field triggered; dropping submission silently.")
        return ContactResponse()

    client_ip = get_client_ip(request)
    ip_digest = hash_ip(client_ip, settings.ip_hash_salt)
    user_agent = truncate_user_agent(request.headers.get("user-agent"))

    record = ContactMessage(
        name=payload.name,
        email=payload.email,
        message=payload.message,
        ip_hash=ip_digest,
        user_agent=user_agent,
        email_status="sent",
    )

    try:
        db.add(record)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        logger.error("Database write failed while storing contact submission.")
        return JSONResponse(
            status_code=503,
            content={
                "ok": False,
                "error": "Service temporarily unavailable. Please try again later.",
            },
        )

    try:
        send_contact_email(
            settings=settings,
            visitor_name=payload.name,
            visitor_email=payload.email,
            visitor_message=payload.message,
        )
        logger.info("Contact message stored and emailed.", extra={"record_id": str(record.id)})
    except EmailDeliveryError as exc:
        logger.error(
            "Email delivery failed; keeping stored contact message.",
            extra={"record_id": str(record.id), "reason": str(exc)},
        )
        record.email_status = "failed"
        try:
            db.add(record)
            db.commit()
        except SQLAlchemyError:
            db.rollback()
            logger.error(
                "Failed to update email_status after Resend failure.",
                extra={"record_id": str(record.id)},
            )

    return ContactResponse()
