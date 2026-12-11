# Deployment Guide (Vercel) — The Listening Room

## 1. Current Repository & Environment Status

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Vercel CLI Status:** Not installed in the local environment (`vercel-not-installed`), and no `.vercel/` project link or git remote is currently configured in this workspace.
- **Production Build:** Verified locally via `npm run build` (22/22 routes prerendered).

## 2. Environment Variables

Optional (recommended once a custom domain or Vercel URL is assigned):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

This variable controls canonical URLs, `sitemap.xml`, `robots.txt`, and Open Graph URLs (`src/data/site.ts`).

## 3. Deploying to Vercel

### Option A: Via GitHub + Vercel Dashboard (Recommended)
1. Initialize git and push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial build: The Listening Room website"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. In the [Vercel Dashboard](https://vercel.com/new), import the GitHub repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** once the domain is assigned.
5. Click **Deploy**.

### Option B: Via Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

## 4. Post-Deployment Verification Checklist

- Verify `/` and all `/services/*`, `/resources/*`, `/about`, `/faqs`, `/contact`, `/privacy-policy`, `/disclaimer` routes load with HTTPS.
- Verify `/sitemap.xml` and `/robots.txt` reference your live `NEXT_PUBLIC_SITE_URL`.
- Verify the Google Form link (`https://forms.gle/jpYVFdo6L5yX8GBi8`) and Instagram link (`https://www.instagram.com/the.listening.room__/`) open correctly.
- Review `CLIENT_APPROVAL_REQUIRED.md` with Ishita Jain before public launch.
