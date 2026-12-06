# Chad Weiske — Astro + R3F Web Application Implementation Plan

> **For agentic workers:** Implementing natively task-by-task with TDD on pure TypeScript logic (`src/lib/brief.ts`, `src/lib/seo.ts`), Zod-validated YAML Content Collections, React Three Fiber 3D island, full build/type verification, and live desktop + mobile browser verification.

**Goal:** Build and launch Chad Weiske's complete multi-pillar Astro 5 + React Three Fiber web application (`audio technology / live production / applied automation`) with scraped real-world portfolio data, interactive 3D hero, interactive Quote & Booking Brief Builder, and effortless YAML-based Content & SEO management.

**Architecture:** Static Astro 5 site with Zod-validated Content Collections (`src/content/` YAML files for global settings, 4 pillar pages, and links hub), Tailwind CSS v4 with custom obsidian + tungsten-amber tokens, an isolated React Three Fiber (`@react-three/fiber` + `@react-three/drei`) 3D procedural acoustic-field island hydrated on idle, pure unit-tested TypeScript modules for quote-brief generation and SEO/JSON-LD generation, and `@astrojs/sitemap`.

**Tech Stack:** Astro 5, React 19, `@astrojs/react`, `three`, `@react-three/fiber`, `@react-three/drei`, Tailwind CSS v4 (`@tailwindcss/vite`), `@astrojs/sitemap`, `js-yaml` / Astro `file()` & `glob()` loaders, TypeScript, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-05-chad-weiske-astro-design.md`

## Global Constraints
- Target workspace: `C:\Users\trave\chad-weiske`.
- Palette: Obsidian canvas `#07080A`, surface `#101216`, elevated `#181B22`, warm tungsten amber `#E5A43B`, signal green `#34C77B` (status/copy only), off-white `#F4F3EF`.
- Fonts: `Space Grotesk`, `Inter`, `JetBrains Mono`.
- Zero external 3D asset fetches (procedural Three.js geometry only); must honor `prefers-reduced-motion` and provide WebGL fallback.
- All copy, rates, releases, gear inventory, links, image paths, and per-page SEO tags live in `src/content/**/*.yaml` validated by `src/content.config.ts`.
- Never alter or misrepresent Chad's scraped facts, rates, email (`chadweiske@gmail.com`), or Linktree (`https://tr.ee/6vYVsWiF9F`).

## Review Focus
1. **Empty / early-stage inquiry:** Generating a quote brief with zero fields filled must still produce a clean, valid message, valid `mailto:` URL, and starting rate without `undefined` or `NaN`.
2. **Invalid or malformed date input:** Passing garbage or empty strings to `isRushBooking` / `formatQuoteBrief` must never throw or flag false rush bookings; past dates produce a polite note.
3. **WebGL unavailable or reduced-motion enabled:** The R3F hero island must gracefully show a calm static fallback or paused composition without throwing console errors or blocking hero CTAs.
4. **Canonical URL & OG image normalization:** `resolvePageSeo` must cleanly join `siteUrl` and `canonicalPath` without double slashes, handle `noindex: true`, and preserve absolute external URLs if provided.
5. **Mobile & desktop responsiveness:** Zero horizontal overflow at `390px` mobile and `1440px` desktop across all 5 routes (`/`, `/studio`, `/audio-tech`, `/epk`, `/links`), with accessible mobile menu drawer and keyboard focus rings.

---

### Task 1: Project Scaffold, Dependencies & Base Config
**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `src/styles/global.css`, `public/robots.txt`, `public/llms.txt`, `public/favicon.svg`, `public/images/chad-avatar.jpg`
- Verify: `npm install`, `npx astro --version`

### Task 2: TDD — Pure TypeScript SEO & JSON-LD Engine (`src/lib/seo.ts`)
**Files:**
- Create: `src/lib/seo.test.ts`, `src/lib/seo.ts`
- Produces: `resolvePageSeo(site, pageSeo, siteUrl)`, `buildJsonLdGraph(site, pageContext)`
- Tests: Title formatting, double-slash canonical normalization, absolute OG image resolution, `noindex` robots directive, JSON-LD `Person` + `ProfessionalService` + `BreadcrumbList` + `MusicGroup` graph generation.

### Task 3: TDD — Pure TypeScript Quote & Booking Brief Engine (`src/lib/brief.ts`)
**Files:**
- Create: `src/lib/brief.test.ts`, `src/lib/brief.ts`
- Produces: `INQUIRY_TYPES`, `LIVE_SOUND_TIERS`, `STUDIO_TIERS`, `isRushBooking(dateIso, now?)`, `isPastDate(dateIso, now?)`, `isLikelyOutsideDfw(location)`, `formatQuoteBrief(input, now?)`, `buildMailtoHref(email, brief)`
- Tests: Empty/early-stage brief, all inquiry types, Live Sound & Studio tiers, 72h rush boundary (exact boundary, 48h, 96h, malformed string), past-date warning, DFW vs. out-of-DFW travel notice, `mailto:` URL encoding.

### Task 4: Zod-Validated YAML Content Collections (`src/content.config.ts` + `src/content/**`)
**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/site/global.yaml`
- Create: `src/content/pages/home.yaml`
- Create: `src/content/pages/studio.yaml`
- Create: `src/content/pages/audio-tech.yaml`
- Create: `src/content/pages/epk.yaml`
- Create: `src/content/links/hub.yaml`
- Create: `CONTENT_AND_SEO_GUIDE.md`

### Task 5: React Three Fiber Interactive 3D Hero Island (`src/components/three/AcousticStageCanvas.tsx`)
**Files:**
- Create: `src/components/three/AcousticStageCanvas.tsx`
- Consumes: Pillar mode configs (`live`, `studio`, `audio-tech`, `epk`)
- Produces: Isolated WebGL ErrorBoundary + `prefers-reduced-motion` detection + procedural harmonic wave field + floating concentric metallic acoustic rings + tungsten/rim lighting + subtle ambient particles + mode switcher + Pause/Play 3D control.

### Task 6: Shared Layout, SEO Head, Navigation & Core Home Sections
**Files:**
- Create: `src/components/SEOHead.astro`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`
- Create: `src/components/Hero.astro`, `src/components/Philosophy.astro`, `src/components/Services.astro`, `src/components/SupportOptions.astro`, `src/components/Credentials.astro`, `src/components/Rates.astro`, `src/components/PillarDirectory.astro`, `src/components/QuoteBuilder.astro`
- Create: `src/pages/index.astro`

### Task 7: Dedicated Pillar Pages (`/studio`, `/audio-tech`, `/epk`, `/links`)
**Files:**
- Create: `src/pages/studio.astro`
- Create: `src/pages/audio-tech.astro`
- Create: `src/pages/epk.astro`
- Create: `src/pages/links.astro`

### Task 8: Full Verification (Vitest, `astro check`, Production Build, Live Browser Desktop + Mobile Inspection & Local Dev Server)
- Run `npm test`, `npm run check`, `npm run build`.
- Start local Astro dev server (`http://localhost:4321`) as a background daemon so the user can view and guide live development.
- Inspect desktop (`1440×900`) and mobile (`390×844`) live rendered pages via Chrome DevTools MCP (`new_page`, `take_screenshot`, `list_console_messages`, interactive Quote Brief Builder & 3D mode tests).
