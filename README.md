# PERN Auth — Authentication System

Full-stack authentication system built with the PERN stack as a personal learning project.

## Features

- **Register** — User registration with bcrypt password encryption
- **Login** — JWT-based authentication stored in HTTP-only cookies
- **Logout** — Session termination by clearing cookies
- **Protected Routes** — Middleware to restrict access to authenticated users only
- **Persistent Auth State** — Login state maintained on page refresh
- **404 Page** — Catch-all route for undefined pages

## Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- React Router DOM

**Backend:**
- Node.js
- Express.js
- PostgreSQL + pgAdmin
- JWT (jsonwebtoken)
- bcrypt

## Getting Started

### Prerequisites
- Node.js
- PostgreSQL

### Installation

Clone the repository
```bash
git clone https://github.com/Maulan10/pern-login-register.git
```

Backend
```bash
cd backend
npm install
npm run dev
```

Frontend
```bash
cd frontend
npm install
npm run dev
```
