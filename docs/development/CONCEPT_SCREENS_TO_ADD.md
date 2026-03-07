# Booking Engine - Concept Screens Analysis

**Date:** March 5, 2026  
**Purpose:** Identify what exists and what new concept screens to add

---

## ✅ What Already Exists

### Pages/Routes
1. **Home Page** (`/`) - Main hotel page
   - Hero section with hotel showcase
   - Booking widget (date picker, occupancy)
   - Rooms section with room cards
   - Direct booking banner (OTA comparison)
   - Reviews section
   - Hotel info section
   - Policies section
   - Social proof toasts
   - Booking bar (sticky cart)
   - Room configuration modal
   - AI Concierge

2. **Packages Page** (`/packages`)
   - Grid of pre-built packages
   - Package cards with images, pricing, inclusions
   - Savings badges
   - Filter by category

3. **Experiences Page** (`/experiences`)
   - Grid of day experiences
   - Category filters (Adventure, Wellness, Dining)
   - Experience cards with time, duration, pricing
   - Sold out states

4. **Checkout Page** (`/checkout`)
   - Booking summary with selected rooms
   - Guest details form
   - Payment method selection
   - Price summary (sticky sidebar)
   - Add-ons modal trigger

---

## 🎯 New Concept Screens to Add

### 1. My Account / Guest Dashboard
**Route:** `/account`

**Purpose:** Let guests manage their bookings and profile

**Sections:**
- Welcome header with guest name
- Upcoming bookings cards
- Past bookings history
- Saved preferences (room type, floor, bed)
- Profile settings (edit name, email, phone)
- Logout button

**Design:**
- Card-based layout
- Status badges (Confirmed, Completed, Cancelled)
- Download voucher buttons
- "Modify" and "Cancel" action buttons

---

### 2. Booking Confirmation Page
**Route:** `/confirmation/[bookingId]`

**Purpose:** Show booking success and details

**Sections:**
- Success animation/icon
- Booking reference number
- Hotel details
- Check-in/check-out dates
- Room details
- Guest information
- Total amount paid
- Download voucher button
- Email confirmation sent message
- "Add to Calendar" button
- What's next section (pre-arrival tips)

**Design:**
- Centered success card
- Green checkmark animation
- Printable voucher format

---

### 3. Booking Details / Voucher Page
**Route:** `/bookings/[bookingId]`

**Purpose:** View full booking details and voucher

**Sections:**
- Booking status banner
- Hotel information with image
- Booking reference and QR code
- Check-in/check-out details
- Room details with images
- Guest information
- Add-ons included
- Payment summary
- Cancellation policy
- Hotel contact information
- Directions/map
- Modify booking button
- Cancel booking button
- Download PDF voucher

**Design:**
- Voucher-style layout
- Printable format
- QR code for check-in

---

### 4. Cancellation Flow
**Route:** `/bookings/[bookingId]/cancel`

**Purpose:** Handle booking cancellations

**Sections:**
- Cancellation policy reminder
- Refund calculation breakdown
- Cancellation fee (if applicable)
- Refund amount
- Refund timeline
- Reason for cancellation (dropdown)
- Confirmation checkbox
- "Confirm Cancellation" button
- "Keep Booking" button

**Design:**
- Warning colors (yellow/orange)
- Clear refund breakdown
- Two-step confirmation

---

### 5. Room Comparison Page
**Route:** `/compare`

**Purpose:** Side-by-side room comparison

**Sections:**
- Selected rooms (2-4 rooms)
- Comparison table:
  - Images
  - Price
  - Size
  - Max guests
  - Bed type
  - View
  - Amenities (checkmarks)
  - Inclusions
- "Select Room" buttons
- "Clear All" button

**Design:**
- Sticky header with room names
- Scrollable comparison table
- Green checkmarks for features
- Highlight differences

---

### 6. Promo Code / Deals Page
**Route:** `/deals`

**Purpose:** Show available promotions

**Sections:**
- Active promotions grid
- Promo code cards with:
  - Discount amount
  - Valid dates
  - Terms & conditions
  - "Copy Code" button
- Expired/upcoming deals
- Newsletter signup for exclusive deals

**Design:**
- Card grid layout
- Yellow highlight on discount amounts
- Copy-to-clipboard animation

---

### 7. Search Results Page
**Route:** `/search`

**Purpose:** Show filtered room results

**Sections:**
- Search criteria summary (dates, guests)
- Filter sidebar:
  - Price range slider
  - Room type checkboxes
  - Meal plan options
  - Amenities filters
  - Guest rating
- Room results grid
- Sort options (price, popularity, rating)
- "No results" state with suggestions

**Design:**
- Sidebar + grid layout
- Filter chips
- Sort dropdown
- Loading skeletons

---

### 8. Calendar View / Rate Calendar
**Route:** `/calendar`

**Purpose:** Visual calendar for rate shopping

**Sections:**
- Month calendar grid
- Daily rates displayed on each date
- Availability indicators (available/sold out)
- Special offers highlighted
- Minimum stay indicators
- Click date to select
- Price trend graph
- "Flexible dates" toggle

**Design:**
- Calendar grid with color coding
- Green for available, red for sold out
- Yellow highlights for deals
- Hover tooltips with details

---

### 9. FAQ / Help Page
**Route:** `/help`

**Purpose:** Answer common questions

**Sections:**
- Search bar for FAQs
- Category tabs (Booking, Payment, Cancellation, Check-in)
- Accordion-style Q&A
- Contact support button
- Live chat trigger
- Popular questions

**Design:**
- Clean accordion layout
- Search with instant results
- Category pills

---

### 10. Reviews / Ratings Page
**Route:** `/reviews`

**Purpose:** Detailed reviews section

**Sections:**
- Overall rating summary
- Rating breakdown (5-star, 4-star, etc.)
- Filter by rating, date, traveler type
- Individual review cards with:
  - Guest name and avatar
  - Rating stars
  - Date
  - Review text
  - Hotel response (if any)
- "Write a Review" button (for past guests)
- Verified booking badges

**Design:**
- Rating bars
- Star displays
- Filter chips
- Pagination

---

### 11. Gift Voucher Purchase
**Route:** `/gift-voucher`

**Purpose:** Buy gift vouchers

**Sections:**
- Voucher amount selection (preset or custom)
- Recipient information
- Personal message
- Delivery method (email/physical)
- Preview of voucher design
- Payment
- Terms & conditions

**Design:**
- Voucher preview card
- Amount selector buttons
- Gift-themed design

---

### 12. Group Booking Request
**Route:** `/group-booking`

**Purpose:** Request quote for group bookings

**Sections:**
- Group size input
- Date range
- Room requirements
- Event type (wedding, conference, etc.)
- Special requests
- Contact information
- "Request Quote" button

**Design:**
- Multi-step form
- Progress indicator
- Summary sidebar

---

## 🎨 Design System Reminders

**Colors:**
- Background: `#F5F0E8` (warm cream)
- Text: `#1A1A1A` (near-black)
- Accent: `#FFE44D` (yellow highlight)
- CTA: `#2D6A4F` (forest green)
- White cards: `#FFFFFF`

**Typography:**
- Headings: Serif font
- Body: Sans-serif
- Buttons: Pill-shaped with arrows

**Components:**
- Rounded corners (12-20px)
- Pill buttons
- Card-based layouts
- Subtle shadows
- Yellow highlights for emphasis

---

## 📋 Priority Order for Development

**Phase 1 - Essential:**
1. Booking Confirmation Page
2. My Account Dashboard
3. Booking Details/Voucher Page

**Phase 2 - Conversion:**
4. Search Results Page
5. Calendar View
6. Room Comparison Page

**Phase 3 - Support:**
7. Cancellation Flow
8. FAQ/Help Page
9. Reviews Page

**Phase 4 - Growth:**
10. Promo Code/Deals Page
11. Gift Voucher
12. Group Booking Request

---

**Note:** All screens are concept/prototype only - no real backend integration needed. Use mock data from `mock-data.ts` and extend as needed.
