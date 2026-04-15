# User Management System (MERN)

A simple full-stack **User Management System** built using the MERN stack.
The goal of this project is to implement **authentication, role-based access control (RBAC)** and basic user management features in a clean and scalable way.

---

## ✨ What this project does

This app allows different types of users to interact with the system based on their roles:

* **Admin**

  * Can create, update, and deactivate users
  * Can assign roles (admin / manager / user)
  * Has full access to the system

* **Manager** *(optional role added for better control)*

  * Can view users
  * Can update non-admin users

* **User**

  * Can only view and update their own profile

---

## 🔐 Authentication & Security

* JWT-based authentication
* Passwords are securely hashed using bcrypt
* Protected routes on both frontend and backend
* Role-based access enforced via middleware

---

## 🧩 Core Features

* User registration & login
* Role-based authorization (RBAC)
* Admin user management panel
* Profile management (update name/password)
* Soft delete (inactive users cannot log in)
* Pagination, search and filtering (users)
* Basic audit fields:

  * `createdAt`, `updatedAt`
  * `createdBy`, `updatedBy`

---

## 🛠️ Tech Stack

**Frontend**

* React (Vite)
* Redux Toolkit
* Tailwind CSS
* Axios

**Backend**

* Node.js
* Express
* MongoDB (Mongoose)
* JWT + bcrypt

---

## 📁 Project Structure

```
root/
├── backend/
├── frontend/
└── README.md
```

Backend is structured with controllers, routes, models, and middleware.
Frontend uses reusable components and centralized state management.

---

## ⚙️ Running the project locally

### 1. Clone the repo

```
git clone https://github.com/Shantanu-Kashyap/dashboard-assignment.git
cd dashboard-assignment
```

---

### 2. Setup backend

```
cd backend
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
PORT=5000
```

Run backend:

```
npm start
```

---

### 3. Setup frontend

```
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 👑 How roles work (important)

* New users always register as **"user"**
* Only **admin can change roles**
* Users cannot upgrade themselves (security reason)

---

## 🌍 Deployment

* Frontend can be deployed on **Vercel / Netlify**
* Backend can be deployed on **Render / Railway**
* Make sure to update environment variables in production

---

## 🎥 Demo

A short demo video is included showing:

* Login flow
* Admin creating users
* Role changes
* Restricted access for normal users

---

## 🧠 Notes

This project focuses more on **clean architecture and real-world backend logic** rather than just UI.
Extra care has been taken to implement proper RBAC and secure API design.

---

## 📌 Final Thoughts

This was built as part of an internship assessment to demonstrate:

* Full-stack integration
* Authentication & authorization
* API design and structure
* Clean and maintainable code

---

Thanks for checking it out 🙌
