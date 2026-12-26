# GetMyServ — Request a Quote

A full-stack "Request a Quote" web application built for the GetMyServ Junior Full Stack Developer skill task.

## Tech Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript, Zod
- **Database & ORM:** PostgreSQL, Sequelize
- **Testing:** Vitest, Supertest

## Features

- **Post a Request:** Form with `title`, `category`, `budgetAed` (in AED), and `city`, with both client-side and server-side field-level validation.
- **List & Filter Requests:** View all requests ordered by newest first, filter by category, and see the number of quotes (`quotesCount`) for each request.
- **Database Schema:** `requests` and `quotes` tables with a one-to-many relationship (`Request.hasMany(Quote)`).
- **Mobile-First Design:** Responsive layout that adapts cleanly from mobile screens to desktop.

## Prerequisites

- Node.js 20+
- PostgreSQL (local installation or cloud PostgreSQL such as Neon / Supabase)

## Setup Steps

### 1. Configure Environment Variables

In `backend/.env` (see `backend/.env.example`):

```env
DATABASE_URL="postgresql://gms_user:gms_password@localhost:5432/gms_quotes"
PORT=4000
CORS_ORIGIN="http://localhost:3000"
```

In `frontend/.env.local` (see `frontend/.env.example`):

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 2. Install Dependencies & Seed Database

```bash
# Backend
cd backend
npm install
npm run db:seed

# Frontend
cd ../frontend
npm install
```

### 3. Run the Application

Open two terminals:

```bash
# Terminal 1 — Backend API (http://localhost:4000)
cd backend
npm run dev
```

```bash
# Terminal 2 — Next.js Frontend (http://localhost:3000)
cd frontend
npm run dev
```

## Running Automated Tests

```bash
cd backend
npm test
```

Tests cover:
1. `POST /api/requests` — creates a valid request (`201`) with `quotesCount: 0`.
2. `POST /api/requests` — returns `400` with clear `fieldErrors` on invalid input.
3. `GET /api/requests` — returns requests with `quotesCount` and filters by `?category=...`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `GET` | `/api/requests` | List requests (supports `?category=...`) with `quotesCount` |
| `POST` | `/api/requests` | Create a new quote request |



