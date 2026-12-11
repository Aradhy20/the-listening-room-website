# SEO Implementation Report — The Listening Room

## Completed Work

- **Central Domain Configuration:** `SITE.url` in `src/data/site.ts` defaults to `https://the-listening-room-website-delta.vercel.app` and reads `NEXT_PUBLIC_SITE_URL` so custom domains work seamlessly.
- **Metadata & Social Cards:** Unique `title`, `description`, `alternates.canonical`, Open Graph, and Twitter metadata on every route.
- **Sitemap & Robots:** `/sitemap.xml` and `/robots.txt` updated to include `/book-session`, `/find-support`, `/resources/worksheets`, and `/features`.
- **Structured Data (JSON-LD):** `ProfessionalService`, `Person`, `Service`, `Article`, and eligible `FAQPage` schemas using verified/non-fabricated fields only.

## Pending Work

- Local SEO fields (city/region) remain omitted until Ishita confirms her practice location/service area.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel if a custom domain is attached later.
