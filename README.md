# DocAppoint - Server API

Backend REST API for the DocAppoint Doctor Appointment Booking System.

## 🔗 Base URL
`https://docappoint-server.onrender.com`

## 🛠️ Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## 🚀 Run Locally
```bash
npm install
cp .env.example .env
# Fill in MongoDB URI and JWT secret
npm run dev
```

## 📡 API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/auth/social-login | Google login |
| POST | /api/auth/logout | Logout |
| PUT | /api/auth/update-profile | Update profile |
| GET | /api/doctors | Get all doctors |
| GET | /api/doctors/top-rated | Get top 3 doctors |
| GET | /api/doctors/:id | Get single doctor |
| POST | /api/doctors/seed | Seed sample doctors |
| POST | /api/appointments | Book appointment (protected) |
| GET | /api/appointments/my-appointments | Get user bookings (protected) |
| PUT | /api/appointments/:id | Update booking (protected) |
| DELETE | /api/appointments/:id | Delete booking (protected) |
| GET | /api/reviews/:doctorId | Get doctor reviews |
| POST | /api/reviews | Add review (protected) |
