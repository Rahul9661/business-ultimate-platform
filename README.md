# Business Platform (Next.js + MongoDB + Tailwind)

## Local
1. `npm install`
2. `cp .env.example .env.local` and fill values (also copy to `.env` for the seed script)
3. `npm run seed` → demo users (`admin@demo.local` / `Demo@12345`, roles: superadmin, admin, manager, sales, content, support). **Local only — delete before production.**
4. `npm run dev` → site at http://localhost:3000, admin at /admin

## MongoDB Atlas
Create free cluster → Database Access (user) → Network Access (allow 0.0.0.0/0 for Vercel) → Connect → copy URI into `MONGODB_URI`.

## Create real admin
Run seed once, login, then insert your own user in Atlas (bcrypt hash, role `superadmin`) and delete demo users. Re-run `npm run seed` resets all data (wipes users/products/leads/events).

## Vercel
Push to GitHub → Import in Vercel → add env vars from `.env.example` → Deploy.

## Included
Auth (bcrypt + JWT httpOnly cookie), server-side RBAC (`lib/auth.ts` PERMS), audit log, settings/CMS (name, tagline, color), products with draft/published/archived, enquiry form → leads, CRM (status, notes, CSV export), real analytics events (pageviews, clicks), dashboard charts with date filter, sitemap/robots.

## Still not built
SMTP/other email providers (Resend only), end-to-end browser tests.
Login rate limit is in-memory (not persistent) — swap for Upstash/Redis in production.

## Added in v2
Cloudinary signed upload, `/admin/monitor` (real Atlas dbStats + Cloudinary usage API; estimates are labelled; threshold alerts), Meta Pixel + consent banner (configure in Admin → Settings), quotes and bookings with admin management, downloadable quotation and `/track`, generic CMS (blog, portfolio, case, team, testimonial, faq, job, resource, page) shown at `/c/<type>`.
Cloudinary needs `CLOUDINARY_*` env vars; the usage API may be limited on some plans.

## Added in v3
Staff management + audit log (`/admin/staff`, admin/superadmin only), notifications history and follow-up reminders (`/admin/notifications`; set follow-up date on a lead), email notifications via Resend (needs `RESEND_API_KEY`, `NOTIFY_EMAIL`, `MAIL_FROM`), job applications (`/careers`, `/admin/applications`), newsletter and reviews (`/admin/engage`), business hours, locations, phones, WhatsApp/social links (Settings → footer), reports (devices, browsers, sources, staff performance), extra CMS types (pricing, logo, industry), seed data for all modules, tests: `npm test`.
WhatsApp is link-only (`wa.me`); there is no WhatsApp API integration.

## Backup & recovery
Atlas M10+ has continuous backups; on free M0 run `mongodump --uri "$MONGODB_URI" --out backup/` regularly and restore with `mongorestore --uri "$MONGODB_URI" backup/`. Cloudinary assets: use the Cloudinary backup add-on or download from the Media Library.

## Added in v4
Product detail pages (`/products/<slug>`: gallery, subcategory, related items, Product JSON-LD, per-item SEO title/description, canonical, ViewContent pixel event), content detail pages (`/c/<type>/<slug>`, BlogPosting JSON-LD), custom pages at `/p/<slug>` (create content of type `page`), dynamic sitemap, Settings editor for menu, banner, logo upload, font and brand colour, homepage testimonials/logos/FAQ sections from CMS, unique visitors (anonymous random browser ID) and most-viewed products in Reports, MongoDB-backed persistent rate limiting on login and all public forms, Organization JSON-LD.

## Added in v5
Country analytics (coarse country from the host header such as `x-vercel-ip-country`; no IP stored; shows nothing locally), WhatsApp Cloud API notifications (needs `WHATSAPP_*` env; free-form text only works inside WhatsApp's 24h window, otherwise status shows "failed" and you need an approved template), resume upload on `/careers` (PDF/DOC up to 3MB to Cloudinary, rate limited), homepage section ordering/hiding via Settings, shared `lib/utils.ts`, more tests (`npm test`).

## Added in v6
Drag-and-drop (and arrow-button) homepage section ordering and show/hide in Admin → Settings.
