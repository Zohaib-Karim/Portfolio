# Portfolio Contact API (`/backend`)

Production-ready, view-only FastAPI backend for **Syed Zohaib Karim's** portfolio website. It accepts contact-form submissions from visitors, stores them safely in PostgreSQL, and forwards notifications to the owner via Resend. There are no user accounts, login flows, or admin read endpoints.

---

## Architecture

- **Framework:** FastAPI + Uvicorn (Python 3.12)
- **Persistence:** SQLAlchemy 2.x (`psycopg` v3) + Alembic migrations (`contact_messages` table with UTC `created_at` index)
- **Email Delivery:** Resend HTTP API via `httpx` with `reply_to` set to the visitor's email
- **Security & Abuse Protection:**
  - Fail-fast environment config validation (`pydantic-settings`)
  - Hidden `website` honeypot trap (returns `200` silently without saving or emailing)
  - Header-injection rejection (`CR`/`LF`/`NUL`), HTML tag stripping, and control-character sanitization
  - One-way salted SHA-256 IP hashing (`ip_hash`; raw IPs are never stored) and truncated `User-Agent`
  - SlowAPI rate limiting (`5/hour` per IP + `100/hour` global cap) with `Retry-After` on `429`
  - Strict CORS allowlist, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), request body size limit (`16 KB`), and docs disabled when `ENVIRONMENT=production`
  - Structured single-line JSON logging with `X-Request-ID` (never logs message bodies or full email addresses)

---

## API Contract

### `POST /api/contact`

**Request Body (`application/json`)**

```json
{
  "name": "Alice Smith",
  "email": "alice@example.com",
  "message": "Hi Syed, I would love to discuss a Data Analyst internship opportunity.",
  "website": ""
}
```

- `name`: 2–80 characters (HTML stripped, newlines rejected)
- `email`: valid email address (newlines rejected)
- `message`: 10–2000 characters (HTML stripped)
- `website`: hidden honeypot field; must stay empty for real visitors

**Success Response (`200 OK`)**

```json
{
  "ok": true,
  "message": "Thanks! Your message has been sent."
}
```

**Error Responses (`422`, `429`, `413`, `503`)**

```json
{
  "ok": false,
  "error": "Message must be between 10 and 2000 characters."
}
```

### `GET /api/health`

**Success Response (`200 OK`)**

```json
{
  "status": "ok",
  "version": "1.0.0",
  "database": "connected"
}
```

Returns `503 Service Unavailable` with `"database": "unreachable"` if the database check fails.

---

## Environment Variables

| Variable | Required | Description | Example |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (`postgresql://` normalized to `postgresql+psycopg://`) | `postgresql+psycopg://user:pass@host:5432/portfolio` |
| `RESEND_API_KEY` | Yes | Resend API key | `re_xxxxxxxxx` |
| `OWNER_EMAIL` | Yes | Destination inbox for contact notifications | `karim.zohaib2004@gmail.com` |
| `FROM_EMAIL` | Yes | Verified sender address in Resend | `Portfolio <contact@yourdomain.com>` |
| `ALLOWED_ORIGINS` | Yes | Comma-separated CORS origins (no `*` in production) | `https://your-portfolio.vercel.app` |
| `IP_HASH_SALT` | Yes | Random secret salt (>= 8 chars) for SHA-256 IP hashing | `generate-a-32-byte-random-hex-string` |
| `ENVIRONMENT` | Yes | `development`, `staging`, or `production` | `production` |
| `APP_VERSION` | No | Version reported by `/api/health` | `1.0.0` |
| `RATE_LIMIT_PER_IP` | No | Per-IP rate limit (default `5/hour`) | `5/hour` |
| `RATE_LIMIT_GLOBAL` | No | Global cap (default `100/hour`) | `100/hour` |
| `MAX_REQUEST_BYTES` | No | Max payload size in bytes (default `16384`) | `16384` |

---

## Running Locally

### Without Docker

```bash
cd backend
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your PostgreSQL DATABASE_URL and RESEND_API_KEY
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

Run linting and tests:

```bash
ruff check .
pytest -v
```

### With Docker

```bash
cd backend
docker build -t portfolio-backend .
docker run --rm -p 8000:8000 --env-file .env portfolio-backend
```

The container automatically runs `alembic upgrade head` before starting Uvicorn.

---

## Deploying to Render (with Neon or Supabase PostgreSQL)

1. **Create PostgreSQL Database:**
   - Provision a free database on **Neon** or **Supabase**.
   - Copy the pooled/direct PostgreSQL connection string (with `?sslmode=require`).
2. **Create Resend API Key:**
   - Sign in to [Resend](https://resend.com), verify your sending domain (or use `onboarding@resend.dev` for initial testing), and create an API key.
3. **Create Render Web Service:**
   - Connect your GitHub repository in Render, set **Root Directory** to `backend`, and choose **Docker** as the runtime.
   - Set all required environment variables from the table above (`ENVIRONMENT=production`, `ALLOWED_ORIGINS=https://your-frontend-domain.com`, strong random `IP_HASH_SALT`).
   - Set **Health Check Path** to `/api/health`.
4. **Update Frontend:**
   - Set `VITE_API_URL` in your frontend deployment (e.g. Vercel) to your Render service URL (`https://your-api.onrender.com`).

---

## Testing with `curl`

```bash
# Health check
curl -i http://localhost:8000/api/health

# Valid contact submission
curl -i -X POST http://localhost:8000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Visitor",
    "email": "visitor@example.com",
    "message": "Hello! Testing the portfolio contact endpoint.",
    "website": ""
  }'
```
