from __future__ import annotations

from fastapi.testclient import TestClient


def test_health_endpoint_returns_200_and_security_headers(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "version": "1.0.0",
        "database": "connected",
    }
    assert response.headers["X-Content-Type-Options"] == "nosniff"
    assert response.headers["X-Frame-Options"] == "DENY"
    assert response.headers["Referrer-Policy"] == "strict-origin-when-cross-origin"
    assert "X-Request-ID" in response.headers


def test_docs_disabled_in_production(tmp_path, monkeypatch) -> None:
    from app.config import get_settings
    from app.main import create_app
    from app.models import Base

    db_path = tmp_path / "prod_test.db"
    monkeypatch.setenv("DATABASE_URL", f"sqlite:///{db_path.as_posix()}")
    monkeypatch.setenv("RESEND_API_KEY", "re_test_key_123456")
    monkeypatch.setenv("OWNER_EMAIL", "owner@example.com")
    monkeypatch.setenv("FROM_EMAIL", "Portfolio <noreply@example.com>")
    monkeypatch.setenv("ALLOWED_ORIGINS", "https://example.com")
    monkeypatch.setenv("IP_HASH_SALT", "prod-secret-salt-value-12345")
    monkeypatch.setenv("ENVIRONMENT", "production")

    get_settings.cache_clear()
    prod_app = create_app()
    Base.metadata.create_all(bind=prod_app.state.engine)

    try:
        with TestClient(prod_app) as prod_client:
            assert prod_client.get("/docs").status_code == 404
            assert prod_client.get("/openapi.json").status_code == 404
            assert prod_client.get("/api/health").status_code == 200
    finally:
        prod_app.state.engine.dispose()
        get_settings.cache_clear()
