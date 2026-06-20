<!-- UI rules: how the interface behaves — layout, interactions, and component patterns -->

# UI Rules

Concise rules for building Red Monk Wellness Clinic UI. The codebase is the source of truth — these rules document the patterns already in place so new work stays consistent.

---

## Font

Three Google Font families loaded via CDN in `src/index.css`:
- **Inter** — body text, inputs, general content
- **Playfair Display** — display headings, section titles, hero headlines (via `.text-display` class)
- **JetBrains Mono** — labels, tags, prices, monospaced data (via `.font-mono`)

Apply `.text-display` to any heading that should use Playfair Display. Apply `.font-mono` for technical labels and data.

---

## Layout

- Page max-width: `max-w-7xl` (1280px), centered with `mx-auto`
- Hero section: full viewport (`h-dvh min-h-[600px] max-h-[1080px]`), no max-width constraint, uses `px-6 sm:px-10 lg:px-14`
- Content padding: `px-4 sm:px-6 lg:px-8`
- Section vertical spacing: `py-16 sm:py-24`
- Gap between section header and content: `mb-16`
- Header: fixed `top-5`, left-aligned logo with centered pill nav
- All sections use `scroll-mt-14` to account for fixed header offset
- Section dividers: `border-y border-light-blush/20` or `border-t border-light-blush/25`

---

## Navbar

Floating pill navbar — `rounded-full` with `bg-black/20 backdrop-blur-xl border-white/8` (border-white/10 when scrolled).

**Nav items (in order):** Home, About Us, Services, Contact, Blog

- Active item: `text-white bg-white/10`
- Inactive item: `text-white/50 hover:text-white hover:bg-white/5`
- Font: `text-[11px] uppercase tracking-[0.12em] font-medium`
- Active state indicator: background fill (pill shape)
- Logo: left-aligned, minimalist monogram (`Activity` icon in `w-8 h-8 rounded-lg bg-white/5 border border-white/10`) + "RED MONK" text
- No Book Now CTA in nav — CTA lives in the hero section
- Mobile: hamburger icon (right), drawer with AnimatePresence

---

## Cards

Every content section uses `GlassCard` component:

```
background:    bg-white (all intensities map to white)
border:        1px solid border-neutral-200
border-radius: rounded-2xl
shadow:        shadow-sm (hover: shadow-md if interactive)
hover:         -translate-y-1 (if interactive)
```

Props:
- `intensity`: "low" | "medium" | "high" (all map to white bg currently)
- `glowColor`: "red" | "blush" | "neutral" | "none" (subtle shadow variations)
- `interactive`: boolean — adds hover lift + cursor-pointer

Never use colored card backgrounds. Color goes inside cards via badges, icons, borders, and text.

---

## Typography Hierarchy

Four levels used consistently:

**Hero headline** — main page title (editorial, full-viewport)
```
font-family: Playfair Display (.text-display)
font-size:   text-[clamp(4rem,12vw,10rem)] (desktop) / [clamp(2.5rem,15vw,5rem)] (mobile)
font-weight: font-black (900)
line-height: leading-[0.85] (desktop) / leading-[0.9] (mobile)
color:       text-white
letter-spacing: tracking-[-0.03em]
text-shadow: 0 4px 40px rgba(0,0,0,0.5)
```

**Section headings** — card titles, page section titles
```
font-family: Playfair Display (.text-display)
font-size:   text-2xl sm:text-4xl lg:text-5xl
font-weight: font-extrabold (800)
color:       text-white
```

**Card titles** — individual card headings
```
font-family: Playfair Display (.text-display)
font-size:   text-base or text-lg
font-weight: font-bold (700)
color:       text-white
```

**Body text** — descriptions, paragraphs
```
font-family: Inter
font-size:   text-xs to text-sm
font-weight: font-light (300) or font-normal (400)
color:       text-white/60 or text-white/80
```

**Mono labels** — tags, dates, technical text
```
font-family: JetBrains Mono (.font-mono)
font-size:   text-[9px] to text-xs
font-weight: font-medium (500) or font-bold (700)
color:       text-white/40 to text-white/70
text-transform: uppercase
letter-spacing: tracking-wider or tracking-widest
```

---

## Badges / Tags

All tags use monospace font with uppercase tracking:

```
padding:     px-2 py-0.5 (small) or px-3.5 py-1.5 (pill)
font-size:   text-[10px] or text-xs
font-weight: font-bold or font-extrabold
font-family: font-mono
text-transform: uppercase
letter-spacing: tracking-wider or tracking-widest
```

---

## Buttons

**Primary (Editorial White — Hero CTA):**
```
background:    bg-white hover:bg-white/90
text:          text-black
border-radius: rounded-full
padding:       px-6 py-3 (desktop), px-5 py-2.5 (mobile)
font-size:     text-[11px] or text-xs
font-weight:   font-semibold
icon:          ArrowUpRight w-3.5 h-3.5 (group-hover hover translate)
transition:    transition-all duration-300
```

**Secondary Arrow (Hero):**
```
background:    transparent
border:        border border-white/20
text:          text-white/60
border-radius: rounded-full
size:          w-11 h-11 (desktop), w-10 h-10 (mobile)
hover:         hover:text-white hover:border-white/40
```

**Primary (Red CTA — below-fold):**
```
background:    bg-cta-red
text:          text-white
border-radius: rounded-full
padding:       px-5 py-2.5 (or px-8 py-4 for large)
font-size:     text-xs or text-sm
font-weight:   font-bold
hover:         hover:bg-deep-red or hover:opacity-95
shadow:        shadow-md shadow-primary-red/20
transition:    transition-all duration-300
```

**Glass Editorial Card Surface:**
```
background:    rgba(255,255,255,0.04)
backdrop:      blur(20px)
border:        1px solid rgba(255,255,255,0.08)
border-radius: rounded-xl
```

---

## Form Inputs

```
background:        bg-white
border:            border border-light-blush/30
border-radius:     rounded-lg
padding:           px-3.5 py-2.5
font-size:         text-xs
font-family:       font-sans (Inter)
color:             text-neutral-900
placeholder color: placeholder:text-neutral-300
focus:             focus:outline-none focus:border-cta-red
transition:        transition-all
```

---

## Tables

No table components currently exist in the project.

---

## Empty States

No empty states currently implemented. All sections render with static data from `src/data.ts`.

---

## Modals

Two modal patterns used:

**Video/Experience Modal:**
```
backdrop:    fixed inset-0 bg-black/75 backdrop-blur-sm
container:   bg-neutral-950 border border-neutral-800 rounded-2xl
header:      bg-neutral-900 border-b border-neutral-800
close:       absolute top-right × button or "Close ×" in header
animation:   Motion scale(0.9→1) + opacity(0→1)
```

**Catalog Overlay:**
```
backdrop:    fixed inset-0 bg-black/75 backdrop-blur-md
container:   bg-white rounded-3xl border border-light-blush/30
header:      bg-cta-red text-white
close:       X icon button in header
animation:   Motion scale(0.95→1) + opacity + y offset
```

Both use `<AnimatePresence>` from Motion for enter/exit animations.

---

## Tailwind v4 Note

This project uses Tailwind v4. Tokens are defined with `@theme` in `src/index.css` — no `tailwind.config.ts` needed. The `@tailwindcss/vite` plugin is configured in `vite.config.ts`.

---

## Do Nots

- Never use Tailwind's built-in color classes (`bg-red-500`, `text-gray-600`) — use project tokens or white opacity scale
- Never define colors in `tailwind.config.ts` — use `@theme` in `src/index.css`
- Never use emojis as icons — always use Lucide React (`lucide-react`)
- Never use `hover:scale-*` transforms that shift layout (use `hover:-translate-y-*` or `hover:scale-*` on isolated elements only)
- Never hardcode `#` hex values in component JSX — use Tailwind token classes or CSS custom classes
- Hero section must always be full viewport (`h-dvh`) — never use padding to push content
- Never add floating nav CTA buttons — the only CTA is in the hero section
