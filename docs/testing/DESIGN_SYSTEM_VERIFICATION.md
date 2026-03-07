# Design System Verification Document

## Overview
This document provides a comprehensive checklist for verifying design system consistency across all 12 concept screens.

## Design System Reference

### Color Palette
```css
--color-bg: #F5F0E8;           /* Warm cream background */
--color-text: #1A1A1A;         /* Near-black text */
--color-accent: #FFE44D;       /* Yellow highlight */
--color-cta: #2D6A4F;          /* Forest green CTA */
--color-cta-text: #FFFFFF;     /* White on CTA */
--color-border: #1A1A1A;       /* Dark borders */
--color-muted: #5C5C5C;        /* Muted text */
--color-tag-bg: #E8E3DA;       /* Tag background */
--color-divider: #E0DBD1;      /* Warm gray divider */
```

### Typography
```css
/* Font Families */
--font-serif: Georgia, 'Times New Roman', serif;
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Font Sizes */
--text-xs: 13px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 24px;
--text-2xl: 32px;
--text-3xl: 48px;
--text-hero: 68px;

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### Spacing (8px Grid)
```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 40px;
--space-8: 48px;
--space-9: 64px;
--space-10: 80px;
```

### Border Radius
```css
--radius-sm: 4px;      /* Tags */
--radius-md: 8px;
--radius-lg: 12px;     /* Cards (min) */
--radius-xl: 16px;
--radius-2xl: 20px;    /* Cards (max) */
--radius-pill: 9999px; /* Buttons */
--radius-circle: 50%;
```

### Shadows
```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.10);
--shadow-float: 0 2px 8px rgba(0, 0, 0, 0.15);
```

## Global Verification Checklist

### Colors
- [ ] Background is #F5F0E8 on all pages
- [ ] Primary text is #1A1A1A
- [ ] Accent yellow (#FFE44D) used for highlights
- [ ] CTA buttons use #2D6A4F
- [ ] No unauthorized colors used
- [ ] Color contrast meets WCAG AA standards

### Typography
- [ ] Headings use serif font
- [ ] Body text uses sans-serif font
- [ ] Font sizes follow scale
- [ ] Line heights appropriate
- [ ] Font weights consistent
- [ ] Text hierarchy clear

### Spacing
- [ ] All spacing follows 8px grid
- [ ] Consistent padding in cards
- [ ] Consistent margins between sections
- [ ] Gap spacing in grids consistent
- [ ] Button padding consistent

### Components
- [ ] Buttons are pill-shaped (rounded-full)
- [ ] Buttons have arrow icons (↗)
- [ ] Cards have 12-20px border radius
- [ ] Tags have 4px border radius
- [ ] Shadows consistent across cards

## Screen-by-Screen Verification

### 1. My Account Dashboard (`/account`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Text: #1A1A1A
- [ ] Status badges use correct colors
- [ ] Action buttons: #2D6A4F

#### Typography
- [ ] Page title uses serif
- [ ] Section headings use serif
- [ ] Body text uses sans-serif
- [ ] Font sizes follow scale

#### Spacing
- [ ] Card padding: 24-32px
- [ ] Gap between cards: 16-24px
- [ ] Section margins: 32-48px
- [ ] Button padding: 12px 24px

#### Components
- [ ] Booking cards: 12-20px radius
- [ ] Status badges: 4px radius
- [ ] Action buttons: pill-shaped
- [ ] Buttons have arrow icons

---

### 2. Booking Details/Voucher (`/bookings/[bookingId]`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Status banner uses correct color
- [ ] Text: #1A1A1A
- [ ] CTA buttons: #2D6A4F

#### Typography
- [ ] Booking reference prominent
- [ ] Section headings serif
- [ ] Details sans-serif
- [ ] Hierarchy clear

#### Spacing
- [ ] Card padding consistent
- [ ] Section spacing: 24-32px
- [ ] Button spacing appropriate
- [ ] QR code spacing correct

#### Components
- [ ] Cards: 12-20px radius
- [ ] Buttons: pill-shaped
- [ ] Status banner styled correctly
- [ ] Shadows consistent

---

### 3. Cancellation Flow (`/bookings/[bookingId]/cancel`)

#### Colors
- [ ] Warning colors (yellow/orange) used
- [ ] Background: #F5F0E8
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Warning text prominent
- [ ] Refund amounts clear
- [ ] Policy text readable
- [ ] Hierarchy maintained

#### Spacing
- [ ] Form spacing consistent
- [ ] Card padding: 24-32px
- [ ] Button spacing appropriate
- [ ] Checkbox spacing correct

#### Components
- [ ] Warning card styled correctly
- [ ] Buttons: pill-shaped
- [ ] Dropdown styled consistently
- [ ] Checkbox styled correctly

---

### 4. Room Comparison Tool (`/compare`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Green checkmarks for features
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Room names serif
- [ ] Feature labels sans-serif
- [ ] Prices prominent
- [ ] Hierarchy clear

#### Spacing
- [ ] Table cell padding consistent
- [ ] Column spacing appropriate
- [ ] Header spacing correct
- [ ] Button spacing consistent

#### Components
- [ ] Room cards: 12-20px radius
- [ ] Buttons: pill-shaped
- [ ] Table borders consistent
- [ ] Checkmarks styled correctly

---

### 5. Promo Code/Deals Page (`/deals`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Yellow highlight on discounts
- [ ] Text: #1A1A1A
- [ ] Copy buttons: #2D6A4F

#### Typography
- [ ] Deal titles serif
- [ ] Descriptions sans-serif
- [ ] Discount amounts prominent
- [ ] Hierarchy clear

#### Spacing
- [ ] Card padding: 24-32px
- [ ] Grid gap: 16-24px
- [ ] Section spacing: 32-48px
- [ ] Button padding consistent

#### Components
- [ ] Promo cards: 12-20px radius
- [ ] Buttons: pill-shaped
- [ ] Tags: 4px radius
- [ ] Shadows consistent

---

### 6. Search Results Page (`/search`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Filter sidebar background correct
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Search criteria serif
- [ ] Filter labels sans-serif
- [ ] Room names serif
- [ ] Prices prominent

#### Spacing
- [ ] Sidebar padding: 24-32px
- [ ] Grid gap: 16-24px
- [ ] Filter spacing consistent
- [ ] Button spacing appropriate

#### Components
- [ ] Room cards: 12-20px radius
- [ ] Filter chips: 4px radius
- [ ] Buttons: pill-shaped
- [ ] Dropdown styled correctly

---

### 7. Calendar View (`/calendar`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Green for available dates
- [ ] Red for sold out
- [ ] Yellow for special offers

#### Typography
- [ ] Month name serif
- [ ] Date numbers sans-serif
- [ ] Prices readable
- [ ] Hierarchy clear

#### Spacing
- [ ] Calendar cell padding consistent
- [ ] Grid gap appropriate
- [ ] Chart spacing correct
- [ ] Button spacing consistent

#### Components
- [ ] Date cells styled correctly
- [ ] Buttons: pill-shaped
- [ ] Chart styled consistently
- [ ] Tooltips styled correctly

---

### 8. FAQ/Help Center (`/help`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Category pills use correct colors
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Page title serif
- [ ] Questions serif
- [ ] Answers sans-serif
- [ ] Hierarchy clear

#### Spacing
- [ ] Accordion padding: 16-24px
- [ ] Tab spacing consistent
- [ ] Section spacing: 32-48px
- [ ] Button spacing appropriate

#### Components
- [ ] Accordion items styled correctly
- [ ] Category pills: 4px radius
- [ ] Buttons: pill-shaped
- [ ] Search bar styled correctly

---

### 9. Reviews & Ratings Page (`/reviews`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Star ratings yellow
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Overall rating prominent
- [ ] Review text sans-serif
- [ ] Guest names serif
- [ ] Hierarchy clear

#### Spacing
- [ ] Review card padding: 24-32px
- [ ] Gap between reviews: 16-24px
- [ ] Rating bar spacing consistent
- [ ] Button spacing appropriate

#### Components
- [ ] Review cards: 12-20px radius
- [ ] Rating bars styled correctly
- [ ] Buttons: pill-shaped
- [ ] Badges: 4px radius

---

### 10. Gift Voucher Purchase (`/gift-voucher`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Voucher preview uses correct colors
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Page title serif
- [ ] Form labels sans-serif
- [ ] Voucher text serif
- [ ] Hierarchy clear

#### Spacing
- [ ] Form field spacing: 16-24px
- [ ] Preview padding: 24-32px
- [ ] Section spacing: 32-48px
- [ ] Button spacing consistent

#### Components
- [ ] Amount buttons: pill-shaped
- [ ] Voucher preview: 12-20px radius
- [ ] Form inputs styled correctly
- [ ] Buttons have arrow icons

---

### 11. Group Booking Request (`/group-booking`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Progress indicator uses correct colors
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Step titles serif
- [ ] Form labels sans-serif
- [ ] Summary text sans-serif
- [ ] Hierarchy clear

#### Spacing
- [ ] Form field spacing: 16-24px
- [ ] Summary padding: 24-32px
- [ ] Step spacing: 32-48px
- [ ] Button spacing consistent

#### Components
- [ ] Progress indicator styled correctly
- [ ] Form inputs styled consistently
- [ ] Summary card: 12-20px radius
- [ ] Buttons: pill-shaped

---

### 12. Booking Confirmation (`/confirmation/[bookingId]`)

#### Colors
- [ ] Background: #F5F0E8
- [ ] Success checkmark green
- [ ] Text: #1A1A1A
- [ ] Buttons: #2D6A4F

#### Typography
- [ ] Confirmation message serif
- [ ] Details sans-serif
- [ ] Booking reference prominent
- [ ] Hierarchy clear

#### Spacing
- [ ] Card padding: 24-32px
- [ ] Section spacing: 24-32px
- [ ] Button spacing appropriate
- [ ] Checkmark spacing correct

#### Components
- [ ] Confirmation card: 12-20px radius
- [ ] Buttons: pill-shaped
- [ ] Success icon styled correctly
- [ ] Shadows consistent

---

## Component Library Verification

### Buttons
- [ ] All buttons pill-shaped (rounded-full)
- [ ] All CTA buttons have arrow icons (↗)
- [ ] Primary buttons: #2D6A4F background
- [ ] Secondary buttons: outlined
- [ ] Hover states consistent
- [ ] Padding: 12px 24px (or equivalent)

### Cards
- [ ] Border radius: 12-20px
- [ ] Shadow: 0 2px 8px rgba(0, 0, 0, 0.06)
- [ ] Padding: 24-32px
- [ ] Background: white or #F5F0E8
- [ ] Hover effects consistent

### Badges/Tags
- [ ] Border radius: 4px
- [ ] Padding: 4px 8px
- [ ] Font size: 13-14px
- [ ] Background colors consistent
- [ ] Text colors readable

### Form Inputs
- [ ] Border: 1px solid #1A1A1A
- [ ] Border radius: 8px
- [ ] Padding: 12px 16px
- [ ] Font size: 16px
- [ ] Focus states consistent

### Dropdowns
- [ ] Styled consistently
- [ ] Chevron icon present
- [ ] Border radius: 8px
- [ ] Padding consistent
- [ ] Hover states work

---

## Accessibility Verification

### Color Contrast
- [ ] Text on background: ≥ 4.5:1
- [ ] Large text: ≥ 3:1
- [ ] UI components: ≥ 3:1
- [ ] CTA buttons: ≥ 4.5:1

### Focus Indicators
- [ ] All interactive elements have focus states
- [ ] Focus outline visible
- [ ] Focus order logical
- [ ] Skip links present

### Touch Targets
- [ ] Minimum 40px on mobile
- [ ] Adequate spacing between targets
- [ ] Buttons large enough
- [ ] Links easily tappable

---

## Testing Tools

### Manual Inspection
1. Visual comparison with design system
2. Browser DevTools color picker
3. Measure spacing with DevTools
4. Check computed styles

### Automated Tools
```bash
# Run design system verification script
node scripts/verify-design-system.js
```

### Browser Extensions
- **ColorZilla**: Check colors
- **WhatFont**: Verify fonts
- **Pesticide**: Visualize spacing
- **axe DevTools**: Check accessibility

---

## Common Issues

### Color Issues
- Hardcoded colors not in design system
- Inconsistent color usage
- Poor contrast ratios
- Wrong accent colors

### Typography Issues
- Wrong font families
- Inconsistent font sizes
- Poor hierarchy
- Line heights too tight

### Spacing Issues
- Not following 8px grid
- Inconsistent padding
- Irregular margins
- Misaligned elements

### Component Issues
- Wrong border radius
- Inconsistent shadows
- Missing arrow icons
- Non-pill buttons

---

## Success Criteria

Design system passes when:
- ✅ All colors match design system
- ✅ Typography consistent across screens
- ✅ Spacing follows 8px grid
- ✅ Components styled consistently
- ✅ Buttons are pill-shaped with arrows
- ✅ Cards have correct border radius
- ✅ Shadows consistent
- ✅ Accessibility standards met

---

## Reporting Issues

When reporting design system violations:
- Screen name and URL
- Element/component affected
- Expected vs actual styling
- Screenshot with annotations
- CSS properties involved
- Severity (critical, major, minor)
