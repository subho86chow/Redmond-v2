<!-- Progress tracker: live build status — update this after every session -->

# Progress Tracker

**Last updated:** 2026-06-20
**Current phase:** MeetTeam Expand-on-Hover Gallery
**Overall status:** Active Development

---

## Completed

- [x] Project initialized with Vite + React 19 + TypeScript 5.8
- [x] Tailwind CSS v4 configured with `@theme` design tokens
- [x] Design system: 8 brand colors, 3 font families, custom CSS utilities
- [x] GlassCard reusable component (intensity + glow variants)
- [x] Header: split logo (left) + centered glass pill nav (no Book Now CTA)
- [x] Hero: Book Now! + Watch Experience CTAs — carousel removed, replaced by ScrollStroke SVG
- [x] ShaderGradientBackground: `@shadergradient/react` waterPlane full-page animated bg
- [x] Services: 2-column full-width 3D tilt card grid, icons removed from card tops
- [x] Service3DCard: 3D tilt, glass effect synced with GlassCard presets (blurMap + glowMap)
- [x] 3D card system: CardContainer/CardBody/CardItem primitives in ui/3d-card.tsx
- [x] StatsBanner: CountUp animated stat numbers on viewport entry
- [x] SplitContent: 65/35 IV drips grid + beauty treatments accordion
- [x] SplitContent: "+ View All" full catalog overlay with all treatments
- [x] SplitContent: individual drip detail modal with pricing and benefits
- [x] MeetTeam: team grid with staggered scroll animations
- [x] Testimonials: review grid with staggered scroll animations
- [x] AnimatedSection: fade-up on scroll/mount wrapper for all below-fold sections
- [x] PreFooter: booking intake form with validation and success confirmation
- [x] PreFooter: social platforms section with newsletter signup
- [x] PreFooter: clinic location cards (Mumbai + Kolkata) with route links
- [x] Footer: link columns, back-to-top, intake hotline, legal disclaimer
- [x] TypeScript interfaces defined for all data types (types.ts)
- [x] Static data populated for all sections (data.ts)
- [x] Motion/AnimatePresence animations on all interactive elements
- [x] Full responsive design (mobile 375px → desktop 1440px)
- [x] All 9 context files populated
- [x] vercel.json created for Vite SPA deployment
- [x] liquid-glass-react tried and reverted — caused issues, fully removed
- [x] ScrollStroke: scroll-driven SVG path — uses exact reference path from temp-component.tsx, absolute within wrapper, draws 0→1 on scroll, moves with sections
  - [x] **Editorial Hero Redesign** — complete hero overhaul with cinematic editorial aesthetic
  - [x] Replaced CosmicOceanShader with static bg-big.png (desktop/tablet) and bg-mobile.png (mobile)
  - [x] Removed ScrollStroke component entirely
  - [x] Cinematic vignette, ambient glow, and vertical line pattern overlays
  - [x] Full-viewport hero (h-dvh) with 12-col grid layout
  - [x] "CREATIVE AGENCY" headline in Playfair Display (overlapping model on desktop)
  - [x] Left column: intro copy + "Book an Appointment" CTA + arrow button
  - [x] New Header: minimalist logo + centered pill nav (Home, About Us, Services, Contact, Blog)
  - [x] Font families changed to Playfair Display (headings) + Inter (body) + JetBrains Mono (mono)
  - [x] Dark editorial bg (#000) throughout
  - [x] Staggered fade-up entrance animations
  - [x] **Refined background** — bg images moved to App.tsx as `fixed` full-page backdrop (same bg across entire page)
  - [x] Stripped service badges, floating cards, and rating section from Hero for cleaner editorial focus
- [x] **MeetTeam Expand-on-Hover** — replaced video+glass card layout with SkiperUI-inspired horizontal expand gallery

## In Progress

- [ ] None currently

## Up Next

- [ ] Add real video content to "Watch the Experience" modal
- [ ] Replace Unsplash placeholder images with actual clinic photography
- [ ] Integrate real Google Maps embeds in clinic location cards
- [ ] Add analytics event tracking
- [ ] Connect booking form to actual backend API
- [ ] Add SEO meta tags and Open Graph data
- [ ] Consider adding a CMS for content management

## Blocked

- None

---

## Known Issues

| Issue | Severity | Status |
|-------|----------|--------|
| Booking form is simulation-only (no backend persistence) | Low | Known (by design) |
| Video modal is placeholder — no actual video playback | Low | Known (pending content) |
| Social media links point to homepages (not clinic profiles) | Low | Known (pending real profiles) |
| Team member images are Unsplash placeholders | Low | Known (pending real photos) |
| Map links go to google.com/maps (not actual clinic locations) | Low | Known (pending real coordinates) |

---

## Decisions Made

- **2026-06 (initial build)** — Single-page landing app (SPA) with anchored sections, no router needed
- **2026-06 (initial build)** — Vite over Next.js: simpler for static landing page, no SSR needed
- **2026-06 (initial build)** — Static data in `src/data.ts` over CMS: simpler, faster, no backend dependency
- **2026-06 (initial build)** — Tailwind v4 `@theme` tokens over `tailwind.config.ts`: modern approach, cleaner
- **2026-06 (initial build)** — Motion (Framer Motion successor) for animations: lightest bundle, declarative API
- **2026-06 (initial build)** — No emojis anywhere: Lucide React icons exclusively for professional clinical aesthetic
- **2026-06 (initial build)** — Booking simulation only: intake form stores in component state, no backend

---

## Session Notes

**2026-06-18 (afternoon)**
- Added `ScrollStroke.tsx`: scroll-driven SVG path animation using useScroll + motion.path
  - Uses exact SVG path from temp-component.tsx reference
  - pathLength mapped 0→1 over full window scroll
  - Absolute-positioned within content wrapper (not fixed) — scrolls naturally with sections
  - pointer-events-none — never blocks interaction
  - Fully typed with motion/react (v12.23.24)
- Hero: removed image carousel entirely — simpler single-column headline + CTAs
- Service3DCard: glass effect presets synced exactly with GlassCard (blurMap + glowMap values)
- Services: now full-width (removed max-w-2xl constraint from grid), 2 cards only
- Service3DCard: icons removed from card tops per design request
- Debugging fix: removed width/height HTML attributes from SVG (they override CSS inset-0)
- CSS size dropped from 63.56 kB → 60.45 kB (carousel styles removed)

**2026-06-18 (morning)**
- Glass Card sync + Service section polish

**2026-06-17**
- Context files populated: all 9 context files filled with real project data extracted from the codebase
- Project is a complete, production-grade landing page for Red Monk Wellness Clinic
- All 10 components are fully implemented with real content
- No errors or broken functionality identified during review
- Next: consider adding real backend booking, replacing placeholder images, connecting actual social/map URLs

**2026-06-20 (Editorial Hero Redesign)**
- Removed CosmicOceanShader (WebGL shader background) entirely
- Removed ScrollStroke (scroll-driven SVG) entirely
- Replaced animated background with static `/bg-big.png` (desktop/tablet) and `/bg-mobile.png` (mobile) from `/public/`
- Rewrote Hero.tsx as full-viewport editorial hero:
  - 3-layer cinematic overlays: ambient glow, vertical lines pattern, vignette box-shadow
  - 12-column grid layout: left (intro + CTA), center (CREATIVE AGENCY headline), right (service badges)
  - Floating bottom cards: image preview + "99% Happy Clients" glass stat card
  - Bottom-right rating: 5 stars, overlapping avatars, "4.8/5" + "5,000+ Happy Clients Worldwide"
  - Separate mobile layout: vertically stacked content (intro → CTAs → badges → headline → cards → rating)
  - Staggered fade-up entrance animations gated on image onLoad
- Rewrote Header.tsx with minimalist editorial style:
  - Left: monogram icon + "RED MONK" text
  - Center: floating pill nav (Home, About Us, Services, Contact, Blog)
  - Mobile: hamburger with AnimatePresence drawer
- Font change: Space Grotesk → Playfair Display (headings), Noto Sans → Inter (body)
- Color scheme: white→black bg, neutral-scale→white-opacity text/borders
- Updated all context files (ui-tokens.md, ui-rules.md, ui-registry.md, architecture.md, progress-tracker.md)
- Removed `border-amber-50` stray class from GlassCard.tsx
- Bundle: JS dropped from 1,304 kB → 529 kB (WebGL + SVG removed)

**2026-06-20 (MeetTeam Expand-on-Hover)**
- Replaced entire `MeetTeam.tsx` with SkiperUI-inspired `HoverExpand_001` pattern:
  - Horizontal gallery where team member cards expand on hover (3.5rem → up to 55vw)
  - Dark editorial theme: black bg, white opacity text, primary-red accents
  - Expanded cards show: role, name, bio (line-clamped), email & LinkedIn icons
  - Collapsed cards show vertically-oriented first name label
  - Lives `#team` section id for nav compatibility
  - Uses `motion/react` (same as project's animation lib) — no new dependencies
  - Removed: GSAP, video playback, ScrollTrigger pinning, GlassCard dependency
  - TypeScript check + Vite build: zero errors
