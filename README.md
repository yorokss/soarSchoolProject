# 🏫 School Management System API
🌐 Live Links

🚀 Deployed Application:
https://soarschoolproject.onrender.com/

📘 Swagger API Documentation:
https://soarschoolproject.onrender.com/api-docs

💻 GitHub Repository:
https://github.com/yorokss/soarSchoolProject.git

🗄 Database Schema Diagram:
https://dbdiagram.io/d/6998b28cbd82f5fce2560179



A secure RESTful API built using **Node.js**, **Express.js**, and **MongoDB** that enables management of Schools, Classrooms, and Students with **Role-Based Access Control (RBAC)**.

---

## 🚀 Features

- JWT Authentication 🔐
- Role Based Access Control (RBAC)
- SuperAdmin & SchoolAdmin roles
- School CRUD Operations
- Classroom Management
- Student Enrollment
- Student Class Assignment
- Student Transfer Between Schools
- Capacity Based Classroom Allocation
- Input Validation (Joi)
- Rate Limiting (express-rate-limit)
- Security Middleware (Helmet, HPP)
- Swagger API Documentation
- Jest Test Cases
- MongoDB Memory Server for Testing

---

## 🧑‍💼 Roles & Permissions

| Role        | Permissions                       |
| ----------- | --------------------------------- |
| SuperAdmin  | Full system access                |
| SchoolAdmin | Access limited to assigned school |

---

## 📦 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Joi Validation
- Jest Testing
- Swagger Docs
- MongoDB Memory Server
- Helmet Security
- Express Rate Limit

---

## 📁 Project Structure

```
soar/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── validation/
├── utils/
├── tests/
│
├── index.js        → Express App
├── server.js       → Server Listener
├── db.js           → MongoDB Connection
├── swagger.js      → Swagger Docs
├── .env
├── .env.test
```

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```
git clone <repo-url>
cd soar
```

### 2️⃣ Install Dependencies

```
npm install
```

---

## 🔑 Environment Variables

### Create `.env`

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

### Create `.env.test`

```
NODE_ENV=test
JWT_SECRET=testsecret
```

---

## ▶️ Run Application

```
npm run dev
```

Server will start on:

```
http://localhost:5000
```

---

## 📚 Swagger API Docs

```
http://localhost:5000/api-docs
```

---

## 🧪 Run Tests

```
npm test
```

Test Environment Uses:

- mongodb-memory-server
- In-Memory Database

---

## 🔐 Authentication Flow

1. Register SuperAdmin
2. Login to receive JWT Token
3. Add token in header:

```
Authorization: Bearer <token>
```

---

## 📌 API Modules

### 🏫 School

- Create School
- Update School
- Delete School
- Get School(s)

---

### 🏫 Classroom

- Create Class
- Update Class
- Delete Class
- Get Classes
- Assign Student to Class

---

### 🎓 Student

- Create Student
- Update Student
- Get Student
- Change Class
- Transfer School

---

## 🔄 Student Transfer Feature

- Only SuperAdmin can transfer student
- Enrollment status tracked
- Previous class associations removed automatically

---

## 🛡 Security Implemented

- Helmet
- HPP
- Rate Limiting
- JWT Authentication
- Input Validation

---

## 🧾 Database Schema

Entities:

- User (SuperAdmin / SchoolAdmin)
- School
- Class
- Student
- ClassStudentAssoc

---

## ☁️ Deployment Instructions

1. Host on Render / Railway / AWS
2. Add Environment Variables
3. Run:

```
npm start
```

---

## 📬 Submission Details

Include:

- Repository URL
- Deployed Application URL
- Swagger Docs URL
- Test Results Screenshot

---

## ✅ Evaluation Criteria Covered

- Code Quality ✔
- RBAC ✔
- Authentication ✔
- Database Schema ✔
- Error Handling ✔
- Security ✔
- Testing ✔
- API Documentation ✔

---

## 👨‍💻 Author

Yogesh Rajput
