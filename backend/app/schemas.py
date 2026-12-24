from __future__ import annotations

from pydantic import BaseModel, ConfigDict, EmailStr, TypeAdapter, field_validator

from app.security import (
    contains_header_injection,
    sanitize_message_body,
    sanitize_single_line,
)

_EMAIL_ADAPTER = TypeAdapter(EmailStr)


class ContactRequest(BaseModel):
    """Incoming payload from the portfolio contact form."""

    model_config = ConfigDict(str_strip_whitespace=False, extra="ignore")

    name: str
    email: str
    message: str
    website: str = ""

    @field_validator("name")
    @classmethod
    def _validate_name(cls, value: str) -> str:
        if contains_header_injection(value):
            raise ValueError("Name cannot contain newline or control characters.")
        cleaned = sanitize_single_line(value)
        if len(cleaned) < 2 or len(cleaned) > 80:
            raise ValueError("Name must be between 2 and 80 characters.")
        return cleaned

    @field_validator("email")
    @classmethod
    def _validate_email(cls, value: str) -> str:
        if contains_header_injection(value):
            raise ValueError("Email cannot contain newline or control characters.")
        cleaned = value.strip()
        if len(cleaned) > 254:
            raise ValueError("Email address is too long.")
        validated = _EMAIL_ADAPTER.validate_python(cleaned)
        return str(validated)

    @field_validator("message")
    @classmethod
    def _validate_message(cls, value: str) -> str:
        cleaned = sanitize_message_body(value)
        if len(cleaned) < 10 or len(cleaned) > 2000:
            raise ValueError("Message must be between 10 and 2000 characters.")
        return cleaned

    @field_validator("website", mode="before")
    @classmethod
    def _coerce_website(cls, value: object) -> str:
        if value is None:
            return ""
        return str(value)


class ContactResponse(BaseModel):
    ok: bool = True
    message: str = "Thanks! Your message has been sent."


class ErrorResponse(BaseModel):
    ok: bool = False
    error: str


class HealthResponse(BaseModel):
    status: str
    version: str
    database: str
