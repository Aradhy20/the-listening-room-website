# SEO, AEO & GEO Implementation — The Listening Room

## 1. Technical SEO Implemented

- **Unique Metadata Per Page:** Every route exports page-specific `title`, `description`, `alternates.canonical`, and inherits Open Graph & Twitter metadata from `src/app/layout.tsx`.
- **XML Sitemap (`/sitemap.xml`):** Dynamically generated via `src/app/sitemap.ts` covering all static pages and all 6 `/resources/[slug]` articles.
- **Robots (`/robots.txt`):** Generated via `src/app/robots.ts` allowing indexing and referencing `sitemap.xml`.
- **Optimized Media & Fonts:** `next/image` with AVIF/WebP formats, responsive `sizes`, `priority` on above-the-fold LCP images, and `next/font/google` (`Playfair Display` and `DM Sans`) with `display: 'swap'`.
- **Custom 404 (`/not-found`):** Calm, accessible 404 page with direct recovery links.

## 2. Structured Data (JSON-LD)

Only verified information is included in JSON-LD:
- **Root Layout:** `ProfessionalService` schema for The Listening Room with verified founder (`Ishita Jain`), email, phone, and Instagram `sameAs`.
- **About Page (`/about`):** `Person` schema for Ishita Jain (`Counselling Psychologist & Child Therapist`).
- **Service Pages:** `Service` schema on `/services/individual-counselling` and `/services/child-therapy`.
- **Resource Articles (`/resources/[slug]`):** `Article` schema with headline, description, image, author, and publisher.
- **FAQ Page (`/faqs`):** `FAQPage` schema including only verified, non-placeholder Q&As (excluding items marked `needsConfirmation`).

## 3. AEO & GEO Readiness

- Clear, direct Q&A structure on `/faqs` and `/services/individual-counselling`.
- Explicit "Gentle Takeaways" summary boxes on every educational article.
- Factual, verifiable entity descriptions of who The Listening Room is, who provides the services, who the practice supports, and how to enquire.
- No fabricated ratings, reviews, licensing numbers, or geographic service claims.
