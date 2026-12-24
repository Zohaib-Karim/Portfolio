from __future__ import annotations

import hashlib
import html
import re

from fastapi import Request
from slowapi import Limiter

_HEADER_INJECTION_RE = re.compile(r"[\r\n\x00]")
_HTML_TAG_RE = re.compile(r"<[^>]*>")
_CONTROL_CHARS_INLINE_RE = re.compile(r"[\x00-\x1f\x7f]")
_CONTROL_CHARS_MULTILINE_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
_MULTI_SPACE_RE = re.compile(r"[ \t]+")


def contains_header_injection(value: str) -> bool:
    """Detect CR, LF, or NUL bytes commonly used in SMTP/HTTP header injection."""
    return bool(_HEADER_INJECTION_RE.search(value))


def strip_html_tags(value: str) -> str:
    """Iteratively remove HTML tags and unescape entities cleanly."""
    cleaned = value
    # Repeat until stable to avoid nested payloads like <<script>>
    for _ in range(5):
        next_val = _HTML_TAG_RE.sub("", cleaned)
        if next_val == cleaned:
            break
        cleaned = next_val
    return html.unescape(cleaned).replace("<", "").replace(">", "")


def sanitize_single_line(value: str) -> str:
    """Sanitize a single-line field (e.g., name) after header-injection checks."""
    no_html = strip_html_tags(value)
    no_ctrl = _CONTROL_CHARS_INLINE_RE.sub(" ", no_html)
    return _MULTI_SPACE_RE.sub(" ", no_ctrl).strip()


def sanitize_message_body(value: str) -> str:
    """Sanitize multi-line message text while preserving intentional line breaks."""
    no_html = strip_html_tags(value)
    normalized_newlines = no_html.replace("\r\n", "\n").replace("\r", "\n")
    no_ctrl = _CONTROL_CHARS_MULTILINE_RE.sub("", normalized_newlines)
    # Collapse excessive blank lines to keep emails readable
    collapsed = re.sub(r"\n{3,}", "\n\n", no_ctrl)
    return collapsed.strip()


def is_honeypot_triggered(website: str | None) -> bool:
    """Return True when a bot fills the hidden honeypot field."""
    return bool(website and website.strip())


def get_client_ip(request: Request) -> str:
    """Extract client IP safely, honoring the first X-Forwarded-For hop."""
    forwarded_for = request.headers.get("x-forwarded-for")
    if forwarded_for:
        first_hop = forwarded_for.split(",")[0].strip()
        if first_hop:
            return first_hop
    real_ip = request.headers.get("x-real-ip")
    if real_ip and real_ip.strip():
        return real_ip.strip()
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


def hash_ip(ip_address: str, salt: str) -> str:
    """Compute a one-way salted SHA-256 hash of a client IP address."""
    digest = hashlib.sha256(f"{salt}:{ip_address}".encode())
    return digest.hexdigest()


def truncate_user_agent(user_agent: str | None, max_length: int = 256) -> str | None:
    """Sanitize and truncate the User-Agent header before persistence."""
    if not user_agent:
        return None
    cleaned = _CONTROL_CHARS_INLINE_RE.sub("", user_agent).strip()
    if not cleaned:
        return None
    return cleaned[:max_length]


def create_limiter() -> Limiter:
    """Create a SlowAPI Limiter keyed by extracted client IP."""
    return Limiter(key_func=get_client_ip, headers_enabled=True)


limiter = create_limiter()
