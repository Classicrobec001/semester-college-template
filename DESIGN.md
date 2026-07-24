# Design

Visual system for Semester College. Register: **brand**. Aesthetic: **assured, caring, excellent** — Apple-grade restraint and scale, warmed with Airbnb humanity. Strategy: **Restrained** (disciplined neutrals + one blue accent + a warm amber whisper); warmth carried by photography, space, and detail — not decoration.

## Color (OKLCH)
- `--bg` page: `oklch(0.992 0.003 255)` — soft cool off-white (never warm cream).
- `--surface` cards/media: `oklch(1 0 0)` white.
- `--surface-2` subtle fills/hovers: `oklch(0.968 0.005 255)`.
- `--ink` headings: `oklch(0.24 0.03 262)` near-black blue-slate.
- `--body` prose: `oklch(0.42 0.022 262)` (≥7:1 on bg).
- `--muted` captions/meta: `oklch(0.52 0.02 262)` (≥4.5:1 on bg).
- `--line` hairlines: `oklch(0.90 0.006 262)`.
- Brand blue ramp (existing `--brand-*`, kept): primary = `brand-600`, deep ink-blue = `brand-800`. Accent for CTAs, links, focus. ≤15% of surface.
- Warm accent `--amber`: `oklch(0.80 0.12 76)` — rating stars, one underline flourish. Trace use only.
- Retired: multi-colour chip system (violet/coral/sun icon chips). Icons are ink-on-neutral, single, consistent.

## Typography
- Display: **Bricolage Grotesque** (700/800), `--font-display`. Tracking −0.025em; `text-wrap: balance`. Hero clamp max ≤ 5.25rem.
- Body/UI: **Hanken Grotesk** (400/500/600), `--font-sans`. Neutral, warm, highly legible; contrasts Bricolage on role + character.
- Scale (fluid, ratio ≥1.25): display-xl `clamp(2.6rem,6vw,5.25rem)`, h2 `clamp(2rem,3.6vw,3.1rem)`, h3 1.25rem, body-lg 1.125rem/1.7, body 1rem/1.65, caption 0.875rem.
- Body max line length 68ch. `text-wrap: pretty` on prose.

## Radii & elevation
- Cards `--r-card: 16px`; large media `--r-media: 22px`; inputs 12px; buttons pill.
- One elevation only per element: soft shadow OR hairline border, never both. `--shadow-e1` subtle, `--shadow-e2` for lifted media. No glows, no gradients.

## Spacing & layout
- Container `--maxw: 1200px`, gutters `clamp(1.25rem, 5vw, 4rem)`.
- Section rhythm fluid: `--section-y: clamp(5rem, 10vw, 9rem)`; vary deliberately (hero larger, dense sections tighter).
- Asymmetric, editorial compositions over uniform card grids. Break the grid for emphasis.

## Motion
- Easing `--ease-out-expo: cubic-bezier(0.16,1,0.3,1)`; durations 500–800ms reveals, 200–300ms interactions.
- Orchestrated hero entrance; per-section scroll reveals (subtle fade + 12–20px rise, staggered lists). Implemented via a `Reveal` client wrapper + IntersectionObserver; content is visible by default (SSR/no-JS/reduced-motion), the reveal is additive only when JS is active.
- Every effect has a `prefers-reduced-motion: reduce` path (instant, no transform).

## Imagery
- Fewer, decisive, cinematic photographs of real school life; warm, human, aspirational. Full-bleed / large-scale moments. Verified Unsplash placeholders until real assets arrive. Descriptive, voiced alt text.
