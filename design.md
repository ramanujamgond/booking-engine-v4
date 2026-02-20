# Design System Guide — Cloudbeds-Inspired Style

> Extracted from visual analysis of the Cloudbeds homepage hero section.
> This document captures every observable design decision: color, typography, spacing, borders, radii, buttons, layout, iconography, and micro-interactions.

---

## 1. Color Palette

### Primary Colors

| Token                | Hex         | Usage                                                    |
|----------------------|-------------|----------------------------------------------------------|
| `--color-bg`         | `#F5F0E8`   | Page background — warm off-white / cream / parchment     |
| `--color-text`       | `#1A1A1A`   | Primary body and heading text — near-black               |
| `--color-accent`     | `#FFE44D`   | Yellow highlight marker behind key words in headlines     |
| `--color-cta`        | `#2D6A4F`   | Primary CTA button background — deep forest green        |
| `--color-cta-text`   | `#FFFFFF`   | Text on primary CTA                                      |
| `--color-white`      | `#FFFFFF`   | Card surfaces, secondary button backgrounds              |
| `--color-border`     | `#1A1A1A`   | Button outlines, dividers — matches text color           |
| `--color-nav-text`   | `#1A1A1A`   | Navigation link text                                     |
| `--color-muted`      | `#5C5C5C`   | Subheading / body text — slightly lighter than primary   |
| `--color-demo-bg`    | `#A8D8EA`   | Light sky-blue background for product demo/video section  |
| `--color-icon-dark`  | `#1A1A1A`   | Dark icon fills (sound icon, menu icon)                  |

### Accent & Semantic Colors

| Token                     | Hex         | Usage                                          |
|---------------------------|-------------|-------------------------------------------------|
| `--color-highlight`       | `#FFE44D`   | Text highlight marker (yellow)                  |
| `--color-tag-bg`          | `#E8E3DA`   | Subtle tag/badge background ("Hospitality...")   |
| `--color-tag-dot`         | `#2D6A4F`   | Small green square dot before tag text           |
| `--color-accessibility`   | `#2D6A4F`   | Accessibility floating button (green circle)     |

### Color Philosophy

- The palette is warm, earthy, and approachable — no cold grays or stark whites.
- The cream background (`#F5F0E8`) gives the entire page a premium, hospitality-grade feel.
- Yellow is used sparingly and only for emphasis (highlight marker effect on key words).
- Green is reserved exclusively for primary actions (CTAs, active indicators).
- High contrast is maintained between text and background for readability.

---

## 2. Typography

### Font Families

| Role       | Font                          | Fallback Stack                        |
|------------|-------------------------------|---------------------------------------|
| Headings   | Serif (likely a custom serif similar to "Tiempos Headline" or "Freight Display") | `Georgia, 'Times New Roman', serif` |
| Body       | Sans-serif (likely "Inter", "DM Sans", or a similar geometric sans) | `system-ui, -apple-system, sans-serif` |
| Navigation | Same sans-serif as body       | Same fallback                         |
| Buttons    | Same sans-serif as body       | Same fallback                         |

### Type Scale

| Element                  | Size (approx) | Weight   | Line Height | Letter Spacing | Style Notes                              |
|--------------------------|---------------|----------|-------------|----------------|------------------------------------------|
| Hero Headline            | 64–72px       | 400      | 1.05–1.1    | -0.02em        | Serif, elegant, light weight. NOT bold.  |
| Tag / Eyebrow Label      | 13–14px       | 500      | 1.4         | 0.02em         | Sans-serif, uppercase-ish feel, small    |
| Body Paragraph           | 16–18px       | 400      | 1.6         | 0              | Sans-serif, comfortable reading size     |
| Nav Links                | 14–15px       | 500      | 1.4         | 0              | Sans-serif, medium weight                |
| Button Text (Primary)    | 14–15px       | 600      | 1.0         | 0.01em         | Sans-serif, semi-bold                    |
| Button Text (Secondary)  | 14–15px       | 500      | 1.0         | 0.01em         | Sans-serif, medium weight                |

### Typography Rules

- Headlines use a serif typeface at a light/regular weight — this creates an editorial, magazine-like quality.
- Body and UI text use a clean geometric sans-serif.
- The headline is NOT bold — the large size alone creates hierarchy. This is a deliberate design choice.
- The yellow highlight on headline words acts as a typographic device, not a background block — it sits tightly behind the text baseline like a marker pen stroke (roughly 40–50% of the line height, aligned to the bottom of the text).
- Em dashes (`—`) are used in body copy, indicating a sophisticated editorial tone.

---

## 3. Spacing System

### Base Unit

`8px` grid system (all spacing values are multiples of 8).

### Observed Spacing

| Context                              | Value (approx) | Token Suggestion       |
|--------------------------------------|-----------------|------------------------|
| Nav horizontal padding (page edges)  | 32–40px         | `--space-6` / `--space-5` |
| Nav item gap                         | 24–32px         | `--space-4`            |
| Hero top padding (below nav)         | 48–64px         | `--space-8`            |
| Tag to headline                      | 16–20px         | `--space-2` / `--space-3` |
| Headline to button row               | 32–40px         | `--space-5`            |
| Button row to body paragraph         | 0 (paragraph is right-aligned, separate column) | — |
| Button gap (between two buttons)     | 12–16px         | `--space-2`            |
| Hero section to demo section         | 48–64px         | `--space-8`            |
| Page max-width (content area)        | ~1200px         | `--max-width`          |
| Section vertical padding             | 64–80px         | `--space-10`           |

### Spacing Tokens (Suggested)

```
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  24px
--space-6:  32px
--space-7:  40px
--space-8:  48px
--space-9:  64px
--space-10: 80px
--space-11: 96px
--space-12: 128px
```

---

## 4. Buttons

### Primary CTA Button ("Book a Demo")

| Property          | Value                                |
|-------------------|--------------------------------------|
| Background        | `#2D6A4F` (forest green)             |
| Text Color        | `#FFFFFF`                            |
| Font Size         | 14–15px                              |
| Font Weight       | 600                                  |
| Padding           | `10px 20px` (approx)                |
| Border Radius     | `24px` (fully rounded / pill shape)  |
| Border            | None                                 |
| Icon              | Arrow pointing top-right (↗) after text |
| Icon Size         | ~12px                                |
| Hover (inferred)  | Slight darken or scale               |
| Cursor            | `pointer`                            |

### Secondary / Outline Button ("Explore Platform")

| Property          | Value                                |
|-------------------|--------------------------------------|
| Background        | `transparent` or `#FFFFFF`           |
| Text Color        | `#1A1A1A`                            |
| Font Size         | 14–15px                              |
| Font Weight       | 500                                  |
| Padding           | `10px 20px` (approx)                |
| Border Radius     | `24px` (pill shape — matches primary)|
| Border            | `1.5px solid #1A1A1A`               |
| Icon              | Arrow pointing top-right (↗) after text |
| Icon Size         | ~12px                                |
| Hover (inferred)  | Background fill or border thicken    |
| Cursor            | `pointer`                            |

### Nav CTA Button ("Book a Demo")

| Property          | Value                                |
|-------------------|--------------------------------------|
| Background        | `#1A1A1A` (near-black)               |
| Text Color        | `#FFFFFF`                            |
| Font Size         | 13–14px                              |
| Font Weight       | 600                                  |
| Padding           | `8px 16px`                           |
| Border Radius     | `20px` (pill)                        |
| Border            | None                                 |
| Icon              | Arrow pointing top-right (↗)         |

### Button Design Rules

- ALL buttons are pill-shaped (large border-radius, never square or slightly rounded).
- Buttons always include a trailing arrow icon (↗) — this is a consistent pattern.
- Primary actions use filled backgrounds; secondary actions use outlines.
- Button text is always sentence case ("Book a Demo", not "BOOK A DEMO").
- Buttons are compact — not oversized. They feel clickable but not aggressive.

---

## 5. Border Radius

| Element                        | Radius          |
|--------------------------------|-----------------|
| Buttons (all types)            | `24px` (pill)   |
| Nav CTA button                 | `20px` (pill)   |
| Tag / eyebrow badge            | `4px`           |
| Product demo container         | `16–20px`       |
| Cards (inferred)               | `12–16px`       |
| Accessibility floating button  | `50%` (circle)  |
| Sound/audio icon button        | `50%` (circle)  |
| Input fields (inferred)        | `8–12px`        |

### Radius Philosophy

- Organic and rounded — nothing is sharp or angular.
- Interactive elements (buttons) are fully rounded (pill).
- Container elements use moderate rounding (12–20px).
- Small UI elements (tags, badges) use subtle rounding (4px).
- Circular elements are reserved for icon-only buttons.

---

## 6. Borders & Dividers

| Element                  | Border Style                    |
|--------------------------|---------------------------------|
| Secondary button         | `1.5px solid #1A1A1A`          |
| Nav bottom border        | None visible (clean separation) |
| Tag/badge                | None (background color only)    |
| Product demo container   | None (background color only)    |
| Dividers (inferred)      | `1px solid #E0DBD1` (warm gray) |

### Border Rules

- Borders are used sparingly — only on outline-style buttons.
- Separation between sections is achieved through background color changes and generous spacing, NOT borders.
- When borders are used, they match the text color (`#1A1A1A`) for maximum contrast.

---

## 7. Layout & Grid

### Page Structure

```
┌─────────────────────────────────────────────────┐
│  NAVBAR (full-width, sticky)                     │
├─────────────────────────────────────────────────┤
│  HERO SECTION                                    │
│  ┌──────────────────┬──────────────────────┐    │
│  │  Left Column     │  Right Column         │    │
│  │  - Eyebrow tag   │  - Body paragraph     │    │
│  │  - Headline       │    (right-aligned)    │    │
│  │  - Button row     │                       │    │
│  └──────────────────┴──────────────────────┘    │
├─────────────────────────────────────────────────┤
│  DEMO / VIDEO SECTION (full-width blue bg)       │
│  ┌─────────────────────────────────────────┐    │
│  │  Product screenshot / video embed        │    │
│  └─────────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

### Grid Details

| Property              | Value                                    |
|-----------------------|------------------------------------------|
| Max content width     | ~1200px                                  |
| Columns               | 2-column asymmetric in hero (~60/40)     |
| Gutter                | 32–48px                                  |
| Page horizontal pad   | 32–40px on each side                     |
| Alignment             | Left-aligned headline, right-aligned body|

### Layout Rules

- The hero uses an asymmetric 2-column layout — headline dominates the left, body text sits right.
- Content is NOT centered — it's left-aligned, creating a strong reading anchor.
- The body paragraph is intentionally offset to the right and vertically lower, creating visual breathing room.
- Full-width background color sections (blue demo area) break up the vertical rhythm.

---

## 8. Navigation Bar

### Structure

```
[Logo] [Platform ▾] [Pricing] [Signals AI ▾] [Solutions ▾] [Hotelier Stories] [Resources ▾] [Company ▾]    [Support] [Book a Demo ↗] [Login →] [EN 🌐]
```

### Nav Properties

| Property              | Value                                    |
|-----------------------|------------------------------------------|
| Height                | ~64px                                    |
| Background            | `#F5F0E8` (same as page — seamless)      |
| Position              | Sticky top                               |
| Padding horizontal    | 32–40px                                  |
| Logo                  | Custom wordmark with cloud icon, dark    |
| Link style            | No underline, medium weight              |
| Dropdown indicator    | Small chevron (▾) after text             |
| Active/hover          | Likely underline or color shift           |
| CTA button            | Dark pill button, right side             |
| Login link            | Text link with arrow (→)                 |
| Language selector      | "EN" text + globe icon                   |

### Nav Design Rules

- The nav blends into the page background — no visible bottom border or shadow.
- Navigation items are evenly spaced with consistent gaps.
- Only one CTA button in the nav (dark, high contrast against the warm background).
- Dropdowns are indicated by subtle chevrons, not heavy arrows.

---

## 9. Iconography

| Icon                    | Style                                    | Size    |
|-------------------------|------------------------------------------|---------|
| Arrow top-right (↗)     | Thin stroke, 45° angle                   | 10–12px |
| Arrow right (→)         | Thin stroke, used for "Login"            | 12px    |
| Chevron down (▾)        | Small, used for nav dropdowns            | 8–10px  |
| Sound/speaker icon      | Filled, inside dark circle               | 20px    |
| Accessibility icon      | Person figure, inside green circle       | 20px    |
| Globe icon              | Outline stroke, language selector        | 16px    |
| Support/gear icon       | Outline stroke, before "Support"         | 16px    |
| Green square dot        | Filled square, before eyebrow tag        | 6–8px   |

### Icon Rules

- Icons are minimal and thin-stroked — never heavy or filled (except inside circle buttons).
- Arrow icons (↗) are a signature element — they appear on every button.
- Icon-only buttons (sound, accessibility) are always circular with a solid background.
- Icons are functional, not decorative — every icon serves a clear purpose.

---

## 10. Shadows & Elevation

| Element                    | Shadow                                   |
|----------------------------|------------------------------------------|
| Navigation                 | None                                     |
| Buttons                    | None                                     |
| Product demo container     | Subtle `0 4px 24px rgba(0,0,0,0.08)`    |
| Cards (inferred)           | `0 2px 12px rgba(0,0,0,0.06)`           |
| Floating buttons (a11y)    | `0 2px 8px rgba(0,0,0,0.15)`            |

### Shadow Philosophy

- The design is almost entirely flat — shadows are used very sparingly.
- Only floating/overlapping elements get shadows (product screenshot, accessibility button).
- Shadows are soft and warm-toned, never harsh or dark.

---

## 11. The Yellow Highlight Effect

This is a signature design element and deserves its own section.

### Implementation

```css
.highlight {
  background: linear-gradient(
    to top,
    #FFE44D 40%,    /* yellow covers bottom 40% of line */
    transparent 40%  /* top 60% is transparent */
  );
  display: inline;
  padding: 0 4px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
```

### Rules

- The highlight sits behind the text like a marker/highlighter pen stroke.
- It does NOT cover the full line height — only the bottom ~40–50%.
- It's applied to specific key words only ("most ambitious") — never full sentences.
- The yellow is bright but not neon — it's warm and pairs with the cream background.
- The highlight has no border-radius — it's a clean rectangular block.

---

## 12. Eyebrow Tag / Badge

The small label above the headline ("Hospitality Technology Solutions").

| Property          | Value                                |
|-------------------|--------------------------------------|
| Background        | `#E8E3DA` (slightly darker than page)|
| Text Color        | `#1A1A1A`                            |
| Font Size         | 13px                                 |
| Font Weight       | 500                                  |
| Padding           | `6px 12px`                           |
| Border Radius     | `4px`                                |
| Prefix            | Small green filled square (`■`)      |
| Display           | `inline-flex` with `align-items: center` |
| Gap (dot to text) | `8px`                                |

---

## 13. Product Demo / Video Section

| Property              | Value                                    |
|-----------------------|------------------------------------------|
| Background            | `#A8D8EA` (light sky blue)               |
| Border Radius         | `16–20px` (top corners)                  |
| Padding               | `32–48px`                                |
| Width                 | Full content width (~1200px)             |
| Inner content         | Product UI screenshot or embedded video  |
| Sound button          | Dark circle, top-right, with speaker icon|
| Shadow                | Subtle outer shadow                      |

---

## 14. Accessibility Features

| Feature                        | Implementation                          |
|--------------------------------|-----------------------------------------|
| Floating a11y button           | Fixed bottom-left, green circle         |
| Color contrast                 | High contrast text on cream background  |
| Font sizes                     | Minimum 13px, body 16–18px              |
| Interactive targets            | Minimum 40px touch target               |
| Focus states (inferred)        | Likely outline or ring on focus          |
| Alt text (inferred)            | Present on images and icons             |
| Semantic HTML (inferred)       | Proper heading hierarchy                |

---

## 15. Motion & Interaction (Inferred)

| Element              | Interaction                              |
|----------------------|------------------------------------------|
| Buttons              | Hover: slight darken or subtle scale (1.02) |
| Nav links            | Hover: underline or opacity change       |
| Nav dropdowns        | Click/hover to open, smooth slide-down   |
| Page scroll          | Demo section likely has scroll-triggered entrance |
| Highlight effect     | Possibly animated on page load (left-to-right reveal) |
| Transitions          | `150–250ms ease` for all hover states    |

---

## 16. Design Tokens Summary (CSS Custom Properties)

```css
:root {
  /* Colors */
  --color-bg:            #F5F0E8;
  --color-text:          #1A1A1A;
  --color-muted:         #5C5C5C;
  --color-accent:        #FFE44D;
  --color-cta:           #2D6A4F;
  --color-cta-text:      #FFFFFF;
  --color-border:        #1A1A1A;
  --color-tag-bg:        #E8E3DA;
  --color-demo-bg:       #A8D8EA;
  --color-divider:       #E0DBD1;

  /* Typography */
  --font-heading:        'Your Serif Font', Georgia, serif;
  --font-body:           'Your Sans Font', system-ui, sans-serif;

  /* Font Sizes */
  --text-xs:             13px;
  --text-sm:             14px;
  --text-base:           16px;
  --text-lg:             18px;
  --text-xl:             24px;
  --text-2xl:            32px;
  --text-3xl:            48px;
  --text-hero:           68px;

  /* Font Weights */
  --weight-regular:      400;
  --weight-medium:       500;
  --weight-semibold:     600;

  /* Spacing */
  --space-1:             4px;
  --space-2:             8px;
  --space-3:             12px;
  --space-4:             16px;
  --space-5:             24px;
  --space-6:             32px;
  --space-7:             40px;
  --space-8:             48px;
  --space-9:             64px;
  --space-10:            80px;

  /* Border Radius */
  --radius-sm:           4px;
  --radius-md:           8px;
  --radius-lg:           12px;
  --radius-xl:           16px;
  --radius-2xl:          20px;
  --radius-pill:         9999px;
  --radius-circle:       50%;

  /* Shadows */
  --shadow-sm:           0 2px 8px rgba(0, 0, 0, 0.06);
  --shadow-md:           0 4px 16px rgba(0, 0, 0, 0.08);
  --shadow-lg:           0 8px 32px rgba(0, 0, 0, 0.10);
  --shadow-float:        0 2px 8px rgba(0, 0, 0, 0.15);

  /* Transitions */
  --transition-fast:     150ms ease;
  --transition-base:     200ms ease;
  --transition-slow:     300ms ease;

  /* Layout */
  --max-width:           1200px;
  --nav-height:          64px;
}
```

---

## 17. Overall Design Personality

| Trait              | Expression                                                |
|--------------------|-----------------------------------------------------------|
| Warm               | Cream backgrounds, earthy tones, no cold grays            |
| Editorial          | Serif headlines, marker highlights, magazine-like layout   |
| Premium            | Generous whitespace, restrained color use, subtle shadows  |
| Approachable       | Pill buttons, rounded corners, friendly sans-serif body    |
| Confident          | Large headline, minimal decoration, strong hierarchy       |
| Clean              | Flat design, no gradients, no heavy borders                |
| Hospitality-coded  | The palette evokes hotel lobbies — warm, inviting, refined |

---

*This guide was generated from visual analysis of the Cloudbeds homepage hero section. Font names are approximations — inspect the live site or brand guidelines for exact typeface specifications.*
