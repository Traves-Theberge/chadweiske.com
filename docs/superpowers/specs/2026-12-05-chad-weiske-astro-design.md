# Chad Weiske — Audio Technology, Live Production & Applied Automation (Astro + R3F Design Spec)

**Date:** 2026-12-05 (Updated after scraping Linktree, 5 public Notion portfolios, and R3F examples)  
**Target Directory:** `C:\Users\trave\chad-weiske`  
**Stack:** Astro 5 (static output + Content Collections), React 19 + React Three Fiber (`@react-three/fiber` + `@react-three/drei` + `three`), Tailwind CSS v4, `@astrojs/sitemap`, TypeScript, Vitest

---

## 1. Purpose, Scraped Identity & Audience

Build Chad Weiske's flagship web application unifying his entire professional and artistic ecosystem discovered from `https://linktr.ee/chadweiske` (`https://tr.ee/6vYVsWiF9F`) and his five public Notion pages:

- **Brand Identity:** `Chad Weiske` (`@chadweiske`) — **`audio technology / live production / applied automation`**
- **Location:** Dallas–Fort Worth / North Texas (available for local, remote, and travel-based work)
- **Direct Contact:** `chadweiske@gmail.com` · `https://tr.ee/6vYVsWiF9F` · `https://linktr.ee/chadweiske`
- **Social & Streaming Profiles:**
  - Instagram: `https://instagram.com/chadweiske`
  - YouTube (Tech / Rig Rundowns): `https://www.youtube.com/channel/UCjstOrYA3OYT4rHNTboiVLA`
  - YouTube (Artist Channel): `https://www.youtube.com/channel/UCqE-UlJP1KuxAP_zesyW4QQ`
  - Spotify: `https://open.spotify.com/artist/54ATG48wbNiYHXNou0PtwF`
  - Bandcamp: `https://chadweiske.bandcamp.com/`
  - Apple Music: `https://music.apple.com/us/artist/chad-weiske/1362957270`
  - Support: Buy Me a Coffee (`https://buymeacoffee.com/chadweiske`), Amazon Studio Wish List (`https://www.amazon.com/hz/wishlist/ls/2JBVVJJVA9K0W`)
  - Studio Resources / Inventory: `https://tinyurl.com/mtw2e624`

**Primary audiences:**
1. Venues, promoters, touring artists, and event producers booking **Live Sound + Event Production** (the primary landing focus).
2. Bands, artists, and visual-media teams hiring **Studio Production + Mixing**.
3. Music-technology companies, synth/plugin builders, and founders hiring **Audio Software + Product UX** (backed by the **Synclavier Regen** case study).
4. Clubs, listening rooms, festivals, and workshops booking **Chad Weiske (EPK / Live Electronic Performer)**.

---

## 2. Visual System — Backstage Technical Editorial + Interactive 3D R3F Hero

### 2.1 Color & Surface Tokens (Harmonized with Chad's High-Contrast Monochrome Portrait & Linktree)
Chad's Linktree uses stark obsidian `#000000`, charcoal surfaces `#232323`, crisp white typography, and a high-contrast monochrome black-and-white portrait that melts naturally into `#000000`. We elevate that exact visual DNA with precision FOH lighting & hardware-synth accents:

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#07080A` | Primary obsidian ground (blends seamlessly with Chad's monochrome portrait & WebGL canvas) |
| `--bg-surface` | `#101216` | Console-deck elevated cards & panels |
| `--bg-elevated` | `#181B22` | Interactive controls, table rows, inputs |
| `--border-subtle` | `rgba(255, 255, 255, 0.09)` | Architectural hairlines & technical grid dividers |
| `--border-accent` | `rgba(229, 164, 59, 0.45)` | Active/focused borders |
| `--accent-amber` | `#E5A43B` | Warm tungsten stage-wash & synthesizer LED amber |
| `--accent-amber-soft` | `#F5C469` | Hover states & subtle typographic callouts |
| `--signal-green` | `#34C77B` | Live availability LED & copy confirmation only |
| `--text-primary` | `#F4F3EF` | Headlines & primary copy |
| `--text-secondary` | `#A4A9B5` | Body descriptions |
| `--text-muted` | `#6F7685` | Technical channel labels, indices, metadata |

### 2.2 Typography
- **Display / Headings:** `Space Grotesk` (weights 500, 600, 700; tight `-0.03em` tracking)
- **Body:** `Inter` (weights 400, 500, 600)
- **Technical Metadata / Rates / Stage Rider / Brief Output:** `JetBrains Mono` (weights 400, 500)

### 2.3 React Three Fiber (R3F) Interactive 3D Hero Centerpiece
Built as an isolated React island (`src/components/three/AcousticStageCanvas.tsx`, hydrated with `client:idle`) using `three`, `@react-three/fiber`, and `@react-three/drei`:
- **Procedural 3D Acoustic Resonance Field:** A dark metallic wireframe + specular harmonic wave plane driven by real-time layered sine synthesis, smoothly reacting to pointer movement.
- **Modular Resonator Rings & Stage Lighting:** Floating concentric brushed-metal acoustic rings (`<Float>`) + subtle ambient particles (`<Sparkles>`) lit by warm tungsten amber key lights and cool studio rim lights — evoking FOH dispersion fields and hardware synthesis (Synclavier Regen / PolyBrute / modular).
- **Interactive Pillar Mode Switcher:** Four lightweight console mode tabs overlaid on the hero (`01 LIVE SOUND`, `02 STUDIO / MIX`, `03 AUDIO TECH`, `04 PERFORMER`) that smoothly shift the 3D scene's harmonic wave frequency, ring velocity, and accent tint, while updating a concise contextual quick-link card.
- **Performance & Accessibility Safeguards:**
  - Zero external `.glb`/HDRI network fetches (100% procedural geometry + studio lights so nothing breaks offline or blocks LCP).
  - Automatically respects `prefers-reduced-motion` (renders a calm static composition with animation disabled) plus a subtle `Pause / Play 3D` button.
  - Graceful WebGL error boundary / canvas fallback to a bespoke obsidian-and-amber stage gradient if WebGL is unavailable.

### 2.4 Real Media & Bespoke Assets
- `public/images/chad-avatar.jpg` — Chad's real high-contrast monochrome portrait downloaded from his Linktree profile.
- `public/images/foh-console-hero.png` & `public/images/venue-stage-rig.png` — Bespoke dark atmospheric FOH console and concert-venue stage-rig visuals generated for editorial depth and Open Graph previews, cleanly referenced in YAML so Chad can swap any photo in seconds.

---

## 3. Site Map & Page Architecture

Multi-page static Astro site with shared `BaseLayout.astro`, persistent minimal header/footer, smooth anchor navigation, and Astro View Transitions (`<ClientRouter />`):

| Route | Content Source | Focus |
| --- | --- | --- |
| `/` | `src/content/pages/home.yaml` | **Flagship Home + Live Sound & Event Production:** Interactive R3F 3D Hero, At a Glance, What You Are Hiring For + Working Style, 5 Live Sound Services (`CH 01–05`), 3 Support Options (`Pre-Production`, `Event Day`, `Full Cycle`), Legacy Hall Background & Results, Live Sound Rates, Cross-Discipline Directory Cards (linking to `/studio`, `/audio-tech`, `/epk`), and the interactive **Quote & Booking Brief Builder** (`#brief`). |
| `/studio` | `src/content/pages/studio.yaml` | **Studio Production + Mixing:** Hardware-led production (Elektron, Hapax, PolyBrute, GR-1, modular, StudioLive 32R, REAPER), 6 studio capabilities, best-fit checklist, remote deliverables, 11-row transparent rate table, booking terms, Studio Resources link (`https://tinyurl.com/mtw2e624`), and direct jump to `#brief` pre-set to Studio Production / Mixing. |
| `/audio-tech` | `src/content/pages/audio-tech.yaml` | **Audio Software + Product UX & Synclavier Regen Case Study:** Full 5 contribution areas, musician-centered product philosophy, complete **Synclavier Regen — Product + Systems Work** case study (firmware/system analysis, oscillator & modulation workflows, MIDI clock/timing, delay-system behavior, investor/product demos & docs, engagement note), and direct consultation CTA. |
| `/epk` | `src/content/pages/epk.yaml` | **EPK / Press Kit & Live Electronic Performer:** Chad's portrait + artist bio, 4 live hardware performance formats (lengths & room fits), full discography & streaming links (Spotify, Bandcamp, Apple Music, YouTube + *"Spring Breakdown"*), production/engineering credits (`Wilt by Wavr`, `spoooky by black outfit`, `2 PEACH-INDO PODCAST`), **Performance Technical Summary / Stage Rider** (footprint, power, IEM/DI, changeover times, laptop-free rig), and embedded/linked **Watch Videos + Rig Rundowns** (`Q3gwEbDGzNU`) & performance playlists. |
| `/links` | `src/content/links/hub.yaml` | **Self-Hosted Links Hub:** Clean, fast obsidian Linktree-style hub mirroring all 5 groups from `linktr.ee/chadweiske` (Work With Me, Selected Technical Work, Music, Watch / Live Systems, Support The Work) on Chad's own site. |

---

## 4. Easy Content & SEO Maintenance System

Designed so Chad (or any collaborator) can update copy, rates, releases, links, images, or SEO metadata without touching `.astro` or `.tsx` code:

### 4.1 Zod-Validated Astro Content Collections (`src/content.config.ts`)
```text
src/content/
├── site/
│   └── global.yaml          # Brand, bio, email, Linktree, socials, avatar, default SEO, JSON-LD Person config
├── pages/
│   ├── home.yaml            # Home + Live Sound & Event Production + per-page SEO block
│   ├── studio.yaml          # Studio Production + Mixing + per-page SEO block
│   ├── audio-tech.yaml      # Audio Software UX + Synclavier Regen Case Study + per-page SEO block
│   └── epk.yaml             # EPK, Discography, Credits, Tech Rider, Video Embeds + per-page SEO block
└── links/
    └── hub.yaml             # All grouped links for /links + per-page SEO block
```
Every YAML file starts with an explicit, self-documenting `seo:` block:
```yaml
seo:
  title: "..."
  description: "..."
  canonicalPath: "/studio"
  ogImage: "/images/foh-console-hero.png"
  ogType: "website"
  keywords: ["..."]
  noindex: false
```
At build time, Astro validates every file against strict Zod schemas in `src/content.config.ts` and throws clear line-level errors if a required field is missing or malformed.

### 4.2 Production SEO & Structured Data Layer
- **`src/lib/seo.ts`** (pure TypeScript, unit-tested):
  - `resolvePageSeo(site, pageSeo, siteUrl)` — computes canonical URL, absolute OG image URL, formatted title, robots directive, and meta keywords.
  - `buildJsonLdGraph(site, pageMeta)` — generates clean Schema.org JSON-LD (`Person` with `sameAs` links, `ProfessionalService` with `areaServed: Dallas-Fort Worth`, `Service` / `Offer` catalog, `MusicGroup` / `MusicAlbum` on `/epk`, and `BreadcrumbList`).
- **`src/components/SEOHead.astro`** — renders all meta tags, Open Graph, Twitter Card (`summary_large_image`), canonical `<link>`, sitemap `<link>`, and serialized JSON-LD `<script type="application/ld+json">`.
- **`@astrojs/sitemap`** — auto-generates `/sitemap-index.xml` on build (configured with `site` URL in `astro.config.mjs`, easy to change in one line when deploying to a custom domain).
- **`public/robots.txt`** & **`public/llms.txt`** — crawler directives + structured AI-readable profile of Chad's services, rates, and links.
- **`CONTENT_AND_SEO_GUIDE.md`** — plain-English maintenance handbook in the repo root explaining exactly which file to edit for rates, copy, photos, releases, domain, and SEO tags.

---

## 5. Interactive Quote & Booking Brief Builder (`QuoteBuilder.astro`)

Unifies Chad's exact Linktree booking form (`#554119063`) with the Live Sound & Studio rate tables:
- **Inquiry Type** (all 8 exact options from Chad's Linktree form, defaulting to `Live Sound / Event Production`, also supporting URL query param `?inquiry=studio|audio-tech|epk` or custom event `chad:select-scope` from Support Options / Rates rows).
- **Dynamic Scope / Starting Rate Selector:** Shows the 5 Live Sound tiers when `Live Sound / Event Production` is active, or the Studio rate highlights when `Studio Production / Mixing` is active.
- **Fields:** Name, Email, Organization / Venue, Event Date / Timeframe, City / Location, Expected Scale, Budget Range, and Message / Notes (all optional for brief generation so early-stage leads aren't blocked).
- **Smart Live Preview (`src/lib/brief.ts`):**
  - Displays starting rate + automatic non-blocking advisories (`< 72 hour rush booking`, `past date`, `outside DFW travel/lodging note`).
  - Renders a crisp monospace inquiry summary + Chad's actual response-time expectation (`"Responses typically within 2–3 business days."`).
  - **Three instant handoff actions:**
    1. **`Copy Inquiry Brief`** (Clipboard API + `<textarea>` fallback + emerald confirmation + `aria-live="polite"`).
    2. **`Email Chad Directly`** (`mailto:chadweiske@gmail.com?subject=...&body=...` pre-populated with the formatted brief!).
    3. **`Open Linktree Booking Form ↗`** (`https://tr.ee/6vYVsWiF9F`).

---

## 6. Verification Plan

1. **Unit Tests (`npm test`):** Vitest suite covering `src/lib/brief.ts` (all inquiry types, Live Sound & Studio rate presets, 72h rush boundary, past date, DFW vs. out-of-DFW travel flag, `mailto:` URL generation) AND `src/lib/seo.ts` (canonical resolution, title formatting, noindex robots tag, JSON-LD `Person`/`Service`/`BreadcrumbList` generation).
2. **Type Check & Production Build (`npm run check && npm run build`):** `astro check` (Zod content schemas + `.astro` + React/TSX strict TypeScript) and full static production build including sitemap generation with zero errors.
3. **Live Browser Verification:** Start `astro preview`, verify `/`, `/studio`, `/audio-tech`, `/epk`, and `/links` in a real browser across desktop (`1440×900`) and mobile (`390×844`), confirm the R3F 3D canvas renders smoothly with zero WebGL/console/network errors, test interactive 3D mode switching, test Quote Brief Builder pre-selection + copy + `mailto:` link, inspect JSON-LD & meta tags in the DOM, and visually review screenshots of every key section.
