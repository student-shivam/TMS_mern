# Team Task Manager Frontend

Tech: React (Vite) + Axios + React Router (UI is built with plain CSS in `src/styles/index.css`).

## Setup

1. Go to frontend folder:
   - `cd frontend`
2. Install dependencies:
   - `npm install`
3. Create `.env`:
   - Copy `frontend/.env.example` to `frontend/.env`
   - Set `VITE_API_BASE_URL` (default `http://localhost:5000/api`)
4. Start dev server:
   - `npm run dev`

App runs on `http://localhost:5173`.

## Windows EPERM (Vite/esbuild) Fix

If you get `Error: spawn EPERM` while running `npm run dev`, it's usually Windows/OneDrive/antivirus blocking `node_modules` binaries (like `esbuild.exe`).

Try:
- Move project out of OneDrive (example: `C:\\Placement\\...`)
- Re-install: delete `node_modules` + `package-lock.json`, then `npm install`
- Add a Defender/antivirus exclusion for your project folder

## Pages / Routes

- `/login`
- `/signup`
- `/dashboard` (protected)
- `/projects` (protected; create = admin only)
- `/tasks` (protected)

## Notes

- JWT token + user saved in localStorage key `ttm_auth_v1`.
- Task assignment dropdown uses selected project's `teamMembers` from `GET /api/projects` (populated members).
