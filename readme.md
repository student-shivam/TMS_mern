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

