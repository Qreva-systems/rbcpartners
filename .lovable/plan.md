# RBC Partners Website — Build Plan

A professional, multi-page advisory firm website built on the navy + gold brand identity from the supplied logo, with the provided copy laid out across dedicated routes.

## Brand system (global tokens in `src/styles.css`)

- **Navy** `#1a2a52` (primary) — derived from the logo wordmark
- **Gold** `#c9a14a` (accent) — derived from the logo diamond/underline
- **Ivory** `#fafaf7` (background), **Ink** `#0d1530` (deep text), warm neutrals for surfaces
- Typography: **Cormorant Garamond** (display serif, echoes the logo) + **Inter** (body sans). Distinct from the AI-default Inter-only look.
- Restrained motion (fade/slide-up on scroll), thin gold dividers as a recurring motif, generous whitespace, editorial feel suited to a financial advisory firm.

## Routes (TanStack file-based)

| File | Path | Purpose |
|---|---|---|
| `src/routes/index.tsx` | `/` | Home: hero, trust bar, about teaser, services grid, approach, why, industries, outcomes, CTA |
| `src/routes/about.tsx` | `/about` | Full About content |
| `src/routes/services.tsx` | `/services` | All 8 services with detail |
| `src/routes/approach.tsx` | `/approach` | 7-step methodology |
| `src/routes/industries.tsx` | `/industries` | Sectors served |
| `src/routes/contact.tsx` | `/contact` | Consultation form + contact details |
| `src/routes/privacy.tsx` | `/privacy` | Privacy policy stub |

Each route gets unique `head()` meta (title, description, og tags).

## Shared components

- `src/components/site/SiteHeader.tsx` — logo + nav + "Schedule a Consultation" CTA
- `src/components/site/SiteFooter.tsx` — brand statement, nav, legal
- `src/components/site/Section.tsx` — consistent section wrapper
- `src/components/site/ServiceCard.tsx`, `ApproachStep.tsx`, `IndustryTile.tsx`, `OutcomeStat.tsx`

Header/footer rendered in `__root.tsx` around the `<Outlet />`.

## Assets

- Upload `rbc-logo.png` and `rbcIcon.png` via `lovable-assets` → import JSON pointers for the header logo and favicon link in `__root.tsx` head.

## Home page composition

1. Hero — serif headline, supporting copy, navy primary CTA + gold-outline secondary CTA, subtle gold accent divider
2. Trust bar — single-line statement on ivory band
3. About teaser — two-column with gold rule
4. Services — 8-card grid (3 cols desktop)
5. Approach — numbered 7-step vertical timeline with gold numerals
6. Why RBC — checklist on navy panel with gold check marks
7. Industries — tile grid
8. Outcomes — 6 outcome stats/blurbs
9. Closing CTA band — navy with gold accents
10. Footer

## Out of scope (this turn)

- Functional contact form submission (renders form UI only; wiring backend can be a follow-up)
- Real client logos (trust bar uses copy only as per brief)

## Technical notes

- All colors via semantic tokens (no hard-coded hex in components).
- Add Google Fonts via `<link>` in `__root.tsx` head.
- Use `framer-motion` for restrained scroll-in animations (install via bun).
- Update placeholder `index.tsx`; remove blank-app placeholder image.
