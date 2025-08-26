# Storify Backend (Express + MongoDB)

A production-ready backend for your React/Vite frontend. Includes:
- JWT auth (access + refresh tokens)
- Role-based authorization (user, admin)
- Users, Posts, Comments CRUD
- Image/file uploads (local storage)
- Validation with Zod
- Security (Helmet, CORS, Rate limiting), Logging (Morgan)
- Error handling with consistent API responses

## Quick Start

1) Create `.env` from the sample:
```bash
cp .env.example .env
```
2) Edit `.env` with your values (at minimum: `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `FRONTEND_URL`).

3) Install & run:
```bash
npm install
npm run dev
```
The API will default to `http://localhost:5000`.

> Your frontend can point to these endpoints (set `VITE_API_URL=http://localhost:5000` or use `FRONTEND_URL` in this backend).

## API Overview

Auth:
- `POST /api/auth/register` {name, email, password}
- `POST /api/auth/login` {email, password}
- `POST /api/auth/refresh` {refreshToken}
- `POST /api/auth/logout` (requires auth) – invalidates current refresh token
- `GET  /api/auth/me` (requires auth)

Users:
- `GET  /api/users/me` (requires auth)
- `PATCH /api/users/me` (requires auth) – update profile name/avatar
- `GET  /api/users/:id` – public profile

Posts:
- `GET  /api/posts` – list (q, page, limit, author)
- `POST /api/posts` (requires auth) – {title, content, coverImage?}
- `GET  /api/posts/:id`
- `PATCH /api/posts/:id` (owner/admin)
- `DELETE /api/posts/:id` (owner/admin)
- `POST /api/uploads` (requires auth, multipart/form-data) – returns file URL

Comments:
- `GET  /api/posts/:postId/comments`
- `POST /api/posts/:postId/comments` (requires auth) – {content}
- `DELETE /api/comments/:id` (owner/admin)

## Project Structure
```
backend/
  src/
    app.js
    index.js
    config/db.js
    controllers/
    middleware/
    models/
    routes/
    utils/
    validators/
    uploads/ (local storage for images)
```

## Notes
- This backend stores uploads locally under `/uploads`. For production, consider S3/GCS.
- Passwords are hashed with bcrypt. Tokens are signed with secrets from `.env`.
- Refresh tokens are stored & rotated for each session.
