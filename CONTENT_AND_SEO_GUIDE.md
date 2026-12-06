# Content & SEO Maintenance Guide

Every piece of text, pricing, gear, discography, link, image path, and SEO metadata on this site lives in human-readable **YAML files** under `src/content/`. You never need to edit HTML, Astro, or React code to update content or SEO.

Astro validates every YAML file automatically via Zod (`src/content.config.ts`) — if a typo breaks a required field or URL, `npm run check` or `npm run build` tells you the exact file and field name immediately.

---

## Where Everything Lives

| What you want to edit | File to edit |
| --- | --- |
| Name, tagline, email, Linktree, socials, nav links, domain, default OG image | `src/content/site/global.yaml` |
| Home page & Live Sound + Event Production (services, support windows, Legacy Hall bio, results, live rates) | `src/content/pages/home.yaml` |
| Studio Production + Mixing (capabilities, remote deliverables, studio rates, full gear list, booking terms) | `src/content/pages/studio.yaml` |
| Audio Software + Product UX & Synclavier Regen Case Study | `src/content/pages/audio-tech.yaml` |
| EPK / Press Kit (live formats, discography, production credits, stage rider, YouTube video & playlists) | `src/content/pages/epk.yaml` |
| `/links` Linktree-style hub groups & URLs | `src/content/links/hub.yaml` |
| Photos & OG share images | Drop files into `public/images/` and update the path in YAML |
| Interactive Quote Brief rate presets (if changing Live Sound or Studio rates) | Update both the page YAML AND `src/lib/brief.ts` |

---

## Updating SEO on Any Page

Every page YAML file starts with an explicit `seo:` block:

```yaml
seo:
  title: "Studio Production + Mixing"
  description: "Hardware-led production, sound design, and mix finishing in North Texas."
  canonicalPath: "/studio"
  ogImage: "/images/foh-console-hero.jpg"
  ogType: "website"
  keywords:
    - "studio production"
    - "mixing North Texas"
  noindex: false
```

What gets generated automatically from that block + `global.yaml`:
- `<title>` (automatically appends `| Chad Weiske` unless already present)
- `<meta name="description">`, `<meta name="keywords">`, `<meta name="robots">`
- `<link rel="canonical">`
- Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) & Twitter Card (`summary_large_image`)
- **Schema.org JSON-LD** (`Person`, `ProfessionalService`, `Service`, `MusicGroup`/`MusicAlbum` on `/epk`, `BreadcrumbList`, `WebPage`)
- XML Sitemap (`/sitemap-index.xml`) via `@astrojs/sitemap`

---

## Switching to Your Custom Domain

1. Update `siteUrl` in `src/content/site/global.yaml` (e.g. `https://chadweiske.com`).
2. Update the default fallback URL in `astro.config.mjs` (or set `SITE_URL=https://yourdomain.com` in your host's environment variables).
3. Update the `Sitemap:` line in `public/robots.txt`.

---

## Quick Verification Commands

```bash
npm run dev      # Run locally at http://localhost:4321
npm test         # Run SEO & Quote Brief unit tests
npm run check    # Validate TypeScript + all YAML content schemas
npm run build    # Build production static site + sitemap into dist/
```
