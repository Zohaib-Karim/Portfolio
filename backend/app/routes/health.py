from __future__ import annotations

from typing import Annotated

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from app.db import check_database_health, get_db
from app.schemas import HealthResponse

router = APIRouter(prefix="/api", tags=["health"])


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Health & database readiness check",
)
def health_check(
    request: Request,
    db: Annotated[Session, Depends(get_db)],
) -> HealthResponse | JSONResponse:
    settings = request.app.state.settings
    db_ok = check_database_health(db)
    if not db_ok:
        return JSONResponse(
            status_code=503,
            content={
                "status": "degraded",
                "version": settings.app_version,
                "database": "unreachable",
            },
        )
    return HealthResponse(
        status="ok",
        version=settings.app_version,
        database="connected",
    )
