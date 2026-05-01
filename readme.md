# 🚀 Team Task Manager (Full-Stack MERN App)

A production-ready **Team Task Manager** web application where teams can create projects, assign tasks, track progress, and collaborate with **role-based access control**.

## 🔗 Live Demo

- 🌐 Frontend: *(add deployed link)*
- 🔗 Backend API: *(add API URL)*

## 📌 Features

- 🔐 Authentication & Authorization (JWT, roles: Admin/Member)
- 📁 Project management
- ✅ Task assignment + status workflow
- 📊 Dashboard & analytics
- 👤 Profile + avatar upload
- 🔔 Notifications / realtime updates (Socket.IO)

## 🛠️ Tech Stack

- Frontend: React, Vite, Axios, Chart.js
- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Other: JWT, Multer, Cloudinary (optional), Socket.IO

## ⚙️ Environment Variables

### Backend (`backend/.env`)

```bash
PORT=5000
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
ADMIN_SIGNUP_CODE=your_admin_code
BCRYPT_SALT_ROUNDS=12
```

### Frontend (`frontend/.env`)

```bash
VITE_API_URL=your_backend_url
```

## 🚀 Installation & Setup

```bash
cd backend
npm install
npm run dev

cd ../frontend
npm install
npm run dev
```

## Deploy (Render) — Backend

Backend deploy config is in `render.yaml` (repo root).

1. Render → **New +** → **Blueprint** → select this repo
2. Set env vars: `JWT_SECRET`, `MONGODB_URI`, `ADMIN_SIGNUP_CODE`
3. Deploy
4. Health check: `https://<your-render-url>/health`

## Deploy (Railway) - Backend (Recommended)

This repo includes `railway.json` at the repo root so Railway can deploy the backend using the root scripts.

1. Railway -> New Project -> Deploy from GitHub repo
2. Service (repo root) will run:
   - Build: `npm run build` (installs backend deps via `npm ci --prefix backend`)
   - Start: `npm start` (runs `backend/src/server.js`)
3. In Railway -> Variables, add:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `ADMIN_SIGNUP_CODE`
   - `JWT_EXPIRES_IN` (optional)
   - `BCRYPT_SALT_ROUNDS` (optional)
4. Deploy, then open: `https://<your-railway-backend-url>/health`

### Frontend on Railway (Optional, separate service)

Frontend can be deployed as a separate Railway service from the `frontend/` folder.

1. Railway -> New Service -> Deploy from GitHub repo
2. Set Root Directory to `frontend`
3. Add variable: `VITE_API_URL=https://<your-railway-backend-url>`
4. Deploy
