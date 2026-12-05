# Chad Weiske — Live Sound + Event Production (Astro Site Design Spec)

**Date:** 2026-12-05  
**Target Directory:** `C:\Users\trave\chad-weiske`  
**Stack:** Astro 5 (static output), Tailwind CSS v4, TypeScript, Vitest

---

## 1. Purpose & Audience

Build a fast, high-craft single-page Astro web application for **Chad Weiske** — a Dallas–Fort Worth-based Live Sound Engineer and Event Production Manager available for local and travel-based work.

**Primary audience:** Venues, promoters, touring artists, event producers, corporate program leads, and organizers of technically complex live productions evaluating Chad for hire.

**Success criteria:**
- Immediately communicates Chad's calm, direct, detail-aware, artist-respectful reputation (former Production Manager at Legacy Hall in North Texas).
- Presents every provided section cleanly and faithfully without marketing fluff or visual gimmicks.
- Converts visitors into well-structured inquiries via an interactive **Quote Brief Builder** that produces a ready-to-copy production brief alongside a direct handoff to Chad's contact hub (`https://tr.ee/6vYVsWiF9F`).
- Easy for Chad to update copy, rates, or swap in personal photography from a single typed data file (`src/data/site.ts`).

---

## 2. Visual System — Backstage Technical Editorial

### 2.1 Color Tokens
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#090A0D` | Primary page ground (deep matte obsidian) |
| `--bg-surface` | `#111318` | Console-deck elevated cards & sections |
| `--bg-elevated` | `#161920` | Interactive panels, inputs, highlighted rows |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Architectural hairlines & dividers |
| `--border-accent` | `rgba(229, 164, 59, 0.45)` | Active/focused card borders |
| `--accent-amber` | `#E5A43B` | Primary tungsten stage-wash accent & primary CTA |
| `--accent-amber-soft` | `#F4C16B` | Hover highlight & warm typographic emphasis |
| `--signal-green` | `#34C77B` | Live availability LED dot & copy confirmation only |
| `--text-primary` | `#F3F1EC` | Primary headings & emphasized text |
| `--text-secondary` | `#A1A6B3` | Body copy & descriptions |
| `--text-muted` | `#6C7280` | Technical channel indices & metadata labels |

### 2.2 Typography
- **Display / Headings:** `Space Grotesk` (weights 500, 600, 700; tight `-0.03em` display tracking)
- **Body:** `Inter` (weights 400, 500, 600; generous `1.65` line height)
- **Technical Metadata / Rates / Brief Output:** `JetBrains Mono` (weights 400, 500)
- Loaded cleanly via Google Fonts with `display=swap` and crisp system fallbacks.

### 2.3 Bespoke Visuals & Swappable Media
Two custom low-key dark atmospheric images are generated and stored in `public/images/` (and referenced solely in `src/data/site.ts` for one-line replacement later):
1. `public/images/foh-console-hero.png` — Moody wide shot of a dark front-of-house live audio console with warm tungsten stage lighting in the background, heavily dark-vignetted for effortless text contrast.
2. `public/images/venue-stage-rig.png` — Atmospheric wide shot of a live concert hall stage truss, warm tungsten wash, and PA line array rig in dramatic low-key lighting for the Credentials / Legacy Hall section.

Subtle precision inline SVGs reinforce the live-production craft: horizontal calibration tick dividers, FOH channel badges (`CH 01`–`CH 05`), and a connected 3-stage lifecycle progression line (`01 Pre-Production → 02 Event Day → 03 Full Cycle`).

---

## 3. Page Architecture & Content Sections

All sections live on a single static page (`src/pages/index.astro`) wrapped in `src/layouts/BaseLayout.astro`:

1. **`Header.astro`** — Sticky translucent obsidian top bar (`backdrop-blur`), `CHAD WEISKE` monogram/wordmark + `LIVE SOUND · PRODUCTION`, desktop jump navigation (`Services`, `Support`, `Background`, `Rates`, `Brief`), mobile jump drawer/menu toggle, and primary amber `Start a Conversation` button scrolling to `#brief`.
2. **`Hero.astro`** — Full-bleed atmospheric backdrop with subtle vignette, emerald live-status badge (`BASED IN DALLAS–FORT WORTH · LOCAL & TRAVEL`), Chad Weiske identity eyebrow, `Live Sound + Event Production` H1, subtitle + opening promise, dual CTAs (`Build a Quick Inquiry` → `#brief` and `Direct Contact ↗` → `https://tr.ee/6vYVsWiF9F`), and the 3-column **At a Glance** advance-sheet bar (`Best Fit`, `Support Windows`, `For a Quote`).
3. **`Philosophy.astro`** — Two-column editorial block pairing **What You Are Hiring For** (*"Production problems are rarely technical in isolation."*) with a framed **Working Style** dossier card (*"Direct, calm, detail-aware, and artist-respectful."*).
4. **`Services.astro`** — 5-channel modular grid (`CH 01` Production Management, `CH 02` Show Advancing, `CH 03` Live Audio Engineering, `CH 04` Technical Coordination, `CH 05` Event-Day Execution). Desktop layout uses a balanced editorial bento grid (top 2 wider cards + bottom 3 cards) with concise scope tags extracted faithfully from the provided copy.
5. **`SupportOptions.astro`** — 3-column lifecycle progression (`01 Pre-Production`, `02 Event Day`, `03 Full Cycle` with subtle amber highlight for end-to-end continuity). Each card presents Summary, **Outcome**, **Typical Deliverables**, and a `Select for Quote →` action that pre-selects the matching scope in the Quote Brief Builder (`Pre-Production` → `pre-production`, `Event Day` → `event-day-full`, `Full Cycle` → `full-cycle`) and scrolls smoothly to `#brief`.
6. **`Credentials.astro`** — Asymmetric two-column layout:
   - Left: **Selected Background** (highlighting Former Production Manager at Legacy Hall in North Texas plus the 3 additional background pillars) paired with the atmospheric `venue-stage-rig.png` frame.
   - Right: **Selected Results** rendered as 4 crisp numbered proof cards (`01`–`04`).
7. **`Rates.astro`** — Console-spec pricing table showing all 5 tiers (`$500`, `$450`, `$750`, `$1,250`, `Custom quote`). Each row is keyboard-accessible and clickable to pre-select that tier in `#brief`. Directly below: the exact additional-billing notice (overtime, rush bookings under 72 hours, travel outside DFW, lodging, per diem, crew labor, rentals, third-party vendor costs) and final-pricing factors.
8. **`QuoteBuilder.astro`** — Combines **Start a Conversation** copy (*"Early-stage conversations are welcome..."*) with the interactive two-column **Quote Brief Builder**:
   - **Inputs (all optional so early-stage leads feel zero friction):**
     - Support Scope (`<select>` / segmented pills synced to the 5 rate tiers)
     - Event Date (date input + free-text flexibility note, e.g. `"TBD / Fall 2026"` fallback via an optional date note or empty state)
     - City or Venue (text input)
     - Event Type (select: Concert, Festival, Touring Artist, Corporate Program, Private / Special Event, Technically Demanding One-Off, Still Taking Shape)
     - Expected Scale (select: Intimate / Under 250, Mid-size / 250–1,000, Large / 1,000–3,000, Festival / 3,000+ or Multi-Stage, TBD)
     - Budget Range (optional text input)
     - Timeline & Notes (textarea)
   - **Live Output Panel:**
     - Displays selected scope & starting rate badge (e.g., `Starting at $1,250` or `Custom quote`).
     - Displays non-blocking contextual advisories when applicable:
       - **Rush window notice** if chosen date is within 72 hours of current time (`< 72h`).
       - **Past date notice** if chosen date is in the past.
       - **Travel notice** if city/venue is filled and does not match DFW metroplex areas.
     - Crisp monospace plain-text inquiry brief preview formatted cleanly for email, DM, or text.
     - Action buttons:
       - **`Copy Inquiry Brief`** — Copies formatted text via `navigator.clipboard.writeText` with a `<textarea>` + `document.execCommand('copy')` fallback, toggling button state to emerald `Copied to Clipboard ✓` for 2.5 seconds (plus `aria-live="polite"` announcement).
       - **`Open Contact Hub (tr.ee) ↗`** — Opens `https://tr.ee/6vYVsWiF9F` in a new tab (`target="_blank" rel="noopener noreferrer"`).
       - **`Reset`** — Clears all fields back to defaults.
9. **`Footer.astro`** — Compact colophon with Chad Weiske · Live Sound + Event Production · Dallas–Fort Worth · Direct contact link (`https://tr.ee/6vYVsWiF9F`) · Back to top.

---

## 4. Module Boundaries & Data Flow

```text
src/
├── data/
│   └── site.ts              # Single typed source of truth (copy, services, rates, media paths, contact URL)
├── lib/
│   ├── brief.ts             # Pure TypeScript: QuoteBriefInput types, isRushBooking, isLikelyOutsideDfw, formatQuoteBrief
│   └── brief.test.ts        # Vitest unit tests for brief.ts
├── styles/
│   └── global.css           # Tailwind v4 @import + @theme tokens + custom console grid/motion styles
├── layouts/
│   └── BaseLayout.astro     # HTML shell, SEO/OG meta tags, font links, reduced-motion support
├── components/
│   ├── Header.astro
│   ├── Hero.astro
│   ├── Philosophy.astro
│   ├── Services.astro
│   ├── SupportOptions.astro
│   ├── Credentials.astro
│   ├── Rates.astro
│   ├── QuoteBuilder.astro   # Contains scoped client <script> importing from ../lib/brief
│   └── Footer.astro
└── pages/
    └── index.astro          # Composes sections using src/data/site.ts
```

**Cross-section interaction (no global framework store needed):**
- `SupportOptions.astro` and `Rates.astro` buttons emit a small typed custom DOM event (`chad:select-scope` with `{ detail: { tierId } }`) and scroll smoothly to `#brief`.
- `QuoteBuilder.astro`'s client script listens for `chad:select-scope`, updates the Support Scope control, re-renders the live brief via `formatQuoteBrief()`, and briefly highlights the brief preview border in warm amber.

---

## 5. Error Handling, Accessibility & Progressive Enhancement

- **No-JS resilience:** All editorial sections, rates, credentials, and direct `https://tr.ee/6vYVsWiF9F` links render as pure static HTML with zero JavaScript required.
- **Clipboard fallback:** If `navigator.clipboard` fails (e.g., restricted context), fall back to hidden `<textarea>` selection; if that also fails, show a clear inline hint to select & copy the preview text directly.
- **Accessibility:** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), single `<h1>`, skip-to-content link, visible amber `:focus-visible` rings, `aria-live="polite"` status feedback for copy/scope updates, WCAG AA/AAA text contrast against `#090A0D` / `#111318`, and `@media (prefers-reduced-motion: reduce)` disabling smooth-scroll and reveal transitions.
- **Image fallbacks:** Containers carry rich obsidian-to-amber CSS gradients underneath `<img>` elements so pages still look crisp even if an image loads slowly or is replaced.

---

## 6. Verification Plan

1. **Unit tests (`npm test`):** Vitest suite covering `src/lib/brief.ts` (all 5 rate tiers, early-stage empty input, 72-hour rush detection boundary, past-date handling, DFW vs. out-of-DFW travel hint, and formatted text output).
2. **Type check & Production Build (`npm run check && npm run build`):** `astro check` (TypeScript + `.astro` strict checking) and static production build with zero errors or warnings.
3. **Live Browser Verification:** Launch `astro preview`, inspect the live site in a real browser across desktop (`1440×900`) and mobile (`390×844`) viewports, verify zero console/network errors, verify clicking Support Options / Rate rows pre-populates the Quote Brief Builder, verify rush/travel advisories and Copy button behavior, and visually inspect screenshots for layout polish and contrast.
