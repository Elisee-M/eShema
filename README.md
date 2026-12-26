# eShema — Corporate Website

A Next.js (App Router) website for **eShema**, a technology and digital innovation company.

**Brand promise:** We turn ideas into technology that works.
**Tagline:** Engineering ideas. Creating possibilities.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint checks |
| `npm run typecheck` | TypeScript checks |

## Architecture

- `src/app/` — App Router pages, metadata, sitemap, robots, Open Graph image and contact API route.
- `src/components/` — Reusable layout, brand, home, service, work and contact components.
- `src/content/` — Editable company, service and project content.
- `src/lib/` — Site identity, validation schema and shared helpers.
- Server Components by default; Client Components are used only for navigation state, subtle reveals and the contact form.

## Editing content

| File | What to edit |
| --- | --- |
| `src/lib/site.ts` | Verified email address, social profiles, location and canonical URL |
| `src/content/company.ts` | Mission, vision, values, brand statement and process stages |
| `src/content/services.ts` | The four service offerings and their detail pages |
| `src/content/projects.ts` | Verified projects and case studies |

No client names, results, testimonials, dates, statistics or credentials are invented. The portfolio uses clearly marked placeholder slots until verified projects are added to `src/content/projects.ts`.

## Contact form delivery

The form posts to `/api/contact`, which validates input with Zod on both client and server, applies a honeypot field and basic in-memory rate limiting, and sends email through Resend.

Configure the following in `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — canonical origin used in metadata, sitemap and robots.txt.
- `RESEND_API_KEY` — Resend API key (server-side only).
- `CONTACT_TO_EMAIL` — verified destination inbox.
- `CONTACT_FROM_EMAIL` — verified sender address (defaults to Resend's sandbox sender).

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the endpoint responds with HTTP 503 and an explicit message that no message was sent. It never reports a false success.

> Note: the in-memory rate limit is best-effort on a single server instance. For multi-instance deployments, replace it with a shared store.
