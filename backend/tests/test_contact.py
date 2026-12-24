from __future__ import annotations

from typing import Any

import httpx
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select

from app.config import Settings, get_settings
from app.models import ContactMessage
from app.services import email as email_service


class _FakeResendResponse:
    def __init__(self, status_code: int = 200, payload: dict[str, Any] | None = None) -> None:
        self.status_code = status_code
        self._payload = payload or {"id": "email_123"}

    def json(self) -> dict[str, Any]:
        return self._payload


def _get_saved_messages(app_instance) -> list[ContactMessage]:
    with app_instance.state.session_factory() as session:
        return list(session.scalars(select(ContactMessage)).all())


def test_valid_submission_saves_row_and_sends_email(
    client: TestClient,
    app_instance,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    captured: dict[str, Any] = {}

    def fake_post_resend(*, url: str, payload: dict[str, Any], headers: dict[str, str], **_kw):
        captured["url"] = url
        captured["json"] = payload
        captured["headers"] = headers
        return _FakeResendResponse(status_code=200, payload={"id": "msg_abc"})

    monkeypatch.setattr(email_service, "_post_resend", fake_post_resend)

    response = client.post(
        "/api/contact",
        json={
            "name": "  <b>Alice</b> Smith  ",
            "email": "alice@example.com",
            "message": "Hello! I saw your <i>analytics</i> portfolio and would like to connect.",
            "website": "",
        },
        headers={
            "X-Forwarded-For": "203.0.113.42",
            "User-Agent": "TestBrowser/1.0",
        },
    )

    assert response.status_code == 200
    assert response.json() == {
        "ok": True,
        "message": "Thanks! Your message has been sent.",
    }

    rows = _get_saved_messages(app_instance)
    assert len(rows) == 1
    row = rows[0]
    assert row.name == "Alice Smith"
    assert row.email == "alice@example.com"
    assert "<i>" not in row.message
    assert "analytics" in row.message
    assert row.email_status == "sent"
    assert row.user_agent == "TestBrowser/1.0"
    assert len(row.ip_hash) == 64
    assert "203.0.113.42" not in row.ip_hash

    assert captured["url"] == "https://api.resend.com/emails"
    assert captured["json"]["reply_to"] == "alice@example.com"
    assert captured["json"]["to"] == ["owner@example.com"]


@pytest.mark.parametrize(
    ("payload", "expected_status"),
    [
        (
            {
                "name": "Alice",
                "email": "not-an-email",
                "message": "Valid message length here.",
                "website": "",
            },
            422,
        ),
        (
            {
                "name": "Alice",
                "email": "alice@example.com",
                "message": "Too short",
                "website": "",
            },
            422,
        ),
        (
            {
                "name": "Alice",
                "email": "alice@example.com",
                "message": "x" * 2001,
                "website": "",
            },
            422,
        ),
        (
            {
                "name": "A",
                "email": "alice@example.com",
                "message": "Valid message length here.",
                "website": "",
            },
            422,
        ),
    ],
)
def test_invalid_inputs_return_422(
    client: TestClient,
    app_instance,
    payload: dict[str, str],
    expected_status: int,
) -> None:
    response = client.post("/api/contact", json=payload)
    assert response.status_code == expected_status
    body = response.json()
    assert body["ok"] is False
    assert isinstance(body["error"], str) and len(body["error"]) > 0
    assert _get_saved_messages(app_instance) == []


def test_honeypot_filled_returns_200_without_saving_or_emailing(
    client: TestClient,
    app_instance,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    called = False

    def fake_post_resend(*_args, **_kwargs):
        nonlocal called
        called = True
        return _FakeResendResponse()

    monkeypatch.setattr(email_service, "_post_resend", fake_post_resend)

    response = client.post(
        "/api/contact",
        json={
            "name": "Spam Bot",
            "email": "bot@spam.example",
            "message": "Buy cheap traffic right now!",
            "website": "https://spam.example",
        },
    )

    assert response.status_code == 200
    assert response.json() == {
        "ok": True,
        "message": "Thanks! Your message has been sent.",
    }
    assert called is False
    assert _get_saved_messages(app_instance) == []


@pytest.mark.parametrize(
    "bad_payload",
    [
        {
            "name": "Alice\r\nBcc: attacker@evil.com",
            "email": "alice@example.com",
            "message": "Trying header injection via name.",
            "website": "",
        },
        {
            "name": "Alice",
            "email": "alice@example.com\nCc: attacker@evil.com",
            "message": "Trying header injection via email.",
            "website": "",
        },
    ],
)
def test_header_injection_rejected_with_422(
    client: TestClient,
    app_instance,
    bad_payload: dict[str, str],
) -> None:
    response = client.post("/api/contact", json=bad_payload)
    assert response.status_code == 422
    assert response.json()["ok"] is False
    assert _get_saved_messages(app_instance) == []


def test_rate_limit_returns_429_with_retry_after(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        email_service,
        "_post_resend",
        lambda *_args, **_kwargs: _FakeResendResponse(),
    )

    valid_payload = {
        "name": "Alice",
        "email": "alice@example.com",
        "message": "Checking rate limiter behavior on contact route.",
        "website": "",
    }

    for _ in range(5):
        res = client.post(
            "/api/contact",
            json=valid_payload,
            headers={"X-Forwarded-For": "198.51.100.77"},
        )
        assert res.status_code == 200

    blocked = client.post(
        "/api/contact",
        json=valid_payload,
        headers={"X-Forwarded-For": "198.51.100.77"},
    )
    assert blocked.status_code == 429
    assert blocked.json()["ok"] is False
    assert "error" in blocked.json()
    assert "Retry-After" in blocked.headers


def test_email_failure_keeps_saved_row_with_failed_status_and_returns_200(
    client: TestClient,
    app_instance,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def failing_post(*_args, **_kwargs):
        return _FakeResendResponse(status_code=500, payload={"message": "Resend error"})

    monkeypatch.setattr(email_service, "_post_resend", failing_post)

    response = client.post(
        "/api/contact",
        json={
            "name": "Bob Builder",
            "email": "bob@example.com",
            "message": "Testing graceful fallback when Resend returns an error.",
            "website": "",
        },
    )

    assert response.status_code == 200
    assert response.json() == {
        "ok": True,
        "message": "Thanks! Your message has been sent.",
    }

    rows = _get_saved_messages(app_instance)
    assert len(rows) == 1
    assert rows[0].email_status == "failed"


def test_oversized_payload_returns_413(client: TestClient) -> None:
    oversized_message = "a" * 20_000
    response = client.post(
        "/api/contact",
        json={
            "name": "Alice",
            "email": "alice@example.com",
            "message": oversized_message,
            "website": "",
        },
    )
    assert response.status_code == 413
    assert response.json()["ok"] is False


def test_config_rejects_wildcard_cors_in_production() -> None:
    with pytest.raises(ValueError, match="ALLOWED_ORIGINS"):
        Settings(
            database_url="sqlite:///./test.db",
            resend_api_key="re_123",
            owner_email="owner@example.com",
            from_email="Portfolio <noreply@example.com>",
            allowed_origins="*",
            ip_hash_salt="long-salt-1234",
            environment="production",
        )


def test_missing_required_env_fails_fast(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("RESEND_API_KEY", raising=False)
    monkeypatch.delenv("IP_HASH_SALT", raising=False)
    get_settings.cache_clear()
    with pytest.raises(RuntimeError, match="Configuration validation failed"):
        get_settings()
    get_settings.cache_clear()


def test_resend_email_service_with_mock_transport(test_settings: Settings) -> None:
    captured_auth = ""
    captured_body = b""

    def handler(request: httpx.Request) -> httpx.Response:
        nonlocal captured_auth, captured_body
        captured_auth = request.headers.get("authorization", "")
        captured_body = request.content
        return httpx.Response(200, json={"id": "resend_ok_1"})

    transport = httpx.MockTransport(handler)
    msg_id = email_service.send_contact_email(
        settings=test_settings,
        visitor_name="Zohaib",
        visitor_email="visitor@example.com",
        visitor_message="Hello <script>alert(1)</script>",
        transport=transport,
    )
    assert msg_id == "resend_ok_1"
    assert captured_auth == f"Bearer {test_settings.resend_api_key}"
    assert b"&lt;script&gt;alert(1)&lt;/script&gt;" in captured_body


def test_db_failure_returns_503_without_stack_trace(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    from sqlalchemy.exc import OperationalError

    def broken_commit(_self) -> None:
        raise OperationalError("SELECT 1", {}, Exception("sensitive db credentials"))

    from sqlalchemy.orm import Session

    monkeypatch.setattr(Session, "commit", broken_commit)

    response = client.post(
        "/api/contact",
        json={
            "name": "Alice",
            "email": "alice@example.com",
            "message": "Testing database failure handling and clean 503 response.",
            "website": "",
        },
    )
    assert response.status_code == 503
    body = response.json()
    assert body["ok"] is False
    assert "sensitive db credentials" not in body["error"]


def test_alembic_migration_creates_table_and_index(
    tmp_path,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    from alembic.config import Config
    from sqlalchemy import create_engine, inspect

    from alembic import command

    db_file = tmp_path / "alembic_verify.db"
    db_url = f"sqlite:///{db_file.as_posix()}"
    monkeypatch.setenv("DATABASE_URL", db_url)

    alembic_cfg = Config("alembic.ini")
    command.upgrade(alembic_cfg, "head")

    engine = create_engine(db_url)
    try:
        inspector = inspect(engine)
        assert "contact_messages" in inspector.get_table_names()
        indexes = {idx["name"] for idx in inspector.get_indexes("contact_messages")}
        assert "ix_contact_messages_created_at" in indexes
    finally:
        engine.dispose()

