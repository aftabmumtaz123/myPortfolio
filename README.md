# DevStak

A premium, backend-focused developer portfolio and content-management workspace for Aftab Mumtaz.

## Monorepo

- `client/` — Next.js App Router, React, TypeScript and Tailwind CSS
- `server/` — Express, TypeScript, MongoDB and Mongoose API

## Requirements

- Node.js 20+
- npm 10+
- MongoDB Atlas or local MongoDB

## Install and configure

```bash
npm install
npm run install:all
```

Copy `client/.env.example` to `client/.env.local` and `server/.env.example` to `server/.env`.
Set `MONGODB_URI`, a unique `JWT_SECRET` (at least 32 characters), `CLIENT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `server/.env`.

Create the first admin account once:

```bash
npm --prefix server run seed:admin
```

The seed command creates an owner only when that email does not already exist. It does not reset existing passwords.

Start both applications:

```bash
npm run dev
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin/login
- API health: http://localhost:5000/api/health

## Phase 4 features

- Secure admin login with bcrypt password hashing and signed JWT in an HttpOnly cookie
- Session endpoint and logout
- Admin dashboard with project, content and inquiry counts
- CRUD for projects, categories, skills, experience, education, services and testimonials
- Inquiry inbox with unread/read/archive states
- Public project directory and project detail pages read published content from the API, with local showcase content as an offline fallback
- Public API continues to filter out drafts and hidden records
- Login rate limiting, API rate limiting, CORS, Helmet, Zod validation and field allowlists

## Admin content editor

The admin content editor uses a JSON record editor so every model field can be managed without creating a separate form for each schema. The server only accepts an explicit allowlist of fields per collection; fields such as Mongo IDs and timestamps cannot be overwritten. Project records must use `status: "draft"` or `status: "published"`. Other content is shown publicly only when its `isVisible` or `isActive` flag is true.

## Production security checklist

- Set `NODE_ENV=production` and a cryptographically random `JWT_SECRET`.
- Set `CLIENT_URL` to the exact deployed frontend origin.
- Use HTTPS for both frontend and API. Production auth cookies are `HttpOnly`, `Secure`, and `SameSite=None` for cross-origin deployments.
- Prefer frontend and API custom domains under the same registrable domain to reduce third-party-cookie restrictions.
- Keep `ADMIN_PASSWORD` only in the server environment for the one-time seed command; never put it in client variables or commit `.env` files.
- Do not publish testimonials, project claims, screenshots, metrics, dates or external links without verifying them.

## Current limitations / next phase

- Media upload, email notifications, password reset, multi-admin management, audit logs and SEO/site settings are not included yet.
- Public project pages use the database when the API is reachable and fall back to local showcase copy when it is not. Other public sections still use the existing local content until their API integration phase.
- Contact messages are stored in MongoDB and are visible in the protected admin inbox; email delivery is not configured.
