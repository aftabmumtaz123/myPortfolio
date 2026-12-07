# DevStak API

Express + TypeScript + MongoDB API for the DevStak portfolio.

## Setup

```bash
npm install
cp .env.example .env
npm run seed:admin
npm run dev
```

Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `.env`. For image uploads, configure all three `CLOUDINARY_*` variables. For email notifications, configure the SMTP variables and `MAIL_FROM` / `NOTIFICATION_EMAIL`. The admin password must contain at least 12 characters. The seed command hashes it with bcrypt (12 rounds) and creates an owner account only if the email is not already present.

## Public endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API and database status |
| GET | `/api/projects` | Published projects |
| GET | `/api/projects/:slug` | One published project |
| GET | `/api/categories` | Active categories |
| GET | `/api/skills` | Visible skills |
| GET | `/api/experience` | Visible experience |
| GET | `/api/education` | Visible education |
| GET | `/api/services` | Visible services |
| GET | `/api/testimonials` | Visible testimonials |
| POST | `/api/contact` | Validate, store an inquiry and send optional email alert |
| GET | `/api/settings` | Public SEO/site metadata |

## Admin endpoints

All admin endpoints are prefixed with `/api/admin`. Login returns an HttpOnly cookie; send requests with credentials enabled. The browser client already uses `credentials: "include"`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/admin/login` | Authenticate an admin |
| POST | `/api/admin/logout` | Clear the session cookie |
| GET | `/api/admin/me` | Current admin profile |
| GET | `/api/admin/overview` | Dashboard counts and recent inquiries |
| GET | `/api/admin/messages?status=unread` | List inquiries (optional status filter) |
| GET / PUT | `/api/admin/settings` | Read and update SEO/site metadata |
| POST | `/api/admin/media` | Upload one image to Cloudinary (multipart field `file`) |
| PATCH | `/api/admin/messages/:id` | Change inquiry status to `unread`, `read` or `archived` |
| GET | `/api/admin/content/:collection` | List records |
| POST | `/api/admin/content/:collection` | Create a record |
| PATCH | `/api/admin/content/:collection/:id` | Update a record |
| DELETE | `/api/admin/content/:collection/:id` | Delete a record |

Supported collections: `projects`, `categories`, `skills`, `experience`, `education`, `services`, `testimonials`.

## Contact payload

```json
{
  "name": "Visitor Name",
  "email": "visitor@example.com",
  "projectType": "Backend development",
  "budget": "To be discussed",
  "message": "I would like to discuss an API development project.",
  "website": ""
}
```

`website` is a honeypot field and must remain empty. Contact submissions are limited to 5 per 15 minutes per client IP and stored in the `messages` collection.

## Media and email configuration

Cloudinary uploads accept JPG, PNG, WebP and AVIF images up to 5 MB. The API uses memory storage and sends the image directly to Cloudinary; files are not written to the application filesystem. Upload responses include the secure URL and Cloudinary public ID. Project records store image URLs in `coverImage` and `gallery`.

Contact email is optional. If SMTP is not configured, contact messages are still persisted and the API returns `notificationSent: false`. If delivery fails, the saved inquiry is retained and the failure is logged server-side.

## Security

- Passwords are hashed with bcrypt; no plaintext password is stored.
- Admin sessions use a signed, seven-day JWT in an HttpOnly cookie.
- Production cookies use Secure and SameSite=None for cross-origin frontend/API deployments; use HTTPS and preferably same-site custom domains.
- Login attempts are rate limited; the API also has a global rate limit.
- Helmet, strict configured CORS, JSON body limits, Zod validation, Mongoose validators and field allowlists are enabled.
- Admin routes require a valid session; draft projects and hidden content are excluded from public queries.
- Media uploads are authenticated, size-limited, MIME-filtered and restricted to known Cloudinary folders.
- Cookie-authenticated admin mutations reject a mismatched browser Origin.
- Keep `.env` out of source control and replace the development JWT secret before deployment.
