# Autotag Backend (FastAPI)

## Quickstart
```bash
cd api
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# Run from repo root so package imports resolve
uvicorn api.main:app --reload --port 8000
```

## Environment variables
- `DATABASE_URL` (default `sqlite:///./autotag.db`)
- `SECRET_KEY` (change in production)
- `ACCESS_TOKEN_EXPIRE_MINUTES` (default `480`)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` for the seeded admin.
- `CORS_ORIGINS` comma-separated origins (default `*`).

## API highlights
- `POST /auth/register` create a user.
- `POST /auth/login` (OAuth2 password) returns Bearer token.
- `GET /products` list products (auth required), plus CRUD at `/products/{id}`.
- `GET /health` readiness probe.
