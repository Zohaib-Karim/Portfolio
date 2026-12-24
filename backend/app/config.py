from __future__ import annotations

from functools import lru_cache
from typing import Literal

from pydantic import EmailStr, Field, ValidationError, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


def normalize_database_url(url: str) -> str:
    """Normalize PostgreSQL URLs to use the psycopg v3 SQLAlchemy dialect."""
    trimmed = url.strip()
    if trimmed.startswith("postgres://"):
        return "postgresql+psycopg://" + trimmed[len("postgres://") :]
    if trimmed.startswith("postgresql://"):
        return "postgresql+psycopg://" + trimmed[len("postgresql://") :]
    return trimmed


class Settings(BaseSettings):
    """Application configuration loaded strictly from environment variables."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # Required environment variables (fail fast if absent or blank)
    database_url: str = Field(..., min_length=1)
    resend_api_key: str = Field(..., min_length=1)
    owner_email: EmailStr
    from_email: str = Field(..., min_length=3)
    allowed_origins: str = Field(..., min_length=1)
    ip_hash_salt: str = Field(..., min_length=8)
    environment: Literal["development", "staging", "production"]

    # Optional operational tuning
    app_version: str = Field(default="1.0.0", min_length=1)
    rate_limit_per_ip: str = Field(default="5/hour", min_length=1)
    rate_limit_global: str = Field(default="100/hour", min_length=1)
    max_request_bytes: int = Field(default=16_384, ge=1024, le=1_048_576)
    resend_timeout_seconds: float = Field(default=10.0, gt=0.5, le=30.0)

    @field_validator(
        "database_url",
        "resend_api_key",
        "from_email",
        "allowed_origins",
        "ip_hash_salt",
        mode="before",
    )
    @classmethod
    def _strip_required_strings(cls, value: object) -> object:
        if isinstance(value, str):
            stripped = value.strip()
            if not stripped:
                raise ValueError("must not be blank")
            return stripped
        return value

    @field_validator("database_url")
    @classmethod
    def _normalize_db_url(cls, value: str) -> str:
        return normalize_database_url(value)

    @field_validator("environment", mode="before")
    @classmethod
    def _lowercase_env(cls, value: object) -> object:
        if isinstance(value, str):
            return value.strip().lower()
        return value

    @field_validator("allowed_origins")
    @classmethod
    def _validate_origins(cls, value: str) -> str:
        origins = [origin.strip() for origin in value.split(",") if origin.strip()]
        if not origins:
            raise ValueError("ALLOWED_ORIGINS must contain at least one origin")
        return ",".join(origins)

    @model_validator(mode="after")
    def _validate_production_cors(self) -> Settings:
        if self.environment == "production" and "*" in self.allowed_origins_list:
            raise ValueError("ALLOWED_ORIGINS cannot contain '*' in production")
        return self

    @property
    def allowed_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]

    @property
    def is_production(self) -> bool:
        return self.environment == "production"


@lru_cache
def get_settings() -> Settings:
    """Load and validate environment configuration, failing fast on missing fields."""
    try:
        return Settings()  # type: ignore[call-arg]
    except ValidationError as exc:
        missing_or_invalid = [
            ".".join(str(part) for part in err["loc"]).upper() + f": {err['msg']}"
            for err in exc.errors()
        ]
        detail = "; ".join(missing_or_invalid)
        raise RuntimeError(
            f"Configuration validation failed. Check required environment variables ({detail})."
        ) from exc
