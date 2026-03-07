# Animation Testing Guide

## Overview
This guide provides detailed instructions for testing animations and interactions across all 12 concept screens to ensure smooth, performant, and consistent motion design.

## Animation Standards

### Timing
- **Page transitions**: 200ms
- **Button hovers**: 150ms
- **Accordions**: 200ms
- **Modals**: 250ms
- **Toasts**: 300ms
- **Loading skeletons**: 1500ms (infinite loop)

### Easing Functions
- **Default**: `ease-in-out`
- **Entrance**: `ease-out`
- **Exit**: `ease-in`
- **Bounce**: Use sparingly for success states

### Performance Target
- **Frame rate**: 60fps (16.67ms per frame)
- **No jank**: Smooth, consistent motion
- **No layout shifts**: Animations shouldn't cause reflows

## Testing Tools

### Browser DevTools
1. **Performance Tab**: Record animations to check frame rate
2. **Rendering Tab**: Enable "Frame Rendering Stats"
3. **Console**: Check for animation warnings

### Chrome DevTools Specific
```
1. Open DevTools (F12)
2. Go to Performance tab
3. Click Record
4. Perform animation
5. Stop recording
6. Check for dropped frames (red bars)
```

### Firefox DevTools
```
1. Open DevTools (F12)
2. Go to Performance tab
3. Enable "Show frame rate"
4. Observe FPS counter during animations
```

## Screen-by-Screen Animation Testing

### 1. My Account Dashboard (`/account`)

#### Animations to Test
- [ ] **Page load fade-in** (200ms)
  - Test: Navigate to /account
  - Expected: Content fades in smoothly
  - Check: No layout shift during fade

- [ ] **Tab transitions** (200ms)
  - Test: Click between tabs
  - Expected: Smooth content swap
  - Check: No flicker or jump

- [ ] **Card hover effects** (150ms, scale 1.02)
  - Test: Hover over booking cards
  - Expected: Subtle scale up
  - Check: No overflow issues

- [ ] **Button hover states** (150ms)
  - Test: Hover over action buttons
  - Expected: Color/scale change
  - Check: Smooth transition

#### Performance Checks
```javascript
// Open console and run:
performance.mark('animation-start');
// Trigger animation
performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');
console.log(performance.getEntriesByType('measure'));
```

---

### 2. Booking Details/Voucher (`/bookings/[bookingId]`)

#### Animations to Test
- [ ] **Page fade-in** (200ms)
  - Test: Navigate to booking details
  - Expected: Smooth fade-in
  - Check: All elements appear together

- [ ] **QR code pulse** (continuous)
  - Test: Observe QR code
  - Expected: Subtle pulse animation
  - Check: Smooth, not distracting

- [ ] **Button hover states** (150ms)
  - Test: Hover over Download/Modify/Cancel
  - Expected: Smooth color transition
  - Check: No layout shift

#### Performance Checks
- [ ] Page loads in < 1 second
- [ ] QR pulse maintains 60fps
- [ ] No jank during scroll

---

### 3. Cancellation Flow (`/bookings/[bookingId]/cancel`)

#### Animations to Test
- [ ] **Warning shake** (on load)
  - Test: Navigate to cancel page
  - Expected: Subtle shake animation
  - Check: Not too aggressive

- [ ] **Refund counter** (number animation)
  - Test: Observe refund amount
  - Expected: Numbers count up smoothly
  - Check: Readable during animation

- [ ] **Button state transitions** (150ms)
  - Test: Hover over buttons
  - Expected: Smooth color change
  - Check: Clear visual feedback

- [ ] **Checkbox animation** (150ms)
  - Test: Click confirmation checkbox
  - Expected: Smooth check appearance
  - Check: No jump

#### Performance Checks
- [ ] Shake animation smooth
- [ ] Counter animation readable
- [ ] No layout shifts

---

### 4. Room Comparison Tool (`/compare`)

#### Animations to Test
- [ ] **Column slide-in** (stagger 50ms)
  - Test: Load comparison page
  - Expected: Columns appear left to right
  - Check: Smooth stagger effect

- [ ] **Hover highlighting** (150ms)
  - Test: Hover over features
  - Expected: Highlight appears smoothly
  - Check: No flicker

- [ ] **Smooth scroll** (horizontal)
  - Test: Scroll comparison table
  - Expected: Smooth horizontal scroll
  - Check: No jank

#### Performance Checks
- [ ] Stagger animation smooth
- [ ] Hover effects 60fps
- [ ] Scroll performance good

---

### 5. Promo Code/Deals Page (`/deals`)

#### Animations to Test
- [ ] **Card entrance stagger** (50ms delay)
  - Test: Load deals page
  - Expected: Cards appear sequentially
  - Check: Smooth stagger

- [ ] **Copy button success** (animation)
  - Test: Click "Copy Code"
  - Expected: Button animates, toast appears
  - Check: Smooth feedback

- [ ] **Yellow highlight pulse** (on discount)
  - Test: Observe discount amounts
  - Expected: Subtle pulse effect
  - Check: Not distracting

- [ ] **Toast notification** (300ms)
  - Test: Copy a code
  - Expected: Toast slides in from top
  - Check: Smooth entrance/exit

#### Performance Checks
- [ ] Card stagger smooth
- [ ] Copy animation instant feedback
- [ ] Toast animation smooth

---

### 6. Search Results Page (`/search`)

#### Animations to Test
- [ ] **Filter transitions** (200ms)
  - Test: Apply filters
  - Expected: Results update smoothly
  - Check: No layout jump

- [ ] **Loading skeletons** (1500ms pulse)
  - Test: Apply filter, observe loading
  - Expected: Smooth pulse animation
  - Check: Maintains 60fps

- [ ] **Results fade-in** (200ms)
  - Test: Results appear after filter
  - Expected: Smooth fade-in
  - Check: No flicker

- [ ] **Filter chip animations** (150ms)
  - Test: Add/remove filter chips
  - Expected: Smooth appearance/removal
  - Check: No layout shift

#### Performance Checks
- [ ] Filter application smooth
- [ ] Skeleton animation 60fps
- [ ] Results update smooth

---

### 7. Calendar View (`/calendar`)

#### Animations to Test
- [ ] **Month transition slide** (200ms)
  - Test: Click prev/next month
  - Expected: Calendar slides left/right
  - Check: Smooth transition

- [ ] **Date cell hover scale** (150ms)
  - Test: Hover over dates
  - Expected: Subtle scale effect
  - Check: No overflow

- [ ] **Chart line draw** (on load)
  - Test: Load calendar page
  - Expected: Price trend line draws
  - Check: Smooth animation

- [ ] **Tooltip fade-in** (150ms)
  - Test: Hover over dates
  - Expected: Tooltip appears smoothly
  - Check: No flicker

#### Performance Checks
- [ ] Month transition smooth
- [ ] Hover effects 60fps
- [ ] Chart animation smooth

---

### 8. FAQ/Help Center (`/help`)

#### Animations to Test
- [ ] **Accordion expand/collapse** (200ms)
  - Test: Click FAQ items
  - Expected: Smooth height transition
  - Check: No content jump

- [ ] **Search results fade-in** (200ms)
  - Test: Type in search
  - Expected: Results fade in
  - Check: Smooth filtering

- [ ] **Tab transition slide** (200ms)
  - Test: Switch category tabs
  - Expected: Content slides
  - Check: No flicker

- [ ] **Live chat button pulse** (continuous)
  - Test: Observe chat button
  - Expected: Subtle pulse
  - Check: Not distracting

#### Performance Checks
- [ ] Accordion smooth
- [ ] Search filtering instant
- [ ] Tab transitions smooth

---

### 9. Reviews & Ratings Page (`/reviews`)

#### Animations to Test
- [ ] **Rating bars animate** (on load)
  - Test: Load reviews page
  - Expected: Bars fill from left
  - Check: Smooth fill animation

- [ ] **Review cards fade-in** (stagger)
  - Test: Load page or change filter
  - Expected: Cards appear sequentially
  - Check: Smooth stagger

- [ ] **Filter transitions** (200ms)
  - Test: Apply filters
  - Expected: Smooth content update
  - Check: No jump

- [ ] **Pagination transitions** (200ms)
  - Test: Click page numbers
  - Expected: Smooth page change
  - Check: No flicker

#### Performance Checks
- [ ] Bar animations smooth
- [ ] Card stagger 60fps
- [ ] Filter updates smooth

---

### 10. Gift Voucher Purchase (`/gift-voucher`)

#### Animations to Test
- [ ] **Amount button selection** (150ms)
  - Test: Click amount buttons
  - Expected: Smooth selection state
  - Check: Clear visual feedback

- [ ] **Preview card updates** (200ms)
  - Test: Type in form fields
  - Expected: Preview updates smoothly
  - Check: No flicker

- [ ] **Form validation feedback** (150ms)
  - Test: Submit with errors
  - Expected: Error messages appear smoothly
  - Check: Clear feedback

- [ ] **Success animation** (on purchase)
  - Test: Complete purchase
  - Expected: Success checkmark
  - Check: Smooth animation

#### Performance Checks
- [ ] Button selection instant
- [ ] Live preview smooth
- [ ] Validation feedback clear

---

### 11. Group Booking Request (`/group-booking`)

#### Animations to Test
- [ ] **Step transitions slide** (200ms)
  - Test: Navigate between steps
  - Expected: Content slides left/right
  - Check: Smooth transition

- [ ] **Progress indicator fill** (200ms)
  - Test: Move to next step
  - Expected: Progress bar fills
  - Check: Smooth animation

- [ ] **Summary updates** (150ms)
  - Test: Fill form fields
  - Expected: Summary updates smoothly
  - Check: No flicker

- [ ] **Form validation feedback** (150ms)
  - Test: Submit with errors
  - Expected: Error messages appear
  - Check: Clear feedback

#### Performance Checks
- [ ] Step transitions smooth
- [ ] Progress animation smooth
- [ ] Summary updates instant

---

### 12. Booking Confirmation (`/confirmation/[bookingId]`)

#### Animations to Test
- [ ] **Success checkmark** (250ms)
  - Test: Load confirmation page
  - Expected: Checkmark draws/scales
  - Check: Smooth, celebratory

- [ ] **Page fade-in** (200ms)
  - Test: Load page
  - Expected: Content fades in
  - Check: No layout shift

- [ ] **Button hover states** (150ms)
  - Test: Hover over buttons
  - Expected: Smooth transitions
  - Check: Clear feedback

#### Performance Checks
- [ ] Checkmark animation smooth
- [ ] Page load smooth
- [ ] All interactions 60fps

---

## Common Animation Issues

### Performance Issues
- **Dropped frames**: Red bars in Performance timeline
- **Jank**: Stuttering or jerky motion
- **Layout thrashing**: Excessive reflows
- **Memory leaks**: Animations not cleaning up

### Visual Issues
- **Flicker**: Content appears/disappears abruptly
- **Jump**: Layout shifts during animation
- **Overflow**: Content escapes container
- **Z-index**: Elements appear in wrong order

### Timing Issues
- **Too fast**: Animation completes too quickly
- **Too slow**: Animation feels sluggish
- **Inconsistent**: Different speeds across screens
- **Delayed**: Animation starts late

## Testing Checklist

### Before Testing
- [ ] Clear browser cache
- [ ] Close unnecessary tabs
- [ ] Disable browser extensions
- [ ] Open DevTools Performance tab

### During Testing
- [ ] Record each animation
- [ ] Check frame rate (60fps target)
- [ ] Verify timing matches spec
- [ ] Test on different devices
- [ ] Check CPU usage

### After Testing
- [ ] Document issues with videos
- [ ] Note performance metrics
- [ ] Prioritize fixes
- [ ] Retest after fixes

## Performance Optimization Tips

### CSS Animations
```css
/* Use transform and opacity for best performance */
.animated {
  transform: translateX(0);
  opacity: 1;
  transition: transform 200ms ease-in-out, opacity 200ms ease-in-out;
}

/* Avoid animating these properties */
/* width, height, top, left, margin, padding */
```

### Framer Motion
```typescript
// Use hardware-accelerated properties
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Enable GPU acceleration
<motion.div
  initial="hidden"
  animate="visible"
  variants={variants}
  transition={{ duration: 0.2 }}
  style={{ willChange: 'transform, opacity' }}
/>
```

### Will-Change
```css
/* Use sparingly, only for actively animating elements */
.animating {
  will-change: transform, opacity;
}

/* Remove after animation completes */
.animated {
  will-change: auto;
}
```

## Success Criteria

Animations pass when:
- ✅ All animations run at 60fps
- ✅ Timing matches specifications
- ✅ No layout shifts during animations
- ✅ Smooth, natural motion feel
- ✅ Clear visual feedback
- ✅ No performance issues
- ✅ Consistent across all screens
- ✅ Works on all target devices

## Reporting Animation Issues

When reporting issues, include:
- Screen name and URL
- Animation being tested
- Expected vs actual behavior
- Performance metrics (fps, duration)
- Video recording
- Browser and device
- Steps to reproduce
