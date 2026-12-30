# Architecture

Browser → Next.js server → FastAPI application

The frontend and API run as two processes. The backend is a modular monolith. All business features will run in one Python application, grouped by responsibility so each can be tested separately. This keeps local setup small and allows a single transaction to save an outfit and its items together.

## Current request

1. The browser requests /. Next.js runs the page on the server for every request.
2. The health helper reads BACKEND_URL and sends an uncached GET /health. The address must be reachable from the Next.js process. In separate containers, use the API service hostname instead of loopback.
3. Uvicorn handles HTTP. FastAPI dispatches to the health router, which returns a Python dictionary serialized as JSON.
4. Next.js checks for HTTP 200 and status "ok" and sends HTML to the browser. Check again reloads /. No polling or browser cross-origin permission is needed.

## Growth

Add feature packages under backend/app for accounts, wardrobe and outfits as needed. Keep HTTP parsing in routers, decisions in service functions and persistence in SQLAlchemy. Use Alembic for reviewed PostgreSQL schema changes. Future image analysis should return suggestions through the wardrobe module so users can correct them before saving.
