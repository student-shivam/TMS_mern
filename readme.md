# 🚀 Team Task Manager (Full-Stack MERN App)

A production-ready **Team Task Manager** web application where teams can create projects, assign tasks, track progress, and collaborate efficiently with **role-based access control**.

---

## 🔗 Live Demo

* 🌐 Frontend: *Add your deployed link here*
* 🔗 Backend API: *Add your API URL here*

---

## 📌 Features

### 🔐 Authentication & Authorization

* User Signup / Login (JWT-based)
* Role-based access:

  * **Admin** → Manage projects & tasks
  * **Member** → Work on assigned tasks

### 📁 Project Management

* Create & manage projects
* Add team members
* View all projects

### ✅ Task Management

* Admin creates & assigns tasks
* Status workflow:

  * Pending → In Progress → Completed
* Due date tracking
* Task filtering & search

### 📊 Dashboard & Analytics

* Total / Completed / Pending tasks
* Weekly progress charts
* Overdue alerts

### 👤 Profile System

* Update profile details
* Upload profile picture (Cloud storage)

### 🔔 Notifications

* Task assignment alerts
* Real-time updates

### 🕒 Activity Logs

* Track all actions:

  * Task created
  * Status updated
  * Changes history

### 📅 Calendar View

* Tasks displayed in calendar format
* Due dates highlighted

---

## 🛠️ Tech Stack

### Frontend:

* React.js
* CSS (Custom styling)
* Axios
* Chart.js

### Backend:

* Node.js
* Express.js
* MongoDB (Mongoose)

### Other Tools:

* JWT Authentication
* Multer (file upload)
* Cloudinary (image storage)
* Socket.IO (real-time updates)

---

## 📂 Folder Structure

```
project-root/
│
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│
└── README.md
```

---

## ⚙️ Environment Variables

### Backend (.env)

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env)

```
VITE_API_URL=your_backend_url
```

---

## 🚀 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/team-task-manager.git
cd team-task-manager
```

### 2️⃣ Backend setup

```bash
cd backend
npm install
npm run dev
```

### 3️⃣ Frontend setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🌍 Deployment

* **Backend:** Railway
* **Frontend:** Vercel / Netlify

Steps:

1. Push code to GitHub
2. Deploy backend on Railway
3. Deploy frontend on Vercel
4. Update API URL in frontend

---

## 🧪 Testing

* Test APIs using Postman
* Check:

  * Authentication
  * Task creation & updates
  * File upload
  * Dashboard

---

## 📸 Screenshots

*Add screenshots of your app here*

---

## 💡 Future Improvements

* Drag & drop task management
* Email notifications
* Team chat system

---

## 👨‍💻 Author

**Ravindra Yadav**

* GitHub: *Add your GitHub link*
* LinkedIn: *Add your LinkedIn*

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and support!

---
