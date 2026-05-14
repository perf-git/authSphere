# Premium Auth App (React + Express + PostgreSQL)

Modern, premium-quality full-stack authentication system (JWT + bcrypt) with a futuristic glassmorphism UI inspired by the provided reference.

## 1) Prerequisites
- Node.js 18+
- PostgreSQL installed locally

## 2) PostgreSQL setup (local)
Create the DB (once):
```sql
CREATE DATABASE auth_app;
```

Create the table:
```bash
psql -U postgres -d auth_app -f backend/database/schema.sql
```

> You can also paste the SQL directly from `backend/database/schema.sql` into pgAdmin / psql.

## 3) Backend setup (localhost:5000)
```bash
cd backend
copy .env.example .env
npm i
npm run dev
```

### Backend env
Edit `backend/.env`:
- `PGUSER`, `PGPASSWORD` (your local credentials)
- `JWT_SECRET` (long random string)

### API routes
Base URL: `http://localhost:5000`

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/profile` (Bearer token)

Optional UX helpers:
- `GET /api/auth/check?username=...&gmail=...`
- `GET /api/auth/suggestions?username=...`

### Sample API responses
**Register success (201)**
```json
{
  "message": "Registration successful",
  "user": { "id": 1, "full_name": "John Doe", "username": "john_doe", "gmail": "john@gmail.com", "created_at": "..." }
}
```

**Username exists (409)**
```json
{
  "code": "USERNAME_EXISTS",
  "message": "Username already exists",
  "suggestions": ["john_doe_neon0421", "john_doe_nova1418", "john_doe_cipher2399"]
}
```

**Login success (200)**
```json
{
  "message": "Login successful",
  "token": "JWT_HERE",
  "user": { "id": 1, "full_name": "John Doe", "username": "john_doe", "gmail": "john@gmail.com", "created_at": "..." }
}
```

## 4) Frontend setup (localhost:3000)
```bash
cd frontend
copy .env.example .env
npm i
npm run dev
```

The frontend is configured to run on `http://localhost:3000` and call the backend at `http://localhost:5000`.

## 5) Future AWS-ready notes
- Backend reads PostgreSQL + JWT settings from environment variables (works for EC2).
- For AWS RDS, set `PGHOST`, `PGUSER`, `PGPASSWORD`, `PGDATABASE` to RDS values.
- If you enable SSL (common for RDS), set `PGSSLMODE=require`.
