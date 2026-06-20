<!-- UI tokens: the design system values the agent must use for all styling -->

# UI Tokens

Design tokens for **Red Monk Wellness Clinic**. All colors, typography, spacing, and component values extracted from the delivered codebase. Use these exact values throughout — never hardcode colors or use raw Tailwind color classes in components.

---

## How to Use

This project uses **Tailwind CSS v4**. All design tokens are defined using the `@theme` directive in `src/index.css`. No `tailwind.config.ts` needed.

Tailwind v4 automatically generates utility classes from `@theme` variables:

```tsx
// Correct — uses generated utility classes
className="bg-primary-red text-white border-light-blush/20"

// Also correct (when a custom CSS class exists)
className="hero-red-gradient"

// Never — hardcoded hex values
className="bg-[#A62125] text-[#1a1a1a]"

// Never — raw Tailwind color classes (not defined in @theme)
className="bg-red-500 text-gray-600"
```

---

## globals.css — Complete Token Definition

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Playfair Display", serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  /* Brand Colors */
  --color-primary-red: #A62125;
  --color-cta-red: #CD3134;
  --color-deep-red: #801115;
  --color-highlight-red: #E05C5C;
  --color-soft-coral: #DE918B;
  --color-dusty-rose: #B77770;
  --color-warm-muted: #954A45;
  --color-light-blush: #EDB7AF;

  /* Editorial Colors */
  --color-editorial-bg: #0a0a0a;
  --color-editorial-surface: rgba(255,255,255,0.05);
  --color-editorial-border: rgba(255,255,255,0.08);
}
```

### Custom CSS Classes (also in index.css)

```css
.text-display {
  font-family: var(--font-display);
}

/* Editorial overlay utilities */
.vignette-overlay {
  box-shadow: inset 0 0 200px rgba(0, 0, 0, 0.7);
}

.hero-vertical-lines {
  background-image: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 38px,
    rgba(255, 255, 255, 0.04) 38px,
    rgba(255, 255, 255, 0.04) 39px
  );
  background-size: 39px 100%;
}

.hero-ambient-glow {
  background: radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.07) 0%, transparent 70%);
}

/* Glass surfaces for editorial cards */
.glass-editorial {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-editorial-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.12);
}
```

---

## Color Usage Guide

### Page Layout

| Element           | Token / Class          |
| ----------------- | ---------------------- |
| Page background   | `bg-black`             |
| Editorial background | `bg-editorial-bg`   |
| Hero background images | `bg-big.png` (desktop), `bg-mobile.png` (mobile) |
| Card / surface    | `glass-editorial` (transparent glass) |
| Default border    | `border-white/10`      |
| Divider border    | `border-white/10`      |

### Typography Colors

| Element                | Token / Class            |
| ---------------------- | ------------------------ |
| Headings, primary text | `text-white`             |
| Secondary text         | `text-white/80`          |
| Muted text             | `text-white/60` / `text-white/50` |
| Placeholder            | `placeholder:text-white/40` |

### Brand Colors

| Token              | Hex       | Usage                                              |
| ------------------ | --------- | -------------------------------------------------- |
| `primary-red`      | `#A62125` | Logo, active nav, section accents                  |
| `cta-red`          | `#CD3134` | Primary buttons, call-to-action elements           |
| `deep-red`         | `#801115` | Gradient start, darker hover states                |
| `highlight-red`    | `#E05C5C` | Glow effects, decorative blobs                     |
| `soft-coral`       | `#DE918B` | Soft decorative backgrounds                        |
| `dusty-rose`       | `#B77770` | Unused directly in components                      |
| `warm-muted`       | `#954A45` | Secondary body text, subtle accents                |
| `light-blush`      | `#EDB7AF` | Light backgrounds, borders, decorative elements    |

### Status Colors (used inline)

| Status  | Color Class           |
| ------- | --------------------- |
| Success | `text-emerald-700`, `bg-emerald-100` |
| Error   | `bg-red-50`, `border-primary-red/20`, `text-primary-red` |

---

## Typography

| Element                  | Font              | Size                  | Weight        | Color        |
| ------------------------ | ----------------- | --------------------- | ------------- | ------------ |
| Hero headline (desktop)  | Playfair Display  | `[clamp(4rem,12vw,10rem)]` | 900 (black)   | `text-white` |
| Hero headline (mobile)   | Playfair Display  | `[clamp(2.5rem,15vw,5rem)]` | 900 (black)   | `text-white` |
| Section heading          | Playfair Display  | `2xl-5xl`             | 800 (extrabold)| `text-white` |
| Card title               | Playfair Display  | `base-lg`             | 700 (bold)    | `text-white` |
| Body text                | Inter             | `xs-sm`               | 300-400 (light)| `text-white/60-80` |
| Body text (large)        | Inter             | `sm-base`             | 400 (normal)  | `text-white/80` |
| Label / chip             | JetBrains Mono    | `10px-xs`             | 500-700 (medium-bold) | `text-white/40-70` |
| Small muted              | Inter             | `9px-10px`            | 400 (normal)  | `text-white/50` |
| Uppercase tags           | Inter             | `10px-xs`             | 600-700 (semibold-bold) | `text-white/60-70` |
| Price / mono data        | JetBrains Mono    | `sm`                  | 700 (bold)    | `text-white` |

---

## Spacing

| Token       | Value | Usage                       |
| ----------- | ----- | --------------------------- |
| `gap-2`     | 8px   | Micro gaps, icon spacing    |
| `gap-4`     | 16px  | Button groups, grid gaps    |
| `gap-8`     | 32px  | Card grid spacing           |
| `p-6`       | 24px  | Card padding (standard)     |
| `p-8`       | 32px  | Large card padding          |
| `px-4 py-3` | 16/12px | Accordion row padding     |
| `px-5 py-2.5` | 20/10px | Button padding (pill)     |
| `rounded-full` | 9999px | Pill buttons, badges, navbar |

---

## Component Tokens

### GlassCard (reusable)

```
background:    bg-white
border:        1px solid border-neutral-200
border-radius: rounded-2xl
shadow:        shadow-sm (hover: shadow-md)
hover:         -translate-y-1 (if interactive)
```

### Buttons (Primary — Book Now / CTA)

```
background:    bg-cta-red (or hero-red-gradient)
text:          text-white
border-radius: rounded-full
padding:       px-5 py-2.5 (or px-8 py-4 for large)
font-size:     text-xs/sm
font-weight:   font-bold
hover:         hover:bg-deep-red / hover:opacity-95
shadow:        shadow-md shadow-primary-red/20
transition:    transition-all duration-300
```

### Buttons (Secondary — Glass)

```
background:    bg-white/30 backdrop-blur-md
border:        border border-white/50
text:          text-primary-red
border-radius: rounded-full
hover:         hover:bg-white/60
```

### Input Fields

```
background:  bg-white
border:      border border-light-blush/30
border-radius: rounded-lg
padding:     px-3.5 py-2.5
font-size:   text-xs
text:        text-neutral-900
placeholder: placeholder:text-neutral-300
focus:       focus:outline-none focus:border-cta-red
```

### Badges / Tags

```
background:    bg-primary-red/10 or bg-cta-red/10
text:          text-primary-red or text-cta-red
border-radius: rounded or rounded-full
padding:       px-2 py-0.5
font-size:     text-[10px]
font-weight:   font-bold
font-family:   font-mono
```

### Section Headers (with divider)

```
label tag:      text-xs font-mono font-bold uppercase tracking-widest text-[#CD3134]
                bg-[#CD3134]/5 px-3.5 py-1.5 rounded-full border border-[#CD3134]/10

heading:        text-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight

divider:        w-16 h-1 bg-gradient-to-r from-deep-red via-primary-red to-cta-red mx-auto rounded-full
```

---

## Editorial Hero

```
section height:     h-dvh min-h-[600px] max-h-[1080px]
background:         bg-black + bg-big.png (md+), bg-mobile.png (<md)
overlays:           hero-ambient-glow + hero-vertical-lines + cinematic vignette (multi-layer box-shadow)
headline:           .text-display font-black text-white (Playfair Display 900)
                    desktop: text-[clamp(4rem,12vw,10rem)] tracking-[-0.03em] leading-[0.85]
                    mobile:  text-[clamp(2.5rem,15vw,5rem)] tracking-[-0.02em] leading-[0.9]
                    text-shadow: 0 4px 40px rgba(0,0,0,0.5)
```

## Header (Editorial)

```
position:           fixed top-5 left-0 w-full z-50 px-6 sm:px-10
container:          max-w-7xl mx-auto flex items-center justify-between h-14
logo:               .text-display text-lg font-bold tracking-tight text-white
nav pill:           rounded-full bg-black/20 backdrop-blur-xl border-white/8 px-2 py-1
nav links:          rounded-full text-[11px] uppercase tracking-[0.12em] font-medium
                    active: text-white bg-white/10
                    inactive: text-white/50 hover:text-white hover:bg-white/5
```

## Glass Editorial Cards (bottom of hero)

```
background:    rgba(255,255,255,0.04)
backdrop:      blur(20px)
border:        1px solid rgba(255,255,255,0.08)
border-radius: rounded-xl
padding:       px-5 py-3
```

## Buttons (Primary White — Editorial CTA)

```
background:    bg-white hover:bg-white/90
text:          text-black
border-radius: rounded-full
font-weight:   font-semibold
padding:       px-6 py-3 (desktop), px-5 py-2.5 (mobile)
icon:          ArrowUpRight w-3.5 h-3.5 with hover translate
```

## Service Badges

```
background:    bg-white/5 backdrop-blur-sm
border:        border border-white/10
border-radius: rounded-full
padding:       px-4 py-2
text:          text-[10px] uppercase tracking-[0.15em] text-white/70 font-medium
dot:           w-1.5 h-1.5 rounded-full bg-white/30
```

---

## Invariants

- Never use hex values directly in components — use Tailwind v4 `@theme` token classes
- Font is always Inter (body), Playfair Display (display/headings), or JetBrains Mono (mono) — loaded via Google Fonts CDN
- Never use raw Tailwind color classes like `bg-red-500` or `text-gray-600` — use project tokens or white opacity scale
- All borders default to `border-white/10` for editorial look
- The primary brand color is `primary-red` (#A62125)
- `text-display` class must be used for all headings that need Playfair Display font
- No emojis in UI — use Lucide React icons exclusively
- Hero section uses `h-dvh` for full viewport coverage with min 600px / max 1080px
