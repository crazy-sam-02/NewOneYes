# Cheyyar ITI Billing System

This is a code bundle for Cheyyar ITI Billing System. The original project is available at https://www.figma.com/design/67irvSavHMHcXNnczGTcze/Cheyyar-ITI-Billing-System.

## Running the code

1. Install dependencies

```bash
npm i
```

2. Configure API base URL (optional)

Create a `.env.local` and set the backend API base (defaults to http://localhost:4000/api):

```bash
VITE_API_URL=http://localhost:4000/api
```

3. Start the dev server

```bash
npm run dev
```

## Authentication

The frontend now uses the backend for authentication and data:

- Admin: username `admin`, password `admin123`
- Guest: username `guest`, password `guest123`
- Student: username `student`, password `student123`

After login, requests include a Bearer token automatically.

## Integrated screens

- Login uses `/api/auth/login`
- Admin dashboard uses `/api/stats/admin`, `/api/stats/revenue-by-trade`, `/api/stats/student-enrollment-trend`
- Guest dashboard uses `/api/stats/guest`, `/api/stats/revenue-by-trade`, `/api/stats/student-enrollment-trend`
- Student dashboard uses `/api/stats/student/:id` for fee stats
- Student invoices use `/api/invoices?studentId=<id>`
