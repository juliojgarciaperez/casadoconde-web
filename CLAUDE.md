# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Marketing website for **Clínica Dental Casado Conde** (casadocondedental.es), a dental clinic in Huelva, Spain. Built with **Astro 7** and **Tailwind CSS v4**, output as a fully static site.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run check    # astro check (types + templates)
```

Node >= 22.12 is required.

**Deployment**: GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys to GitHub Pages on every push to `main`. The repo's Pages source must be set to "GitHub Actions". The custom domain comes from `public/CNAME`.

## Architecture

- `src/data/clinic.ts` — single source of truth for NAP (name, address, phone), hours, health registry number, doctors, analytics IDs and Cloudinary photo paths. Change clinic data here only.
- `src/content/treatments/*.md` — one Markdown file per treatment page. The file name is the URL slug (e.g. `implantes-dentales-huelva.md` → `/implantes-dentales-huelva/`). Frontmatter is validated by `src/content.config.ts` (title ≤ 65 chars, description 110–165 chars, FAQs, related treatments, etc.).
- `src/pages/[treatment].astro` — template for all treatment pages (hero, content, doctor, FAQ, related, contact) plus JSON-LD (`MedicalWebPage`, `MedicalProcedure`, `BreadcrumbList`, `FAQPage`).
- `src/pages/index.astro` — homepage; `src/pages/tratamientos/index.astro` — treatments hub.
- `src/pages/sitemap.xml.ts` — sitemap generated from the treatments collection.
- `src/lib/schema.ts` — shared schema.org graph (`Dentist`, `WebSite`, doctors as `Person`), linked by `@id`.
- `src/layouts/BaseLayout.astro` — `<head>` (SEO meta, canonical, OG), analytics, header, footer, cookie banner and contact-click tracking.
- `public/` — static files copied as-is (CNAME, favicons, robots.txt, legal PDFs).

## Treatment images

Drop `src/assets/tratamientos/<treatment-id>.{png,jpg,webp}` and it is used automatically (optimised to WebP, also used as OG image). Until then, a clinic photo from Cloudinary is shown (`image.fallback` in frontmatter). Prompts: `docs/treatment-image-prompts.md`.

## External Services

- **Cloudinary** (`res.cloudinary.com/dvjb4do4c`) — clinic photos and hero video. Use the `cloudinary()` helper to add `f_auto,q_auto` transforms.
- **Google Tag Manager** `GTM-T46KZ2PT` (contains the Google Ads WhatsApp-click conversion) and **gtag.js** with GA4 `G-NQLL9RFCVP` and Google Ads `AW-18215916125`.
- **Consent Mode v2**: defaults to denied; the custom cookie banner (`src/components/CookieBanner.astro`) stores the choice in `localStorage` (`cc-consent`) and sends `gtag('consent', 'update', …)`.
- **WhatsApp** — CTAs link to `wa.me/34629635875` (always include the country code). Clicks fire a GA4 `contact_click` event; header buttons also fire the Ads conversion.
- **Instagram** — `@casadocondedental`.

## Content rules

- All user-facing content is in **Spanish**. Code comments and docs in English.
- Health advertising (Andalucía): no superlatives or guaranteed results, keep the health registry number (NICA 67600) visible in the footer.
- Off-site SEO tasks (Google Business Profile, Search Console, citations): `docs/seo-gbp-checklist.md`.
