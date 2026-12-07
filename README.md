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
Set `MONGODB_URI`, a unique `JWT_SECRET` (at least 32 characters), `CLIENT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `server/.env`. For uploads, set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. For contact email alerts, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, and `NOTIFICATION_EMAIL`.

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

## Phase 5 features

- Cloudinary image uploads from the project editor, including cover images and galleries
- Upload validation for JPG, PNG, WebP and AVIF, with a 5 MB limit and image transformations
- SMTP email notifications for new contact inquiries; the message is saved even if email delivery is unavailable
- Admin SEO settings for title, description, keywords, canonical URL, social handle, robots indexing and Open Graph image
- Public metadata is read from the settings API with safe fallback metadata
- Per-project SEO title, description and social image fields
- Visual project editor with cover/gallery previews; other collections retain the JSON editor
- Same-origin guard for cookie-authenticated admin mutations

## Phase 6 features

- Idempotent MongoDB portfolio seed command for 19 projects and 50 skills
- Calculyt is set as the primary featured project and sorted first in the public project API
- Home page has a dedicated Calculyt feature showcase plus additional project cards
- Projects directory and detail routes include all seeded projects
- Skills are loaded from the public skills API and displayed in an automatically scrolling carousel; hovering pauses it
- Carousel and project directory retain local fallback data when the API is unavailable
- Confirmed internship repository links are prefilled for Convertly, AI Note Taker, QR Studio, Roman2Urdu, POST Scheduler, Video Downloader, Custom Hauling and SearchNow

Seeded project names: Calculyt, CoupleNest, Roman2Urdu, Convertly, AI Note Taker, HarvestFresh, QR Studio, Accessories Loop, PlantScan, AI Grammar Corrector, Task Management System, Video Call App, Blog App, NodeJS Blog, LumaLink, POST Scheduler, Video Downloader, Custom Hauling and GitHub Profile Finder (SearchNow).

## Admin content editor

Projects use a visual editor for common fields, publication status, stack, features, approach and media. Other collections use a JSON record editor. The server only accepts an explicit allowlist of fields per collection; fields such as Mongo IDs and timestamps cannot be overwritten. Project records must use `status: "draft"` or `status: "published"`. Other content is shown publicly only when its `isVisible` or `isActive` flag is true.

## Production security checklist

- Set `NODE_ENV=production` and a cryptographically random `JWT_SECRET`.
- Set `CLIENT_URL` to the exact deployed frontend origin.
- Use HTTPS for both frontend and API. Production auth cookies are `HttpOnly`, `Secure`, and `SameSite=None` for cross-origin deployments.
- Prefer frontend and API custom domains under the same registrable domain to reduce third-party-cookie restrictions.
- Keep `ADMIN_PASSWORD` only in the server environment for the one-time seed command; never put it in client variables or commit `.env` files.
- Do not publish testimonials, project claims, screenshots, metrics, dates or external links without verifying them.

## Phase 7 features — agency brand and theme foundation

- Agency-first public messaging with DevStak positioned as a software development agency and Aftab Mumtaz as Founder & Lead Engineer
- Admin-managed public theme default: Dark, Light or System
- Independent admin dashboard theme preference, stored per browser
- Public visitor theme toggle with a local preference override
- Centralized CSS design tokens for background, foreground, surfaces, borders and accent colors
- Admin Appearance & Brand page at `/admin/appearance` with theme selection, accent color, brand tagline, availability label, homepage headline and description
- Appearance settings stored in the existing MongoDB SiteSettings record and validated by the API
- Homepage brand copy is loaded from public settings; fallback copy remains available if the API is offline
- About and Services pages updated to speak as an agency rather than an individual freelancer

## Current limitations / next phase

- Password reset, multi-admin management, audit logs, deletion of Cloudinary assets and automatic sitemap generation remain future improvements.
- Public project pages use the database when the API is reachable and fall back to local showcase copy when it is not. Services and other public sections still use existing local content until their content integration phase.
- The light theme foundation covers shared tokens and common UI surfaces; a final page-by-page visual QA pass is still required before production launch.
- Contact messages are stored in MongoDB and are visible in the protected admin inbox. Email delivery requires SMTP credentials. Media uploads require Cloudinary credentials.


## Seed portfolio projects and skills

After configuring `server/.env` with a valid `MONGODB_URI` and installing dependencies, run:

```bash
npm run seed:portfolio
```

The idempotent seed upserts the 19 portfolio project entries and all 50 skills in the skill catalogue. It marks Calculyt as the featured project and makes the seeded entries visible on the public portfolio. Re-running the command updates these seed records by slug/name; it does not delete unrelated records. Review project descriptions and add verified repository/live URLs and screenshots in the admin dashboard before treating every case study as complete.


## Phase 8 — Agency visual direction

The public homepage now follows DevStak's selected visual references: a cinematic dark presentation with warm amber, teal and violet lighting, an abstract geometric engineering hero visual, concise agency navigation and a three-column service overview. The light theme uses a brighter editorial treatment with white surfaces, dark typography and soft lavender accents. Both themes share the same DevStak brand tokens and responsive layout.

The homepage hero, services overview, engineering principles, selected work, skills and project inquiry CTA are arranged as a client-facing agency journey. The hero headline, description, brand tagline and availability label remain editable through Admin → Appearance & brand.


## Phase 9 — Hero artwork and motion polish

- Replaced the CSS placeholder polyhedron with the supplied DevStak iridescent sculpture artwork at `client/public/images/devstak-hero-artifact.webp`.
- Added a slow perspective-assisted rotation and subtle floating motion, with orbit/node breathing and a floating micro-label.
- Added restrained scroll-entry motion to service cards, featured work, approach content, contact CTA, and selected secondary-page cards.
- Added a sticky, translucent navigation bar and theme-aware skill-carousel edge fades.
- Added reduced-motion fallbacks so decorative animation is disabled when the visitor requests reduced motion.
- Updated contact-page copy to remove unfinished social-link placeholders and outdated email-notification wording.

Motion is intentionally restrained: the hero sculpture is the primary animated focal point; content reveals are short and run once as sections enter view.


## Phase 10 — Three.js hero and cursor interaction

- Replaced the flat rotating hero artwork with a native Three.js WebGL sculpture made from layered glass-like polyhedra, emissive lighting, orbit rings and ambient particles.
- The sculpture responds subtly to pointer movement and rotates slowly; the scene is responsive and honors `prefers-reduced-motion`.
- Added a restrained hero-only cursor reticle and short particle trail for fine-pointer devices. It does not replace the browser cursor and is disabled for reduced-motion/touch environments.
- Removed the old raster-image rotator from the hero. The supplied artwork is used as the visual reference for the procedural 3D geometry; a flat PNG itself does not contain mesh depth.
- New client dependencies: `three` and `@types/three`.


## Phase 11 — Refined Three.js sculpture and global cursor

- Reworked the hero sculpture to use a smooth central iridescent body and four rounded, beveled glass panels. Removed the sharp tetrahedral shards that produced the previous overly angular look.
- Reduced orbit and particle clutter, refined lighting/materials, and slowed the motion for a calmer premium presentation.
- Replaced the hero-only cursor effect with a fixed, site-wide cursor reticle and short particle trail, mounted from the root layout.
- Added a small particle burst on mouse/pen press. The effect is pointer-events-none, limited to fine pointers, and disabled for reduced-motion preferences and small touch layouts.
- The normal operating-system pointer remains visible and usable.


## Homepage visual simplification
- Removed the Three.js 3D sculpture from the homepage because it did not fit the layout reliably.
- Removed the hero sculpture, orbit, node and WebGL styles and the Three.js client dependencies.
- Replaced the right hero column with a lightweight editorial engineering panel that matches the agency brand.
- Kept the site-wide cursor trail/reticle interaction from Phase 11.
