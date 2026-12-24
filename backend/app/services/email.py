from __future__ import annotations

import html

import httpx

from app.config import Settings

RESEND_EMAILS_ENDPOINT = "https://api.resend.com/emails"


class EmailDeliveryError(Exception):
    """Raised when Resend fails to accept a contact notification email."""


def _post_resend(
    *,
    url: str,
    payload: dict[str, object],
    headers: dict[str, str],
    timeout: float,
    transport: httpx.BaseTransport | None = None,
) -> httpx.Response:
    with httpx.Client(timeout=timeout, transport=transport) as client:
        return client.post(url, json=payload, headers=headers)


def send_contact_email(
    *,
    settings: Settings,
    visitor_name: str,
    visitor_email: str,
    visitor_message: str,
    transport: httpx.BaseTransport | None = None,
) -> str:
    """Send a contact notification email to the site owner via Resend HTTP API."""
    safe_name = html.escape(visitor_name)
    safe_email = html.escape(visitor_email)
    safe_message = html.escape(visitor_message).replace("\n", "<br />")

    html_body = (
        "<div style=\"font-family: Inter, -apple-system, sans-serif; line-height: 1.6; "
        "color: #0f172a; max-width: 600px;\">"
        "<h2 style=\"margin-bottom: 12px;\">New Portfolio Contact Message</h2>"
        f"<p><strong>From:</strong> {safe_name} ({safe_email})</p>"
        "<hr style=\"border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;\" />"
        f"<p style=\"white-space: pre-wrap;\">{safe_message}</p>"
        "</div>"
    )
    text_body = (
        f"New Portfolio Contact Message\n\n"
        f"From: {visitor_name} ({visitor_email})\n\n"
        f"{visitor_message}\n"
    )

    payload: dict[str, object] = {
        "from": settings.from_email,
        "to": [str(settings.owner_email)],
        "reply_to": visitor_email,
        "subject": f"Portfolio Contact from {visitor_name}",
        "html": html_body,
        "text": text_body,
    }
    headers = {
        "Authorization": f"Bearer {settings.resend_api_key}",
        "Content-Type": "application/json",
    }

    try:
        response = _post_resend(
            url=RESEND_EMAILS_ENDPOINT,
            payload=payload,
            headers=headers,
            timeout=settings.resend_timeout_seconds,
            transport=transport,
        )
    except httpx.HTTPError as exc:
        raise EmailDeliveryError(f"Resend network error: {exc.__class__.__name__}") from exc

    if response.status_code >= 400:
        raise EmailDeliveryError(f"Resend returned HTTP {response.status_code}")

    data = response.json()
    return str(data.get("id", "sent"))
