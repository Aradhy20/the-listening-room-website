# Security & Privacy Review — The Listening Room

## Implemented Protections

- **Two-Stage Clinical Boundary:** Stage 1 enquiries (`/contact`, `/book-session`) explicitly instruct visitors *not* to share diagnoses, trauma histories, or clinical details. Stage 2 intake remains in the external Google Form until a compliant practice-management system is connected.
- **Admin Authentication (`/api/admin/auth`):** Uses HMAC-SHA256 signed HTTP-only `SameSite=Lax` cookies (`Secure` in production) with `timingSafeEqual` verification. No public admin registration exists.
- **Input Validation & Spam Protection (`/api/enquiries`):** Server-side length/format validation, honeypot field, and per-IP rate limiting (8 requests/minute).
- **Zero Clinical Records in Marketing DB:** Neither `/admin` nor `/client-portal` stores patient records, therapy notes, or clinical histories.
- **No Unapproved Trackers or Fabricated Data:** No third-party ad trackers are loaded.

## Pending Before Production Scale

- Set strong `ADMIN_DEMO_PASSCODE` and `ADMIN_SESSION_SECRET` environment variables in Vercel.
- Connect a verified email provider (e.g. Resend) for Stage 1 notifications and a compliant practice-management platform for Stage 2 clinical workflows.
- Obtain Ishita's sign-off on `/privacy-policy` and `/disclaimer`.
