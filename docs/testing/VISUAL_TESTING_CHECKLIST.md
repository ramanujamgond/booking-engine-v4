# Visual Testing Checklist - Booking Engine Concept Screens

## Overview
This document provides a comprehensive visual testing checklist for all 12 concept screens across mobile, tablet, and desktop breakpoints.

## Testing Breakpoints
- **Mobile**: 375px (iPhone SE), 390px (iPhone 12/13/14)
- **Tablet**: 768px (iPad), 820px (iPad Air)
- **Desktop**: 1024px (iPad Pro landscape), 1440px (Standard desktop), 1920px (Full HD)

## Design System Consistency Checks

### Global Design System Elements
- [ ] Background color: `#F5F0E8` (warm cream)
- [ ] Text color: `#1A1A1A` (near-black)
- [ ] Accent color: `#FFE44D` (yellow highlight)
- [ ] CTA color: `#2D6A4F` (forest green)
- [ ] Serif fonts for headings
- [ ] Sans-serif fonts for body text
- [ ] 8px spacing grid system
- [ ] Border radius: 4px (tags), 12-20px (cards), 24px (buttons)
- [ ] Pill-shaped buttons with trailing arrow icons (↗)
- [ ] Card shadows: subtle and consistent
- [ ] High contrast ratios for accessibility

## Screen-by-Screen Testing

### 1. My Account Dashboard (`/account`)

#### Mobile (375px - 767px)
- [ ] Sidebar navigation converts to horizontal tabs
- [ ] Booking cards stack vertically
- [ ] Profile editor form fields are full-width
- [ ] Touch targets minimum 40px
- [ ] Welcome header text scales appropriately
- [ ] Action buttons stack vertically
- [ ] Status badges remain readable

#### Tablet (768px - 1023px)
- [ ] Two-column layout displays correctly
- [ ] Sidebar navigation visible
- [ ] Booking cards display in single column
- [ ] Profile editor maintains proper spacing
- [ ] Preferences panel displays correctly

#### Desktop (1024px+)
- [ ] Two-column layout with proper proportions
- [ ] Sidebar navigation fixed/sticky
- [ ] Booking cards display with proper spacing
- [ ] Profile editor and preferences side-by-side
- [ ] Hover states on all interactive elements
- [ ] Maximum content width maintained

#### Design System Compliance
- [ ] Card border radius: 12-20px
- [ ] Button border radius: 24px (pill-shaped)
- [ ] Status badges use correct colors
- [ ] Typography hierarchy correct
- [ ] Spacing follows 8px grid
- [ ] Yellow highlight on important elements

#### Animations
- [ ] Fade in on page load (200ms)
- [ ] Smooth tab transitions
- [ ] Card hover effects (scale 1.02, 150ms)
- [ ] Button hover states
- [ ] 60fps performance maintained

---

### 2. Booking Details/Voucher (`/bookings/[bookingId]`)

#### Mobile (375px - 767px)
- [ ] Single column layout maintained
- [ ] Hotel image scales properly
- [ ] QR code displays at appropriate size
- [ ] Booking reference prominent
- [ ] Payment summary readable
- [ ] Action buttons stack vertically
- [ ] Print-friendly layout

#### Tablet (768px - 1023px)
- [ ] Single column with increased padding
- [ ] Hotel info card displays correctly
- [ ] QR code positioned appropriately
- [ ] Booking details card readable
- [ ] Payment summary clear

#### Desktop (1024px+)
- [ ] Centered single-column layout
- [ ] Maximum width constraint applied
- [ ] Hotel image high quality
- [ ] QR code positioned correctly
- [ ] All sections properly spaced
- [ ] Print layout optimized

#### Design System Compliance
- [ ] Status banner uses correct colors
- [ ] Card shadows consistent
- [ ] Typography hierarchy maintained
- [ ] Border radius correct on all cards
- [ ] Spacing follows 8px grid

#### Animations
- [ ] Fade in on load (200ms)
- [ ] QR code pulse animation
- [ ] Button hover states (150ms)
- [ ] Smooth transitions

---

### 3. Cancellation Flow (`/bookings/[bookingId]/cancel`)

#### Mobile (375px - 767px)
- [ ] Warning banner prominent
- [ ] Refund calculator displays clearly
- [ ] Dropdown full-width
- [ ] Checkbox touch-friendly
- [ ] Buttons stack vertically
- [ ] Warning colors visible

#### Tablet (768px - 1023px)
- [ ] Centered layout maintained
- [ ] Policy card readable
- [ ] Refund breakdown clear
- [ ] Form elements properly sized

#### Desktop (1024px+)
- [ ] Centered single-column form
- [ ] Maximum width constraint
- [ ] Warning styling prominent
- [ ] Refund calculator clear
- [ ] Two-step confirmation visible

#### Design System Compliance
- [ ] Warning colors (yellow/orange) used correctly
- [ ] Card border radius consistent
- [ ] Button styling matches design system
- [ ] Typography hierarchy correct

#### Animations
- [ ] Warning shake animation on load
- [ ] Refund amount counter animation
- [ ] Button state transitions (150ms)
- [ ] Checkbox animation

---

### 4. Room Comparison Tool (`/compare`)

#### Mobile (375px - 767px)
- [ ] Horizontal scroll enabled
- [ ] Sticky first column (feature names)
- [ ] Maximum 2 rooms displayed
- [ ] Room images scale properly
- [ ] Checkmarks visible
- [ ] Select buttons accessible

#### Tablet (768px - 1023px)
- [ ] Horizontal scroll for 3+ rooms
- [ ] Sticky header on scroll
- [ ] Feature rows readable
- [ ] Room images appropriate size

#### Desktop (1024px+)
- [ ] Full comparison table visible
- [ ] Sticky header on scroll
- [ ] 2-4 rooms side-by-side
- [ ] Feature highlighting on hover
- [ ] Clear All button visible
- [ ] Select buttons prominent

#### Design System Compliance
- [ ] Green checkmarks for features
- [ ] Table borders consistent
- [ ] Card styling for room columns
- [ ] Typography readable
- [ ] Spacing follows grid

#### Animations
- [ ] Slide in columns on load (stagger 50ms)
- [ ] Highlight differences on hover
- [ ] Smooth horizontal scroll
- [ ] Button hover effects

---

### 5. Promo Code/Deals Page (`/deals`)

#### Mobile (375px - 767px)
- [ ] Single column grid
- [ ] Full-width promo cards
- [ ] Copy button accessible
- [ ] Newsletter signup full-width
- [ ] Featured banner scales

#### Tablet (768px - 1023px)
- [ ] 2-column grid layout
- [ ] Promo cards properly sized
- [ ] Copy buttons visible
- [ ] Newsletter signup centered

#### Desktop (1024px+)
- [ ] 3-column grid layout
- [ ] Featured deal banner prominent
- [ ] Promo cards consistent size
- [ ] Newsletter signup centered
- [ ] Filter options visible

#### Design System Compliance
- [ ] Yellow highlight on discount amounts
- [ ] Card border radius: 12-20px
- [ ] Button styling consistent
- [ ] Typography hierarchy correct
- [ ] Spacing follows 8px grid

#### Animations
- [ ] Card entrance stagger (50ms delay)
- [ ] Copy button success animation
- [ ] Yellow highlight pulse on discount
- [ ] Toast notification on copy (300ms)

---

### 6. Search Results Page (`/search`)

#### Mobile (375px - 767px)
- [ ] Filter sidebar converts to modal
- [ ] Filter button triggers modal
- [ ] Single column results
- [ ] Sort dropdown accessible
- [ ] Search criteria editable
- [ ] No results state displays

#### Tablet (768px - 1023px)
- [ ] Sidebar + main content layout
- [ ] 2-column results grid
- [ ] Filter sidebar visible
- [ ] Sort options accessible

#### Desktop (1024px+)
- [ ] Sidebar + main content layout
- [ ] 3-column results grid
- [ ] Filter sidebar fixed/sticky
- [ ] Sort dropdown positioned correctly
- [ ] Filter chips visible
- [ ] Loading skeletons display

#### Design System Compliance
- [ ] Filter sidebar styling consistent
- [ ] Room cards match design system
- [ ] Button styling correct
- [ ] Typography hierarchy maintained
- [ ] Spacing follows grid

#### Animations
- [ ] Smooth filter transitions (200ms)
- [ ] Loading skeleton pulse (1500ms)
- [ ] Results fade in
- [ ] Filter chip animations

---

### 7. Calendar View (`/calendar`)

#### Mobile (375px - 767px)
- [ ] Calendar shows 1 week at a time
- [ ] Swipe navigation works
- [ ] Date cells large enough for touch
- [ ] Rates readable
- [ ] Price trend chart scales
- [ ] Month navigator accessible

#### Tablet (768px - 1023px)
- [ ] Full month calendar visible
- [ ] Date cells properly sized
- [ ] Rates readable
- [ ] Price trend chart displays
- [ ] Navigation buttons accessible

#### Desktop (1024px+)
- [ ] Full month calendar grid
- [ ] Date cells with hover states
- [ ] Rates clearly visible
- [ ] Color coding for availability
- [ ] Price trend chart full-width
- [ ] Flexible dates toggle visible

#### Design System Compliance
- [ ] Green for available dates
- [ ] Red for sold out
- [ ] Yellow for special offers
- [ ] Typography readable
- [ ] Spacing consistent

#### Animations
- [ ] Month transition slide (200ms)
- [ ] Date cell hover scale
- [ ] Chart line draw animation
- [ ] Tooltip fade in

---

### 8. FAQ/Help Center (`/help`)

#### Mobile (375px - 767px)
- [ ] Search bar full-width
- [ ] Category tabs horizontal scroll
- [ ] Accordion full-width
- [ ] Live chat button floating
- [ ] Contact support button visible

#### Tablet (768px - 1023px)
- [ ] Search bar centered
- [ ] Category tabs visible
- [ ] Accordion items readable
- [ ] Live chat button positioned

#### Desktop (1024px+)
- [ ] Search bar centered
- [ ] Category tabs horizontal
- [ ] Accordion items with proper spacing
- [ ] Live chat button floating
- [ ] Contact support prominent

#### Design System Compliance
- [ ] Category pills styled correctly
- [ ] Accordion styling consistent
- [ ] Button styling matches design
- [ ] Typography hierarchy correct

#### Animations
- [ ] Accordion expand/collapse (200ms)
- [ ] Search results fade in
- [ ] Tab transition slide
- [ ] Live chat button pulse

---

### 9. Reviews & Ratings Page (`/reviews`)

#### Mobile (375px - 767px)
- [ ] Rating overview stacks vertically
- [ ] Rating bars display correctly
- [ ] Review cards full-width
- [ ] Filters convert to modal
- [ ] Pagination accessible

#### Tablet (768px - 1023px)
- [ ] Rating overview displays correctly
- [ ] Review cards proper width
- [ ] Filters visible
- [ ] Pagination centered

#### Desktop (1024px+)
- [ ] Rating overview prominent
- [ ] Rating breakdown visible
- [ ] Review cards with proper spacing
- [ ] Filters sidebar or inline
- [ ] Pagination centered
- [ ] Write review button visible

#### Design System Compliance
- [ ] Star ratings styled correctly
- [ ] Rating bars use correct colors
- [ ] Card styling consistent
- [ ] Typography hierarchy maintained
- [ ] Verified badges styled

#### Animations
- [ ] Rating bars animate on load
- [ ] Review cards fade in (stagger)
- [ ] Filter transitions smooth
- [ ] Pagination transitions

---

### 10. Gift Voucher Purchase (`/gift-voucher`)

#### Mobile (375px - 767px)
- [ ] Form and preview stack vertically
- [ ] Amount selector buttons accessible
- [ ] Form fields full-width
- [ ] Voucher preview displays below
- [ ] Payment section accessible

#### Tablet (768px - 1023px)
- [ ] Two-column layout begins
- [ ] Form on left, preview on right
- [ ] Amount buttons properly sized
- [ ] Voucher preview updates live

#### Desktop (1024px+)
- [ ] Two-column layout optimal
- [ ] Form fields properly sized
- [ ] Voucher preview sticky
- [ ] Live preview updates smooth
- [ ] Payment section clear

#### Design System Compliance
- [ ] Gift-themed design elements
- [ ] Card styling consistent
- [ ] Button styling correct
- [ ] Typography hierarchy maintained
- [ ] Voucher preview styled

#### Animations
- [ ] Amount button selection (150ms)
- [ ] Preview card updates smoothly
- [ ] Form validation feedback
- [ ] Success animation

---

### 11. Group Booking Request (`/group-booking`)

#### Mobile (375px - 767px)
- [ ] Summary sidebar hidden
- [ ] Summary as expandable section
- [ ] Full-width form steps
- [ ] Progress indicator visible
- [ ] Navigation buttons accessible

#### Tablet (768px - 1023px)
- [ ] Summary sidebar begins to show
- [ ] Form steps properly sized
- [ ] Progress indicator clear
- [ ] Navigation buttons visible

#### Desktop (1024px+)
- [ ] Two-column layout with sticky sidebar
- [ ] Form on left, summary on right
- [ ] Progress indicator prominent
- [ ] Multi-step form clear
- [ ] Summary updates live

#### Design System Compliance
- [ ] Progress indicator styled correctly
- [ ] Form fields consistent
- [ ] Card styling matches design
- [ ] Button styling correct
- [ ] Typography hierarchy maintained

#### Animations
- [ ] Step transitions slide (200ms)
- [ ] Progress indicator fill
- [ ] Summary updates smoothly
- [ ] Form validation feedback

---

### 12. Booking Confirmation (`/confirmation/[bookingId]`)

#### Mobile (375px - 767px)
- [ ] Success animation visible
- [ ] Booking reference prominent
- [ ] Hotel details readable
- [ ] Action buttons stack vertically
- [ ] What's Next section clear

#### Tablet (768px - 1023px)
- [ ] Centered card layout
- [ ] Success animation prominent
- [ ] All details readable
- [ ] Action buttons properly sized

#### Desktop (1024px+)
- [ ] Centered card layout
- [ ] Success checkmark animation
- [ ] Maximum width constraint
- [ ] All sections properly spaced
- [ ] Action buttons inline

#### Design System Compliance
- [ ] Green checkmark styled correctly
- [ ] Card styling consistent
- [ ] Button styling matches design
- [ ] Typography hierarchy correct

#### Animations
- [ ] Success checkmark animation (250ms)
- [ ] Fade in on load (200ms)
- [ ] Button hover states
- [ ] Smooth transitions

---

## Cross-Screen Consistency Checks

### Navigation
- [ ] Navbar consistent across all screens
- [ ] Footer consistent across all screens
- [ ] Active page indicators work
- [ ] Navigation links functional
- [ ] Mobile menu works correctly

### Typography
- [ ] Heading hierarchy consistent (h1, h2, h3)
- [ ] Body text size consistent (16px base)
- [ ] Line heights appropriate
- [ ] Font weights consistent
- [ ] Serif for headings, sans-serif for body

### Colors
- [ ] Background color consistent (#F5F0E8)
- [ ] Text color consistent (#1A1A1A)
- [ ] Accent color used appropriately (#FFE44D)
- [ ] CTA color consistent (#2D6A4F)
- [ ] Status colors consistent

### Spacing
- [ ] 8px grid system followed
- [ ] Card padding consistent
- [ ] Section spacing consistent
- [ ] Button padding consistent
- [ ] Form field spacing consistent

### Components
- [ ] Buttons styled consistently
- [ ] Cards styled consistently
- [ ] Badges styled consistently
- [ ] Tags styled consistently
- [ ] Form inputs styled consistently
- [ ] Dropdowns styled consistently

---

## Animation Performance Checks

### Frame Rate
- [ ] All animations maintain 60fps
- [ ] No jank during page transitions
- [ ] Smooth scrolling
- [ ] No layout shifts during animations

### Timing
- [ ] Page transitions: 200ms
- [ ] Button hovers: 150ms
- [ ] Accordions: 200ms
- [ ] Modals: 250ms
- [ ] Toasts: 300ms

### Easing
- [ ] Consistent easing functions
- [ ] Natural motion feel
- [ ] No abrupt starts/stops

---

## Browser Compatibility

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Safari iOS (latest)
- [ ] Chrome Android (latest)
- [ ] Samsung Internet

---

## Accessibility Checks

### Visual
- [ ] Color contrast ratios meet WCAG AA
- [ ] Focus indicators visible
- [ ] Text readable at all sizes
- [ ] Icons have appropriate labels

### Interaction
- [ ] Keyboard navigation works
- [ ] Touch targets minimum 40px
- [ ] Form labels associated correctly
- [ ] Error messages clear

---

## Testing Tools

### Manual Testing
1. Browser DevTools responsive mode
2. Physical devices (iPhone, iPad, Android)
3. Multiple browsers

### Automated Tools (Future)
- Playwright for visual regression
- Lighthouse for performance
- axe DevTools for accessibility

---

## Sign-off

### Tester Information
- Name: _______________
- Date: _______________
- Browser/Device: _______________

### Results Summary
- Total Checks: _______________
- Passed: _______________
- Failed: _______________
- Issues Found: _______________

### Notes
_____________________________________________
_____________________________________________
_____________________________________________
