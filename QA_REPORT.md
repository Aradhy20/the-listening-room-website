# QA Report — The Listening Room

## 1. Build & Static Analysis

- **TypeScript (`npm run typecheck`):** Passed with 0 errors.
- **ESLint (`npm run lint`):** Passed with 0 warnings and 0 errors.
- **Production Build (`npm run build`):** Succeeded; 22/22 static/SSG routes generated (`~103–117 kB` First Load JS).

## 2. Live Browser & Functional QA (`http://localhost:3099`)

Tested on the running Next.js production server across Desktop (`1440×900`) and Mobile (`390×844`):

| Check | Result | Notes |
|---|---|---|
| `/` (Desktop 1440px & Mobile 390px) | Passed | Clean layout, no horizontal overflow observed in screenshots, all `/_next/image` assets returned HTTP 200/304 |
| Mobile Navigation Drawer (390px) | Passed | Opens modal dialog with all navigation links |
| FAQ Accordion | Passed | Expands selected item and collapses previous item |
| `/about` | Passed (HTTP 200) | Verified credentials, portrait, and therapeutic stance render cleanly |
| `/services`, `/services/individual-counselling`, `/services/child-therapy`, `/services/mentoring` | Passed (HTTP 200) | All service pages and links render cleanly |
| `/resources` & `/resources/[slug]` | Passed (HTTP 200) | Category filter tab ("Mental Wellbeing") filtered articles cleanly; article pages render with takeaways |
| `/faqs` | Passed (HTTP 200) | Accessible accordion and `FAQPage` JSON-LD |
| `/contact` | Passed (HTTP 200) | Empty form submission triggered all 4 client-side validation messages (name, email, message, consent) |
| `/privacy-policy` & `/disclaimer` | Passed (HTTP 200) | Client-review draft and non-emergency disclaimer render cleanly |
| `/sitemap.xml` & `/robots.txt` | Passed (HTTP 200) | Both technical SEO routes return HTTP 200 |
| `/nonexistent-404-test` | Passed (HTTP 404) | Custom 404 page renders with recovery links |

## 3. Issue Found & Resolved

- **Missing `/favicon.ico` (404):** Initial browser QA detected a 404 on `/favicon.ico`. Resolved by adding `src/app/icon.svg` using the brand's forest-green and sunflower-gold `✿` emblem, followed by a clean re-build.
