# Website Audit Report — The Listening Room

**Live URL Audited:** `https://the-listening-room-website-delta.vercel.app/`

## 1. Completed Audit Fixes

| Audit Issue | Priority | Resolution Implemented |
|---|---|---|
| Domain mismatch (`thelisteningroom.vercel.app` vs `the-listening-room-website-delta.vercel.app`) | High | Centralized `SITE.url` in `src/data/site.ts` to default to `https://the-listening-room-website-delta.vercel.app` (configurable via `NEXT_PUBLIC_SITE_URL`). Updated `sitemap.xml`, `robots.txt`, Open Graph, Twitter, canonical URLs, and JSON-LD. |
| Booking journey sent first-time visitors straight to Stage 2 Client Consent & Intake Google Form | High | Separated into **Stage 1** (`/book-session` and `/contact` general enquiry) and **Stage 2** (official Google Form linked only after confirmation). |
| Contact form prepared a `mailto:` draft without server validation | Medium | Added `/api/enquiries` server-side validation, rate limiting, and honeypot protection, while honestly explaining that an external email delivery provider (e.g. Resend) is pending connection. |

## 2. Pending Client Confirmation

- Verification of academic credentials, training scope (CBT, SFBT, Trauma-Informed Practice, Child Counselling), adult counselling scope, public email/phone display, session fees/duration, and Hindi copy review. See `CLIENT_APPROVAL_REQUIRED.md`.
