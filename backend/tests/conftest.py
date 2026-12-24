from __future__ import annotations

import os
from collections.abc import Generator
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

# Set required env vars before importing app.main so startup validation succeeds in tests.
os.environ.setdefault("DATABASE_URL", "sqlite:///:memory:")
os.environ.setdefault("RESEND_API_KEY", "re_test_key_123456")
os.environ.setdefault("OWNER_EMAIL", "owner@example.com")
os.environ.setdefault("FROM_EMAIL", "Portfolio <noreply@example.com>")
os.environ.setdefault("ALLOWED_ORIGINS", "http://localhost:5173")
os.environ.setdefault("IP_HASH_SALT", "test-secret-salt-value-12345")
os.environ.setdefault("ENVIRONMENT", "development")

from app.config import Settings, get_settings  # noqa: E402
from app.main import create_app  # noqa: E402
from app.models import Base  # noqa: E402
from app.security import limiter  # noqa: E402


@pytest.fixture()
def test_settings(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Settings:
    db_path = tmp_path / "test_portfolio.db"
    db_url = f"sqlite:///{db_path.as_posix()}"

    monkeypatch.setenv("DATABASE_URL", db_url)
    monkeypatch.setenv("RESEND_API_KEY", "re_test_key_123456")
    monkeypatch.setenv("OWNER_EMAIL", "owner@example.com")
    monkeypatch.setenv("FROM_EMAIL", "Portfolio <noreply@example.com>")
    monkeypatch.setenv("ALLOWED_ORIGINS", "http://localhost:5173")
    monkeypatch.setenv("IP_HASH_SALT", "test-secret-salt-value-12345")
    monkeypatch.setenv("ENVIRONMENT", "development")
    monkeypatch.setenv("RATE_LIMIT_PER_IP", "5/hour")
    monkeypatch.setenv("RATE_LIMIT_GLOBAL", "100/hour")

    get_settings.cache_clear()
    settings = get_settings()
    return settings


@pytest.fixture()
def app_instance(test_settings: Settings):
    limiter.reset()
    application = create_app(settings_override=test_settings)
    Base.metadata.create_all(bind=application.state.engine)
    yield application
    application.state.engine.dispose()
    limiter.reset()
    get_settings.cache_clear()


@pytest.fixture()
def client(app_instance) -> Generator[TestClient, None, None]:
    with TestClient(app_instance) as test_client:
        yield test_client
