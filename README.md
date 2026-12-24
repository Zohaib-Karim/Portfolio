# Syed Zohaib Karim — Portfolio

Personal portfolio website for showcasing my work, experience, education, skills, and contact details.

## Project structure

- `frontend/` — React 19, TypeScript, and Vite portfolio site.
- `backend/` — FastAPI contact API. It stores submissions in PostgreSQL and sends email notifications through Resend.

## Run locally

### Frontend

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

The frontend runs locally at the URL printed by Vite. To send contact submissions to a local backend, set `VITE_API_URL` in `frontend/.env` to `http://localhost:8000`.

### Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Fill in the required values in `backend/.env`, then run:

```powershell
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

The backend requires PostgreSQL and a Resend API key for email notifications. See [`backend/README.md`](backend/README.md) for the API contract and full configuration details.

## Checks

```powershell
cd frontend
npm run build
npm run lint
```

```powershell
cd backend
ruff check .
pytest
```

## Deployment

The frontend can be deployed as a Vite static site (for example, on Vercel). The FastAPI backend can be deployed as a Docker web service (for example, on Render) with a managed PostgreSQL database.

Configure secrets in the hosting provider dashboard; do not commit `.env` files. Set `VITE_API_URL` to the deployed backend URL and set the backend's `ALLOWED_ORIGINS` to the deployed frontend origin. The backend deployment also needs the database URL, Resend API key, owner email, verified sender address, IP hash salt, and `ENVIRONMENT=production`.

## Contact form

The contact form submits to `POST /api/contact`. On success, the backend stores the message and sends an email notification. The form needs the backend deployed and configured to deliver messages.
