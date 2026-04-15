# 🏠 NestFind – Full Stack Rental Platform

NestFind is a full-stack web application that allows users to list, search, and manage rental properties. It provides separate dashboards for property owners and tenants with a clean and responsive user interface.

---
##  Features:
### Authentication

* User login and registration
* Google OAuth login
* Secure authentication using JWT

###  Owner Dashboard

* Add new properties with images
* View and manage property listings
* Handle booking requests

###  Tenant Dashboard

* Browse available properties
* Search and filter properties
* View detailed property information
* Wishlist feature

###  Booking System

* Tenants can request bookings
* Owners can accept/reject requests

### UI/UX

* Responsive design for all devices 📱
* Loading spinners and toast notifications
* Modern UI using Tailwind CSS

---

## 🛠 Tech Stack:

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* JWT Authentication

---

## Project Structure

```
Nest-Find/
│
├── nestfind-frontend/    # React frontend
├── config/               # Database configuration
├── controllers/          # Business logic
├── middleware/           # Authentication middleware
├── models/               # MongoDB schemas
├── routes/               # API routes
├── uploads/              # Uploaded images (ignored in GitHub)
├── app.js
├── server.js
├── package.json
```

---

## ⚙️ Setup Instructions

### 1.Clone the Repository

```
git clone https://github.com/your-username/nestfind.git
cd nestfind
```

---

### 2.Backend Setup

```
npm install
npm run dev
```

---

### 3️. Frontend Setup

```
cd nestfind-frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file in the root/backend directory

## 🚀 Future Improvements

* Real-time chat between users 💬
* Payment integration 💳
* Notification system 🔔
* Map integration 📍

---
##  Author

**Harshitha Maski**

---
##  Support

If you like this project, give it a ⭐ on GitHub!
