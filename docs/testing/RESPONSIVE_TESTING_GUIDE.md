# Responsive Testing Guide

## Overview
This guide provides step-by-step instructions for testing the responsive behavior of all 12 concept screens across different breakpoints.

## Testing Setup

### Browser DevTools Method
1. Open Chrome/Firefox/Edge DevTools (F12)
2. Click the device toolbar icon (Ctrl+Shift+M / Cmd+Shift+M)
3. Select device or enter custom dimensions
4. Test at each breakpoint listed below

### Physical Device Testing
- iPhone SE (375px)
- iPhone 12/13/14 (390px)
- iPad (768px)
- iPad Air (820px)
- Desktop monitors (1024px, 1440px, 1920px)

## Breakpoint Definitions

### Mobile: 320px - 767px
**Target devices**: Smartphones
**Key characteristics**:
- Single column layouts
- Stacked navigation
- Full-width elements
- Touch-friendly targets (min 40px)
- Hamburger menus
- Modal overlays for filters

### Tablet: 768px - 1023px
**Target devices**: iPads, Android tablets
**Key characteristics**:
- Two-column layouts begin
- Sidebar navigation appears
- Increased spacing
- Larger touch targets
- Grid layouts (2 columns)

### Desktop: 1024px+
**Target devices**: Laptops, desktops
**Key characteristics**:
- Multi-column layouts
- Fixed/sticky sidebars
- Hover states active
- Grid layouts (3+ columns)
- Maximum content width constraints
- Enhanced interactions

## Screen-by-Screen Testing

### 1. My Account Dashboard (`/account`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /account
2. Verify sidebar converts to horizontal tabs
3. Check booking cards stack vertically
4. Tap each tab to verify switching works
5. Verify profile editor fields are full-width
6. Check action buttons are touch-friendly
```

**Expected Behavior**:
- Tabs scroll horizontally if needed
- Cards take full width
- Buttons stack vertically
- Touch targets ≥ 40px

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px width
2. Verify two-column layout appears
3. Check sidebar navigation is visible
4. Verify booking cards display properly
5. Test profile editor layout
```

**Expected Behavior**:
- Sidebar appears on left
- Main content on right
- Proper spacing between columns
- Cards maintain readability

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px width
2. Verify layout proportions
3. Test hover states on cards
4. Check maximum width constraint
5. Verify all interactive elements
```

**Expected Behavior**:
- Optimal column proportions
- Hover effects on cards
- Content doesn't exceed max-width
- All elements properly spaced

---

### 2. Booking Details/Voucher (`/bookings/[bookingId]`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /bookings/BK-2026-001234
2. Verify single column layout
3. Check hotel image scales properly
4. Verify QR code is readable
5. Test action buttons
```

**Expected Behavior**:
- All content stacks vertically
- Images scale to container
- QR code appropriate size
- Buttons stack vertically

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify increased padding
3. Check all sections readable
4. Test print layout
```

**Expected Behavior**:
- Centered layout with padding
- All sections clearly separated
- Print-friendly layout maintained

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify centered layout
3. Check maximum width
4. Test print functionality
```

**Expected Behavior**:
- Content centered
- Max-width constraint applied
- Print layout optimized

---

### 3. Cancellation Flow (`/bookings/[bookingId]/cancel`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to cancellation page
2. Verify warning banner visible
3. Check refund calculator readable
4. Test dropdown and checkbox
5. Verify button accessibility
```

**Expected Behavior**:
- Warning colors prominent
- All form elements full-width
- Touch-friendly controls
- Clear refund breakdown

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify centered layout
3. Check form element sizing
4. Test two-step confirmation
```

**Expected Behavior**:
- Form centered with padding
- Elements properly sized
- Confirmation flow clear

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify centered form
3. Check maximum width
4. Test all interactions
```

**Expected Behavior**:
- Form centered
- Max-width applied
- All interactions smooth

---

### 4. Room Comparison Tool (`/compare`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /compare
2. Verify horizontal scroll works
3. Check sticky first column
4. Test with 2 rooms maximum
5. Verify checkmarks visible
```

**Expected Behavior**:
- Horizontal scroll enabled
- Feature names sticky
- Max 2 rooms displayed
- All features readable

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Test with 3 rooms
3. Verify sticky header
4. Check horizontal scroll
```

**Expected Behavior**:
- 3 rooms can be compared
- Header sticky on scroll
- Smooth scrolling

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Test with 4 rooms
3. Verify all features visible
4. Test hover highlighting
```

**Expected Behavior**:
- 4 rooms side-by-side
- No horizontal scroll needed
- Hover effects work
- Differences highlighted

---

### 5. Promo Code/Deals Page (`/deals`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /deals
2. Verify single column grid
3. Test copy button
4. Check newsletter signup
```

**Expected Behavior**:
- Cards full-width
- Copy button accessible
- Toast notification works
- Newsletter form full-width

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify 2-column grid
3. Test card sizing
4. Check copy functionality
```

**Expected Behavior**:
- 2 cards per row
- Equal card heights
- Copy animation works

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify 3-column grid
3. Test all interactions
4. Check hover states
```

**Expected Behavior**:
- 3 cards per row
- Hover effects on cards
- Copy button animations

---

### 6. Search Results Page (`/search`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /search
2. Verify filter button visible
3. Test filter modal
4. Check single column results
5. Test sort dropdown
```

**Expected Behavior**:
- Filter button triggers modal
- Modal covers screen
- Results stack vertically
- Sort dropdown accessible

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify sidebar appears
3. Test 2-column results
4. Check filter interactions
```

**Expected Behavior**:
- Sidebar visible
- 2 results per row
- Filters work smoothly

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify 3-column results
3. Test sticky sidebar
4. Check all filters
```

**Expected Behavior**:
- 3 results per row
- Sidebar sticky
- All filters functional

---

### 7. Calendar View (`/calendar`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /calendar
2. Verify 1 week view
3. Test swipe navigation
4. Check date cell size
5. Verify price trend chart
```

**Expected Behavior**:
- 1 week visible
- Swipe to navigate
- Cells large enough to tap
- Chart scales properly

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify full month view
3. Test date selection
4. Check chart display
```

**Expected Behavior**:
- Full month visible
- Dates selectable
- Chart displays correctly

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify full calendar
3. Test hover states
4. Check tooltips
```

**Expected Behavior**:
- Full month grid
- Hover effects on dates
- Tooltips appear

---

### 8. FAQ/Help Center (`/help`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /help
2. Verify search bar full-width
3. Test category tabs scroll
4. Check accordion expansion
5. Verify live chat button
```

**Expected Behavior**:
- Search bar full-width
- Tabs scroll horizontally
- Accordion works smoothly
- Chat button floating

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify all tabs visible
3. Test accordion
4. Check search functionality
```

**Expected Behavior**:
- All tabs visible
- Accordion smooth
- Search filters instantly

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify centered layout
3. Test all interactions
4. Check hover states
```

**Expected Behavior**:
- Content centered
- All interactions smooth
- Hover effects work

---

### 9. Reviews & Ratings Page (`/reviews`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /reviews
2. Verify rating overview stacks
3. Check review cards
4. Test filter button
5. Verify pagination
```

**Expected Behavior**:
- Overview stacks vertically
- Cards full-width
- Filters in modal
- Pagination accessible

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify layout
3. Test filters
4. Check review display
```

**Expected Behavior**:
- Proper spacing
- Filters visible
- Reviews readable

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify full layout
3. Test all filters
4. Check pagination
```

**Expected Behavior**:
- Optimal layout
- All filters work
- Pagination centered

---

### 10. Gift Voucher Purchase (`/gift-voucher`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /gift-voucher
2. Verify form stacks above preview
3. Test amount selector
4. Check form fields
5. Verify preview updates
```

**Expected Behavior**:
- Vertical stacking
- Amount buttons accessible
- Fields full-width
- Preview below form

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify two-column begins
3. Test live preview
4. Check form layout
```

**Expected Behavior**:
- Two columns appear
- Preview on right
- Live updates work

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify optimal layout
3. Test sticky preview
4. Check all interactions
```

**Expected Behavior**:
- Optimal proportions
- Preview sticky
- All fields work

---

### 11. Group Booking Request (`/group-booking`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to /group-booking
2. Verify summary expandable
3. Test form steps
4. Check progress indicator
5. Verify navigation buttons
```

**Expected Behavior**:
- Summary as accordion
- Form full-width
- Progress clear
- Buttons accessible

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify sidebar begins
3. Test multi-step form
4. Check summary updates
```

**Expected Behavior**:
- Sidebar appears
- Form properly sized
- Summary updates live

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify two-column layout
3. Test sticky sidebar
4. Check all steps
```

**Expected Behavior**:
- Optimal layout
- Sidebar sticky
- All steps smooth

---

### 12. Booking Confirmation (`/confirmation/[bookingId]`)

#### Mobile (375px)
```
Test Steps:
1. Navigate to confirmation
2. Verify success animation
3. Check all details
4. Test action buttons
```

**Expected Behavior**:
- Animation visible
- Details readable
- Buttons stack vertically

#### Tablet (768px)
```
Test Steps:
1. Resize to 768px
2. Verify centered card
3. Check all sections
```

**Expected Behavior**:
- Card centered
- All sections clear

#### Desktop (1440px)
```
Test Steps:
1. Resize to 1440px
2. Verify centered layout
3. Test all interactions
```

**Expected Behavior**:
- Optimal centering
- Max-width applied

---

## Common Issues to Check

### Layout Issues
- [ ] Content overflow
- [ ] Horizontal scrollbars (unintended)
- [ ] Overlapping elements
- [ ] Misaligned columns
- [ ] Broken grids

### Typography Issues
- [ ] Text too small to read
- [ ] Text overflow/truncation
- [ ] Line height too tight
- [ ] Font size not scaling

### Interaction Issues
- [ ] Touch targets too small (<40px)
- [ ] Buttons not accessible
- [ ] Hover states on mobile
- [ ] Scroll issues
- [ ] Modal/overlay problems

### Visual Issues
- [ ] Images not scaling
- [ ] Icons misaligned
- [ ] Colors inconsistent
- [ ] Spacing irregular
- [ ] Shadows missing

---

## Testing Checklist

### Before Testing
- [ ] Development server running
- [ ] Browser DevTools open
- [ ] Testing checklist ready
- [ ] Screen recording tool ready (optional)

### During Testing
- [ ] Test each screen at all breakpoints
- [ ] Document issues with screenshots
- [ ] Note browser-specific issues
- [ ] Test on physical devices
- [ ] Check performance

### After Testing
- [ ] Complete VISUAL_TESTING_CHECKLIST.md
- [ ] Document all issues found
- [ ] Prioritize fixes
- [ ] Create issue tickets
- [ ] Plan remediation

---

## Tips for Effective Testing

1. **Test in order**: Start with mobile, then tablet, then desktop
2. **Use real devices**: DevTools are good but not perfect
3. **Test interactions**: Don't just look, interact with everything
4. **Check edge cases**: Very small screens (320px), very large (2560px)
5. **Test different browsers**: Chrome, Firefox, Safari, Edge
6. **Document everything**: Screenshots and notes are crucial
7. **Test performance**: Check animation smoothness
8. **Verify accessibility**: Keyboard navigation, screen readers

---

## Reporting Issues

When you find an issue, document:
- Screen name and URL
- Breakpoint where issue occurs
- Browser and version
- Screenshot or video
- Steps to reproduce
- Expected vs actual behavior
- Severity (critical, major, minor)

---

## Success Criteria

All screens pass when:
- ✅ All breakpoints display correctly
- ✅ No layout breaks or overlaps
- ✅ All interactions work smoothly
- ✅ Design system consistency maintained
- ✅ Animations perform at 60fps
- ✅ Touch targets meet minimum size
- ✅ Content is readable at all sizes
- ✅ No horizontal scrollbars (unintended)
