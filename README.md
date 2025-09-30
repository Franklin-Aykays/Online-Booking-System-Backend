
# Online Booking System – Backend Documentation

A Node.js, Express.js, and MongoDB backend for booking and managing appointments with time slots, user roles, and notifications.

---

## Table of Contents
1. Project Structure  
2. Environment Variables  
3. Models  
4. Authentication  
5. API Endpoints  
6. Middleware  
7. Utilities  
8. Error Handling  
9. Deployment Notes

---

## 1. Project Structure

```
/Backend
│
├── controllers/
│     ├── authController.js
│     ├── bookingController.js
│     ├── historyController.js
│     └── serviceController.js
│     └── slotController.js
├── models/
│     ├── Booking.js
│     ├── Service.js
│     ├── Slot.js
│     └── User.js
├── routes/
│     ├── auth.js
│     ├── booking.js
│     ├── history.js
│     ├── service.js
│     └── slot.js
├── middleware/
│     ├── auth.js
│     └── role.js
├── utils/
│     └── mailer.js
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## 2. Environment Variables (`.env`)

```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password_or_app_password
```

---

## 3. Models

### User (`models/User.js`)
- `name`: String, required
- `email`: String, required, unique
- `password`: String, required (hashed)
- `role`: String, enum: ['customer', 'provider']

### Service (`models/Service.js`)
- `name`: String, required
- `description`: String
- `provider`: ObjectId (User), required
- `price`: Number, required

### Slot (`models/Slot.js`)
- `service`: ObjectId (Service), required
- `date`: String (ISO), required
- `time`: String (e.g., '14:00'), required
- `availability`: Boolean, default: true

### Booking (`models/Booking.js`)
- `user`: ObjectId (User), required
- `slot`: ObjectId (Slot), required
- `service`: ObjectId (Service), required
- `status`: String, enum: ['booked', 'cancelled', 'rescheduled']

---

## 4. Authentication

- **Signup:** `/api/auth/signup`  
	Registers a new user (customer or provider).

- **Login:** `/api/auth/login`  
	Returns JWT token for authentication.

- **JWT Middleware:**  
	Protects routes, checks token validity.

- **Role Middleware:**  
	Restricts access to certain roles (customer/provider).

---

## 5. API Endpoints

### Auth
- `POST /api/auth/signup`  
	`{ name, email, password, role }`
- `POST /api/auth/login`  
	`{ email, password }`

### Services (Provider only)
- `POST /api/services/`  
	`{ name, description, price }`
- `GET /api/services/my`  
	Get all services for the logged-in provider

### Slots (Provider only)
- `POST /api/slots/`  
	`{ service, date, time }`  
	(Prevents overlapping slots)
- `GET /api/slots/:serviceId`  
	Get all slots for a service

### Bookings (Customer only)
- `POST /api/bookings/`  
	`{ slot, service }`  
	(Books a slot if available, sends confirmation email)
- `POST /api/bookings/cancel/:bookingId`  
	Cancel a booking
- `POST /api/bookings/reschedule/:bookingId`  
	`{ newSlot }`  
	Reschedule a booking

### History
- `GET /api/history/user`  
	(Customer) Get all bookings for the user
- `GET /api/history/provider`  
	(Provider) Get all bookings for provider’s services

---

## 6. Middleware

- **auth.js:**  
	Verifies JWT token, attaches user info to request.

- **role.js:**  
	Checks if user has required role for the route.

---

## 7. Utilities

- **mailer.js:**  
	Sends booking confirmation emails using Nodemailer and Gmail SMTP.

---

## 8. Error Handling

- All endpoints return appropriate HTTP status codes and error messages.
- Common errors: Unauthorized, Forbidden, Not Found, Validation errors (e.g., overlapping slots).

---

## 9. Deployment Notes

- Use MongoDB Atlas for cloud database.
- Set all environment variables in your deployment platform (Render, Heroku, etc.).
- For email, use Gmail App Passwords if 2FA is enabled.

---

## 10. Testing

- Use Postman or Thunder Client to test all endpoints.
- Set `Authorization: Bearer <token>` header for protected routes.
- Validate slot overlap prevention by trying to create duplicate slots.

---
