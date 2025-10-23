# OneYes Backend (Express + MongoDB)

A Node.js + Express API with MongoDB (Mongoose) for the OneYes ITI Management System.

## Features

- JWT Authentication (login, me) with role-based guard
- Students CRUD (pagination, search, filters)
- Trades CRUD
- Fee Structures CRUD
- Invoices CRUD with auto-numbering
- Basic Stats endpoints (admin, student, guest)
- Health check endpoint

## Requirements

- Node.js 18+
- MongoDB (local or Atlas)

## Setup

1. Install dependencies

```powershell
cd backend
npm install
```

2. Create .env

```powershell
Copy-Item .env.sample .env
```

Edit `.env` to set `MONGO_URI`, `JWT_SECRET`, etc.

3. Start MongoDB (if local)

```powershell
# Default local service; adjust if needed
# On Windows, ensure MongoDB service is running
```

4. Seed admin (optional, dev)

```powershell
npm run dev
# In another terminal, call the seed route (use curl or Postman)
# POST http://localhost:4000/api/auth/seed-admin
```

5. Run the server (development)

```powershell
npm run dev
```

Server runs on http://localhost:4000

## API Overview

- Auth

  - POST /api/auth/login
  - GET /api/auth/me
  - POST /api/auth/seed-admin (dev)

- Students

  - GET /api/students?q=&page=&limit=&trade=&status=&year=
  - GET /api/students/:id
  - POST /api/students
  - PUT /api/students/:id
  - DELETE /api/students/:id

- Trades

  - GET /api/trades?q=
  - GET /api/trades/:id
  - POST /api/trades
  - PUT /api/trades/:id
  - DELETE /api/trades/:id

- Fees

  - GET /api/fees/structures?trade=&year=
  - GET /api/fees/structures/:id
  - POST /api/fees/structures
  - PUT /api/fees/structures/:id
  - DELETE /api/fees/structures/:id

- Invoices

  - GET /api/invoices?q=&studentId=
  - GET /api/invoices/:id
  - POST /api/invoices
  - PUT /api/invoices/:id
  - DELETE /api/invoices/:id

- Stats

  - GET /api/stats/admin
  - GET /api/stats/student/:id
  - GET /api/stats/guest

- Health
  - GET /api/health

## Notes

- This is a minimal foundation; add validation (celebrate/joi or express-validator), tests, and production configs.
- Consider adding refresh tokens and password reset flows.
