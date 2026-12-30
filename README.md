# Reweara

A personal wardrobe assistant for students and working professionals. This first milestone displays the connection between the web app and API. No account, database or API key is required.

## Local setup

Install Node.js 24 LTS with npm and Python 3.12 with pip and venv. On Windows include the Python launcher. Open two terminals at the project root (the folder containing this README). Keep both servers running. Stop each with Ctrl+C.

### Terminal 1 — API on macOS or Linux

```sh
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn app.main:app --reload
```

### Terminal 1 — API on Windows PowerShell

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Calling the virtual environment's Python directly keeps packages local and avoids PowerShell activation settings. Visit http://127.0.0.1:8000/health for `{"status":"ok"}` or http://127.0.0.1:8000/docs for the API explorer.

### Terminal 2 — web on either platform

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000 and look for **Backend reachable**. Stop the API and click **Check again** to see **Backend unreachable**. Restart the API and retry to recover. If PowerShell blocks npm.ps1, use npm.cmd in place of npm.

The default address works without a configuration file. To change ports, copy .env.example to frontend/.env.local from the project root using `cp .env.example frontend/.env.local` or PowerShell `Copy-Item .env.example frontend/.env.local`. Set BACKEND_URL to the new origin, append e.g. `--port 8001` to the Uvicorn command and restart Next.js. Keep the origin free of path segments.

## Checks

With the API running on port 8000, open another terminal in backend and run the matching command.

- macOS/Linux — `.venv/bin/python -m unittest discover -s tests -v`
- Windows — `.\.venv\Scripts\python.exe -m unittest discover -s tests -v`

In frontend, stop the development server and run these commands in order. The last starts the production build locally.

```sh
npm run typecheck
npm run build
npm start
```

## File guide and versions

- backend/requirements.txt pins FastAPI 0.170.6 for routing and Uvicorn 0.58.0 for serving HTTP. app/main.py assembles the application, app/api/health.py defines the route and __init__.py files mark Python packages. tests/test_health.py verifies the live API.
- frontend/package.json lists scripts and direct versions. package-lock.json records the resolved dependency tree for npm ci. Next.js 16.5.3 renders React and React DOM 19.3.1. tsconfig.json enables strict TypeScript 5.9.3 with Node 24 and React 19 type definitions.
- frontend/postcss.config.mjs connects PostCSS 8.5.35 to Tailwind CSS and its plugin 4.3.5. src/app/globals.css loads Tailwind. layout.tsx supplies the page shell, page.tsx renders the status and src/lib/health.ts calls the API.
- .gitignore excludes local settings, environments and build artifacts. .env.example shows the server address. AGENTS.md records contributor guidance.
- docs/ contains [requirements](docs/SRS.md), [architecture](docs/ARCHITECTURE.md), [proposed schema](docs/DATABASE.md), [roadmap](docs/ROADMAP.md) and [verification history](docs/PROGRESS.md).
