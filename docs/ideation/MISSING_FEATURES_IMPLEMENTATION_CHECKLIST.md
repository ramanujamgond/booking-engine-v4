# MISSING GUEST-FACING UI FEATURES CHECKLIST

## DOCUMENT PURPOSE

This document identifies which **guest-facing UI screens and components** are missing from the current booking engine. The booking engine is a guest website where visitors search, book, and manage their hotel reservations.

**Current Status:** 16 concept UI screens built with mock data for stakeholder review.

**This Document Lists:** Guest-facing UI that still needs to be designed and built.

**This Document Does NOT Include:** Admin panels, backend APIs, or HotelKite-X platform features.

---

## EXISTING UI SCREENS (16 Pages)

✅ **Already Built:**
1. Homepage (`/`) - Hero, search widget, rooms preview, deals preview
2. Search Results (`/search`) - Room listing with filters
3. Calendar View (`/calendar`) - Price calendar, flexible dates
4. Room Comparison (`/compare`) - Side-by-side room comparison
5. Checkout (`/checkout`) - Booking form, payment
6. Confirmation (`/confirmation/[bookingId]`) - Booking confirmation with QR code
7. Account Dashboard (`/account`) - Profile, bookings, preferences
8. Booking Details (`/bookings/[bookingId]`) - View booking details
9. Booking Cancellation (`/bookings/[bookingId]/cancel`) - Cancel booking flow
10. Packages (`/packages`) - Package listing
11. Experiences (`/experiences`) - Experience listing
12. Deals (`/deals`) - Promotional deals listing
13. Gift Voucher (`/gift-voucher`) - Purchase gift vouchers
14. Group Booking (`/group-booking`) - Group booking request form
15. Reviews (`/reviews`) - Guest reviews listing
16. Help Center (`/help`) - FAQ and support

---

## CATEGORY 1: ADMIN FEATURES (19 Stories)

**HX-7964 to HX-8064 - Admin Configuration Features**

❌ **NO GUEST-FACING UI NEEDED**

These features are configured in the HotelKite-X admin platform and do not require guest-facing UI in the booking engine:
- Operational rules configuration
- Coupon management (admin side)
- Banner management (admin side)
- Notification popup management (admin side)
- Additional charges configuration
- Widget configuration
- Plugin integrations
- Refund rules configuration
- Room package management (admin side)
- General settings
- Nearby places management (admin side)
- Property location management (admin side)
- Website widget management (admin side)
- Theme template management (admin side)

**Guest-Facing UI Impact:**
- Guests will see the results of these configurations (banners, popups, coupons, etc.)
- Most of these are already displayed in existing screens
- Minor enhancements needed in existing screens (listed below)

---

## CATEGORY 2: GUEST BOOKING FLOW & SEARCH (8 Stories)

### ✅ HX-8072 - Advanced Search & Discovery
**Status:** Implemented on Home Page (Search page removed)
**Implementation:** All filtering and sorting now integrated into home page RoomsSection
**Features Implemented:**
- Sticky filter sidebar (desktop) with price range, room types, meal plans, amenities, guest rating
- Mobile filter modal with same functionality
- Sort dropdown (Popular, Price Low-High, Price High-Low, Rating, Size)
- Grid/list view toggle
- Active filter chips with remove (X) button
- Filter count badge
- "Clear all filters" button
- No results state with clear filters option
- Real-time filtering and sorting

**Note:** Dedicated `/search` page removed to simplify user flow. All room browsing happens on home page. Separate search page may be reconsidered in future based on catalog size and stakeholder feedback.

---

### ⚠️ HX-8079 - Room Booking Flow & Availability
**Status:** Partially Implemented
**Existing:** Basic checkout flow
**Missing Guest UI:**
- Room view type selector (ocean/city/garden/pool view) in room details
- Floor preference dropdown in booking form
- Real-time availability indicator (Available/Limited/Sold Out) on room cards
- "Notify me when available" button for sold-out dates
- Booking progress indicator (steps 1-4) in checkout
- Special requests text area in booking form
- Accessibility requirements checkbox in booking form

---

### ⚠️ HX-8086 - Dynamic Pricing Display
**Status:** Partially Implemented
**Existing:** Basic price display
**Missing Guest UI:**
- Detailed price breakdown modal (click to see full breakdown)
- Tax breakdown by type (GST, service charge, tourism tax)
- Discount amount display with percentage when coupon applied
- Original price strikethrough when discount applied
- Currency selector dropdown in header/footer
- Price update animation when dates change
- "Price includes" tooltip on hover
- Price comparison with OTA rates (if available)

---

### ⚠️ HX-8088 - Multi-Currency Support
**Status:** Partially Implemented
**Existing:** Prices shown in USD
**Missing Guest UI:**
- Currency selector dropdown in header/footer
- Currency flag icons next to currency codes
- "Prices shown in [CURRENCY]" indicator
- Saved currency preference (remembers selection)

---

### ❌ HX-8087, HX-8089, HX-8090, HX-8091
**Status:** Backend APIs only - No guest-facing UI needed

---

## CATEGORY 3: USER ACCOUNT & PROFILE (6 Stories)

### ⚠️ HX-8129 - Guest Profile Management Dashboard
**Status:** Partially Implemented
**Existing:** Basic account page with profile info
**Missing Guest UI:**
- Profile photo upload with crop tool
- Photo preview and change button
- Profile completion percentage indicator (circular progress bar)
- Personal information form (date of birth, gender, nationality fields)
- Contact preferences checkboxes (email/SMS/WhatsApp notifications)
- Language preference selector dropdown
- Currency preference selector dropdown
- Saved addresses section (home/work/billing addresses)
- Add/edit/delete address buttons and forms
- Emergency contact information form
- Form validation error messages (real-time)
- Success/error toast notifications

---

### ❌ HX-8130 - Guest Preferences & Personalization
**Status:** Not Started
**Missing Guest UI Screens:**
- **Preferences settings page** (`/account/preferences`)
  - Preferred room type selector (checkboxes for multiple types)
  - Preferred floor level dropdown (ground/low/middle/high/top)
  - Preferred bed type selector (king/queen/twin)
  - Preferred view type selector (ocean/city/garden/pool)
  - Dietary restrictions multi-select (vegetarian/vegan/gluten-free/etc.)
  - Accessibility requirements checkboxes (wheelchair/visual aid/hearing aid)
  - Special requests text area (default requests for all bookings)
  - "Save preferences" button
  - "Reset to defaults" button
  - Preference confidence indicator (shows how preferences were learned from booking history)

---

### ⚠️ HX-8131 - Booking History & Voucher Access
**Status:** Partially Implemented
**Existing:** Basic booking history cards
**Missing Guest UI:**
- Filter tabs (All/Upcoming/Past/Cancelled) - currently missing
- Search bookings input field (search by booking reference, hotel name)
- Sort dropdown (date/price/status)
- Booking status badges with colors (confirmed/completed/cancelled)
- Modification history timeline in booking details
- "Download Voucher" button for each booking (PDF download)
- "Email Voucher" button (send to email)
- "Print Voucher" button (print-friendly view)

---

### ❌ HX-8132 - Social Login Integration
**Status:** Not Started
**Missing Guest UI Screens:**
- **Social login page** (`/login` or `/auth`)
  - "Continue with Google" button with Google logo
  - "Continue with Facebook" button with Facebook logo
  - Social login loading state (spinner)
  - Account linking confirmation modal (if email already exists)
- **Profile settings - Connected accounts section**
  - "Link another account" button
  - Connected accounts display with provider logos (Google/Facebook)
  - "Disconnect" button for each connected account

---

### ❌ HX-8133 - Guest Account Security & Privacy
**Status:** Not Started
**Missing Guest UI Screens:**
- **Security settings page** (`/account/security`)
  - Active sessions list showing:
    - Device type (mobile/desktop/tablet)
    - Location (city, country)
    - Last active timestamp
    - "Log out" button for each session
  - "Log out all devices" button
  - Connected social accounts section (Google/Facebook)
  - "Disconnect" button for each social account
  - Account deletion section with warning message
  - "Delete my account" button with confirmation modal
  - Data export section (GDPR compliance)
  - "Download my data" button (exports all data as JSON/PDF)
  - Privacy settings checkboxes:
    - Data sharing consent
    - Marketing consent
    - Third-party data sharing
  - Security alert history (failed login attempts, password changes)

---

### ❌ HX-8134 - OTP-Based Guest Authentication
**Status:** Not Started
**Missing Guest UI Screens:**
- **OTP login page** (`/login` or `/auth/otp`)
  - Email or phone input field
  - "Send OTP" button
  - OTP input fields (6 digits, auto-focus)
  - Resend OTP button with countdown timer (60 seconds)
  - OTP verification loading state
  - "Didn't receive code?" help text
  - Rate limit warning message (max 3 attempts per 15 minutes)
  - Account locked message (after 3 failed attempts)
  - Success message after verification
  - Auto-redirect to account dashboard after successful login

---

## CATEGORY 4: PACKAGES, EXPERIENCES & ADD-ONS (8 Stories)

### ❌ HX-XXXX - Tour Packages Booking System
**Status:** Not Started
**Priority:** HIGH
**Reference:** TTD Online, MakeMyTrip, Yatra, TripAdvisor, Viator
**Documentation:** `docs/ideation/TOUR_PACKAGES_FEATURES.md`

**Missing Guest UI Screens:**

**A. Tour Packages Listing Page** (`/tours`)
- Hero section with search bar (destination, dates, duration, travelers)
- Filter sidebar:
  - Duration (1-3 days, 4-7 days, 8-15 days, 15+ days)
  - Theme/Category (Adventure, Cultural, Pilgrimage, Romantic, Family, Wellness, Wildlife, Beach, Mountain)
  - Price range slider
  - Departure city selector
  - Group size (Solo, Couple, Family 3-5, Group 6+)
  - Difficulty level (Easy, Moderate, Challenging)
  - Meal plans (All meals, Breakfast only, No meals)
  - Transportation type (AC Bus, Train, Flight, Private vehicle)
  - Tour guide (Included, Optional, Not included)
  - Rating filter (4+ stars, 3+ stars)
- Sort dropdown (Price Low-High, Price High-Low, Duration, Popularity, Rating, Departure Date)
- Grid/List view toggle
- Tour package cards showing:
  - Hero image with gallery indicator (e.g., "+8 photos")
  - Package name + tagline
  - Duration badge (e.g., "5 Days / 4 Nights")
  - Starting price "From $XXX per person"
  - Top 4 highlights (bullet points)
  - Inclusions icons (Hotel, Meals, Transport, Guide, Activities)
  - Star rating + review count
  - Next departure date badge
  - "Limited seats" urgency indicator
  - Group discount badge (if applicable)
  - "Quick View" button (opens modal)
  - "Customize" button
  - "Book Now" button
- Pagination or infinite scroll
- "No results" state with filter suggestions
- Mobile-responsive design

**B. Tour Package Detail Page** (`/tours/[tourId]`)
- **Hero Section:**
  - Full-width image gallery/carousel (8-15 images)
  - Image thumbnails below
  - Package title + subtitle
  - Duration badge
  - Price display (per person, with group discount info)
  - Quick info bar: Departure city, Max group size, Difficulty level, Languages
  - CTA buttons: "Book Now", "Customize Package", "Share", "Save to Wishlist"
  - Breadcrumb navigation

- **Sticky Booking Widget** (right sidebar on desktop, bottom bar on mobile):
  - Price display (per person)
  - Departure date selector (calendar dropdown)
  - Number of travelers (adults, children, infants)
  - Room configuration selector (single/double/triple sharing)
  - Total price calculation (updates in real-time)
  - Group discount indicator
  - "Book Now" button
  - "Request Custom Quote" link

- **Tab Navigation:**
  - Overview
  - Detailed Itinerary
  - Inclusions & Exclusions
  - Accommodation
  - Transportation
  - Meals
  - Tour Guide
  - Pricing
  - Policies
  - Reviews
  - FAQs

- **Overview Tab:**
  - Package description (200-300 words)
  - Best time to visit
  - Ideal for (target audience with icons)
  - Languages available
  - Minimum age requirement
  - Physical fitness level required
  - What makes this tour special (unique selling points)

- **Detailed Itinerary Tab:**
  - Day-by-day breakdown with timeline visualization
  - Each day shows:
    - Day number + title (e.g., "Day 1: Arrival & City Tour")
    - Morning/Afternoon/Evening sections
    - Activities with time estimates
    - Meals included (B/L/D icons)
    - Accommodation for the night (hotel name, category)
    - Distance traveled (km/miles)
    - Optional activities (with add-on pricing)
    - Activity images
  - Expandable/collapsible design
  - Route map showing all destinations
  - Download itinerary PDF button

- **Inclusions & Exclusions Tab:**
  - ✅ What's Included section:
    - Accommodation (hotel names, room types, nights)
    - Meals (breakfast count, lunch count, dinner count)
    - Transportation (vehicle type, AC/Non-AC, inter-city transfers)
    - Sightseeing (entry tickets, monument fees, guide fees)
    - Activities (specific experiences included)
    - Taxes and service charges
    - Travel insurance (if included)
  - ❌ What's Not Included section:
    - Airfare/train tickets to departure city
    - Personal expenses (laundry, phone calls, tips)
    - Travel insurance (if not included)
    - Optional activities
    - Camera fees at monuments
    - Meals not mentioned in itinerary
    - Any services not explicitly mentioned

- **Accommodation Tab:**
  - Hotel list for each night
  - Each hotel shows:
    - Hotel name + star rating
    - Hotel images (3-4 photos)
    - Room type (Standard, Deluxe, Suite)
    - Amenities list
    - Location on map
    - Distance from main attractions
  - "Upgrade Hotels" button (opens customization modal)

- **Transportation Tab:**
  - Vehicle type details (Sedan, SUV, Tempo Traveler, Bus)
  - AC/Non-AC specification
  - Seating capacity
  - Luggage capacity
  - Pickup/drop locations
  - Inter-city transfer details
  - Airport/railway station transfers
  - "Upgrade Vehicle" button

- **Meals Tab:**
  - Total meal count summary
  - Meal type (Buffet, À la carte, Packed lunch)
  - Restaurant names (where applicable)
  - Dietary preferences available (Veg, Non-veg, Jain, Vegan)
  - Special meal requests form
  - Sample menu (if available)

- **Tour Guide Tab:**
  - Guide availability (All days / Specific days)
  - Languages spoken
  - Guide credentials and experience
  - Private vs shared guide
  - Guide photo and bio (if available)
  - "Upgrade to Private Guide" option

- **Pricing Tab:**
  - Base price per person
  - Group size pricing table:
    - 1 person (solo traveler surcharge)
    - 2 persons (couple rate)
    - 3-4 persons (small group discount)
    - 5-8 persons (group discount)
    - 9+ persons (large group discount)
  - Child pricing (with bed, without bed, age ranges)
  - Infant pricing (0-2 years)
  - Single occupancy supplement
  - Triple sharing discount
  - Seasonal pricing variations
  - Peak season surcharges
  - Price breakdown transparency (hotel, transport, meals, activities)
  - "Request Group Quote" button (for 10+ people)

- **Policies Tab:**
  - Cancellation policy (tiered refunds with timeline)
  - Rescheduling policy
  - Payment terms (advance %, balance due date)
  - Booking confirmation time
  - Minimum group size requirement
  - Maximum group size
  - Age restrictions
  - Health requirements
  - Visa requirements (if international)
  - Travel insurance recommendations
  - Force majeure policy
  - Refund processing time

- **Reviews Tab:**
  - Overall rating (out of 5 stars, large display)
  - Total review count
  - Category ratings with progress bars:
    - Itinerary quality
    - Accommodation
    - Food quality
    - Transportation
    - Tour guide
    - Value for money
  - Filter buttons: All, 5-star, 4-star, 3-star, 2-star, 1-star
  - Sort dropdown: Most Recent, Highest Rated, Most Helpful, With Photos
  - Individual reviews showing:
    - Reviewer name + profile photo
    - Verified booking badge
    - Travel date
    - Traveler type (Solo, Couple, Family, Friends)
    - Star rating
    - Review title
    - Review text
    - Review photos (thumbnail gallery)
    - Helpful votes count
    - "Helpful" button
    - Hotel response (if any)
  - Pagination
  - "Write a Review" button (for guests with completed bookings)

- **FAQs Tab:**
  - Expandable FAQ accordion
  - Common questions:
    - What should I pack?
    - What's the weather like?
    - Is travel insurance required?
    - Can I customize the itinerary?
    - What if I have dietary restrictions?
    - Are there any hidden costs?
    - What's the cancellation policy?
    - How do I reach the departure point?
  - "Still have questions?" contact form

- **Similar Packages Section** (bottom of page):
  - "You might also like" heading
  - 3-4 similar tour packages
  - Same destination, different duration
  - Different destinations, same theme
  - Carousel format

**C. Tour Package Customization Modal**
- Opens when "Customize Package" button clicked
- Sections:
  - Hotel upgrades (3★ to 4★, 4★ to 5★)
  - Additional nights (pre-tour, post-tour)
  - Include flights/train tickets
  - Add activities (with pricing)
  - Change meal plan
  - Private tour option
  - Extend/shorten itinerary
  - Special arrangements (anniversary, birthday)
- Real-time price updates
- "Request Quote" button (sends customization to operator)
- "Save Customization" button

**D. Tour Package Booking Flow**

**Step 1: Select Details** (`/tours/[tourId]/book`)
- Departure date selector (calendar with available dates)
- Number of travelers:
  - Adults (age 12+)
  - Children (age 2-11) with/without bed options
  - Infants (age 0-2)
- Room configuration:
  - Number of rooms
  - Sharing type per room (Single, Double, Triple)
- Pickup location selector (city, specific address)
- Special requests text area
- Price summary (updates in real-time)
- "Continue" button

**Step 2: Traveler Information**
- Lead traveler details (auto-filled if logged in)
- All traveler names (required for bookings)
- Age of each traveler
- Gender (for room allocation)
- ID proof type and number (for hotels/transport)
- Emergency contact (name, phone, relationship)
- Dietary preferences per traveler
- Medical conditions/allergies
- Special assistance needs (wheelchair, etc.)
- "Save traveler details" checkbox (for future bookings)
- "Continue" button

**Step 3: Add-ons & Upgrades**
- Travel insurance (recommended, with coverage details)
- Airport transfers (if not included)
- Pre/post tour accommodation
- Additional activities not in itinerary
- Meal upgrades
- Room upgrades
- Vehicle upgrades
- Private guide upgrade
- Souvenir packages
- Photography services
- Each add-on shows price and description
- "Skip" or "Continue" button

**Step 4: Review & Payment**
- Booking summary:
  - Tour package details
  - Departure date
  - Travelers list
  - Room configuration
  - Inclusions list
  - Add-ons selected
- Price breakdown:
  - Base package price
  - Add-ons total
  - Taxes
  - Discount (if any)
  - Total amount
- Payment options:
  - Pay full amount now
  - Pay partial (50% now, 50% before tour)
  - Pay at departure (if available)
- Payment methods (cards, UPI, net banking, wallets)
- Terms and conditions checkbox
- "Confirm Booking" button

**Step 5: Confirmation** (`/tours/bookings/[bookingId]/confirmation`)
- Booking confirmation message
- Booking reference number
- Tour details summary
- Payment receipt
- Voucher download button (PDF)
- Email confirmation sent message
- "Add to Calendar" button
- "Share with Co-travelers" button
- Next steps:
  - Upload travel documents (if required)
  - Complete pre-tour checklist
  - Contact tour operator
- Tour operator contact details
- "View My Bookings" button

**E. Tour Package Comparison Tool** (`/tours/compare`)
- Compare up to 3 tour packages side-by-side
- Comparison table showing:
  - Package images
  - Duration
  - Itinerary highlights
  - Inclusions/exclusions
  - Accommodation details
  - Transportation details
  - Meals included
  - Tour guide
  - Price per person
  - Group discounts
  - Ratings
  - Departure dates
- "Book Now" button for each package
- "Remove from comparison" button
- Mobile: Vertical scroll format (stacked cards)

**F. My Tour Bookings** (`/account/tours`)
- List of booked tours
- Filter tabs: Upcoming, Completed, Cancelled
- Each booking card shows:
  - Tour package name
  - Booking reference
  - Departure date
  - Status badge (Confirmed, Pending, Completed, Cancelled)
  - Traveler count
  - Total amount paid
  - "View Details" button
  - "Download Voucher" button
  - "Cancel Booking" button (if allowed)
  - "Modify Booking" button (if allowed)

**G. Tour Booking Details** (`/account/tours/[bookingId]`)
- Booking information:
  - Booking reference
  - Booking date
  - Status
  - Tour package details
  - Departure date
  - Travelers list
  - Room configuration
  - Pickup location
- Itinerary display (day-by-day)
- Voucher download button
- Email voucher button
- Print voucher button
- Add to calendar button
- Share with co-travelers button
- Tour operator contact details
- Modification history timeline
- Pre-tour checklist:
  - Upload ID proofs
  - Upload visa (if required)
  - Confirm dietary preferences
  - Confirm special requests
  - Emergency contact verification
- "Request Modification" button
- "Cancel Booking" button
- "Contact Tour Operator" button
- "Write Review" button (after tour completion)

**H. Tour Package Search** (integrated in `/tours`)
- Search bar with:
  - Destination input (autocomplete)
  - Date range picker
  - Duration selector
  - Travelers count
  - "Search Tours" button
- Recent searches display
- Popular destinations quick links
- Trending tours section

**I. Custom Tour Request** (`/tours/custom`)
- Build your own tour form:
  - Destinations (multi-select)
  - Duration (days)
  - Travel dates (flexible/fixed)
  - Number of travelers
  - Budget per person
  - Accommodation preference (3★, 4★, 5★)
  - Transportation preference
  - Meal plan preference
  - Activities of interest (checkboxes)
  - Special requirements
- "Request Quote" button
- Quotes received section (in account)
- Compare quotes from multiple operators

**Key Differentiators from Regular Packages:**
- Multi-day, multi-destination focus
- Detailed day-by-day itinerary
- Transportation between cities included
- Tour guide included
- Group booking emphasis
- Per-person pricing (not per room)
- Departure date selection (not just check-in/check-out)
- Traveler information for all participants
- Route map visualization
- More comprehensive inclusions/exclusions

---

## CATEGORY 4: PACKAGES, EXPERIENCES & ADD-ONS (7 Stories)

### ⚠️ HX-8174 - Package Listing & Discovery
**Status:** Partially Implemented
**Existing:** Basic packages page with package cards
**Missing Guest UI:**
- Package category filter buttons (Romantic/Adventure/Wellness/Family)
- Sort dropdown (price/popularity/rating)
- Package details modal with full information (click on package card)
- Image gallery slider in package details modal
- Inclusions list with checkmark icons
- Terms and conditions accordion
- Guest reviews section for packages (rating and reviews)
- Similar packages carousel at bottom
- "Share package" button (social media sharing)

---

### ✅ HX-8175 - Experience Booking System
**Status:** Done
**Implementation Details:**
- Enhanced experiences mock data with full details (gallery, highlights, included/not included, terms, time slots, capacity, ratings)
- Created experience details page (`/experiences/[experienceId]`) with:
  - Image gallery slider with navigation
  - Comprehensive experience information
  - Date selector (14-day calendar grid)
  - Time slot selector with availability indicators ("X spots left")
  - Participant count selector (adults/children with age ranges)
  - Capacity management (max capacity enforcement)
  - Special requirements text area
  - Terms & conditions (collapsible)
  - Real-time price calculation
  - Sticky booking widget
- Integrated with checkout page:
  - Experience booking flow with date, time, participants
  - Shows experience details in checkout summary
  - Displays included items and duration
  - Add-ons can be added on top of experience
- Updated experiences listing page to navigate to details on click
- Currency conversion support with hydration fix

---

### ✅ HX-8176 - Add-on Services Marketplace
**Status:** Done
**Implementation Details:**
- Expanded add-ons mock data from 6 to 20 services across 4 categories (Dining, Spa, Transportation, Activities)
- Enhanced AddOnService interface with full details (category, duration, availability, maxQuantity, included items, requirements)
- Created shopping cart context (`cart-context.tsx`) for persistent cart management with localStorage
- Created add-ons marketplace page (`/add-ons`) with:
  - Popular services section at top
  - Category tabs for filtering (All, Dining, Spa, Transportation, Activities)
  - Service grid with images, pricing, duration
  - Quick "Add" button on cards
  - Click card to open details modal
- Service details modal with:
  - Full description and what's included
  - Date/time selectors (optional)
  - Quantity selector with max limit
  - Special requests text area
  - "Add to Cart" with total price
- Shopping cart sidebar with:
  - Cart items list with images
  - Quantity adjustment (+/- buttons)
  - Remove from cart (X icon)
  - Cart total display
  - "Proceed to Checkout" button
- Cart badge in navbar showing item count
- Added "Add-ons" link to navbar
- Currency conversion support for all prices
- Responsive design (mobile, tablet, desktop)
- Smooth animations with Framer Motion
  - Purchase confirmation message
  - Add-on vouchers
  - Email confirmation sent message

---

### ✅ HX-8177 - Guest Itinerary Builder
**Status:** ✅ Done (Frontend Complete)
**Implementation Details:**

**Core Features Implemented:**
- ✅ Itinerary context with full CRUD operations (`src/lib/itinerary-context.tsx`)
- ✅ Timeline view with day-by-day navigation
- ✅ Manual service selector with time slot availability
- ✅ AI-powered itinerary templates (4 templates: Romantic, Family, Wellness, Business)
- ✅ Conflict detection for overlapping bookings
- ✅ Checkout integration with optional itinerary building step
- ✅ Export PDF and share functionality
- ✅ LocalStorage persistence
- ✅ Mobile-responsive design

**UI Components Created:**
- `src/components/itinerary/ItineraryBuilder.tsx` - Main builder interface
- Integrated into checkout flow (`src/app/checkout/page.tsx`)
- 3 view modes: Timeline, Add Services, AI Suggestions
- Date navigator with activity count badges
- Service cards with available time slots
- AI template cards with one-click application

**Mock Data Added:**
- 10+ services with time slots (Dining, Spa, Activities)
- 4 AI itinerary templates with smart scheduling
- Capacity tracking for popular services
- Realistic pricing and durations

**Features:**
- Manual itinerary building with service selection
- AI suggestions based on travel type
- Time slot availability with capacity indicators
- Real-time conflict detection and alerts
- Cost calculation including itinerary items
- Export and share capabilities
- Seamless integration with room/package/experience bookings

---

### ❌ HX-8178 - Transportation Services Booking
**Status:** Not Started
**Missing Guest UI Screens:**
- **Transportation booking page** (`/transportation`)
  - Service type selector (Airport Transfer/Local Travel/Car Rental)
  - Vehicle type cards with images (Sedan/SUV/Luxury)
  - Capacity and luggage space display
  - Pickup location input with map
  - Drop-off location input with map
  - Date and time picker
  - Flight details form (for airport transfers only)
    - Flight number
    - Arrival/departure time
  - Passenger count selector
  - Luggage count selector
  - Special requests text area (child seat, extra luggage, etc.)
  - Price calculation display (updates in real-time)
  - "Book Now" button
- **Transportation booking confirmation**
  - Booking details summary
  - Driver details (name, phone, photo) - shown after booking
  - Vehicle details (type, number plate)
  - Pickup instructions
  - QR code for driver verification

---

### ❌ HX-8179 - Package & Experience E2E Tests
**Status:** Testing feature - No guest-facing UI needed

---

### ❌ HX-8180 - Package & Add-on Analytics
**Status:** Admin analytics - No guest-facing UI needed

---

## CATEGORY 5: REVIEWS, SUPPORT & HELP (4 Stories)

### ⚠️ HX-8224 - Help Center & FAQ System
**Status:** Partially Implemented
**Existing:** Basic help page with FAQs
**Missing Guest UI:**
- Search bar for FAQs (search by keyword)
- Search results with term highlighting
- "Was this helpful?" feedback buttons (Yes/No) on each FAQ
- Suggest related articles section
- "Contact Support" button if no results found
- Live chat widget integration (floating chat button)
- Last updated date display on each FAQ

---

### ⚠️ HX-8225 - Group Booking Request System
**Status:** Partially Implemented
**Existing:** Basic group booking form
**Missing Guest UI:**
- Progress indicator (Step 1 of 4, Step 2 of 4, etc.)
- Event type selector with icons (Wedding/Conference/Reunion/Corporate)
- Guest count calculator (visual counter with +/- buttons)
- Budget range slider
- Summary panel (sticky sidebar showing selections)
- Estimated pricing display (based on selections)
- Form validation with error messages
- Success confirmation page with request ID
- "Track Request" button (to check status)

---

### ⚠️ HX-8226 - Gift Voucher Purchase & Redemption
**Status:** Partially Implemented
**Existing:** Basic gift voucher page
**Missing Guest UI:**
- Voucher amount options (₹5000, ₹10000, ₹25000, Custom amount)
- Voucher design templates (visual selection with preview)
- Recipient information form (name, email)
- Personal message field (with character counter)
- Delivery date selector (send now or schedule)
- Voucher preview (shows how it will look)
- Payment section
- Purchase confirmation page with voucher code
- "Download Voucher" button (PDF)
- "Email Voucher" button
- **Voucher redemption interface** (in checkout)
  - "Have a gift voucher?" section
  - Voucher code input field
  - "Apply Voucher" button
  - Voucher validation (check expiry and balance)
  - Applied voucher display (code, amount, remaining balance)
  - "Remove Voucher" button

---

### ⚠️ HX-8227 - Guest Reviews & Ratings System
**Status:** Partially Implemented
**Existing:** Basic reviews page
**Missing Guest UI:**
- Overall rating display (large star rating at top)
- Rating breakdown by category (Cleanliness/Service/Location/Value) with progress bars
- Total review count
- Filter by rating buttons (5-star, 4-star, 3-star, etc.)
- Filter by traveler type (Solo/Couple/Family/Business)
- Sort dropdown (Most Recent/Highest Rated/Most Helpful)
- Review photos display (thumbnail gallery)
- "Helpful" vote buttons on each review (thumbs up counter)
- Hotel response display (if hotel replied to review)
- Verified booking badge on reviews
- **Write a Review interface** (for guests with completed bookings)
  - Overall rating selector (1-5 stars)
  - Category ratings (Cleanliness/Service/Location/Value)
  - Review text area (minimum 50 characters)
  - Photo upload (max 5 photos, 5MB each)
  - Submit anonymously checkbox
  - "Submit Review" button
  - Review submission confirmation

---

## CATEGORY 6: ANALYTICS & INTEGRATIONS (4 Stories)

### ❌ HX-8254 - Booking Analytics & Tracking
**Status:** Backend tracking - No guest-facing UI needed
(Analytics are for hotel management, not guests)

---

### ❌ HX-8255 - Third-Party Integrations
**Status:** Backend integrations - No guest-facing UI needed
(Google Maps, payment gateways, email services run in background)

---

### ⚠️ HX-8256 - Multi-Language Support (i18n)
**Status:** Partially Implemented
**Existing:** English language only
**Missing Guest UI:**
- Language selector dropdown in header/footer
- Language flag icons
- Translated content for all pages (Hindi, Spanish, French, German, Arabic)
- RTL layout support for Arabic
- Language preference saved in user profile
- URL language code (e.g., `/en/`, `/es/`, `/ar/`)

---

### ❌ HX-8257 - Advanced Search Features Backend APIs
**Status:** Backend APIs - No guest-facing UI needed

---

## CATEGORY 7: ADVANCED BOOKING FEATURES (15 Stories)

### ❌ HX-8304 & HX-8305 - Day Booking (Day-Use Packages)
**Status:** Not Started
**Missing Guest UI Screens:**
- **Day booking page** (`/day-booking`)
  - Day-use package cards (pool access, spa access, restaurant access)
  - Package details (facilities included, time restrictions, guest limits)
  - Time slot selector (check-in and check-out times)
  - Date selector (calendar)
  - Guest count selector
  - Optional services add-ons (spa treatment, meal upgrade, equipment rental)
  - Dynamic price display (updates based on selections)
  - "Book Now" button
- **Day booking confirmation page**
  - Booking details summary
  - QR code for facility access
  - Access instructions
  - Facility map

---

### ⚠️ HX-8315 - Room Comparison Tool
**Status:** Partially Implemented
**Existing:** Basic comparison page
**Missing Guest UI:**
- "Compare" checkbox on room cards (select 2-4 rooms)
- Floating "Compare" button (shows count of selected rooms)
- Side-by-side comparison table with:
  - Room photos at top
  - Amenities comparison (checkmarks vs X marks)
  - Size, bed type, max occupancy comparison
  - Pricing comparison across dates
  - Base rate, total price, price per night
  - Savings percentage display
  - Unique features highlighting (what makes each room special)
- "Book Now" button for each room in comparison view
- Mobile vertical scroll format (stacked cards instead of table)

---

### ❌ HX-8320 & HX-8326 - Alternative Date Suggestions
**Status:** Not Started
**Missing Guest UI Screens:**
- **Alternative dates section** (on search results page when dates are unavailable)
  - "Alternative Dates Available" heading
  - 3-5 alternative date suggestions displayed as cards
  - Each card shows:
    - Date range
    - Price per night
    - Total price
    - Savings amount (compared to original dates)
    - "View Rooms" button
  - Click on suggestion updates search with new dates
  - Shows available rooms for selected alternative date
  - Mobile-friendly card format with easy tap targets

---

### ❌ HX-8331 & HX-8337 - Social Proof & Urgency Features
**Status:** Not Started
**Missing Guest UI Components:**
- **Active viewers indicator** (on room cards and room details page)
  - "X people viewing this room" badge
  - Real-time count updates (polling every 30 seconds)
- **Recent booking activity** (on homepage and search results)
  - "Booked 2 hours ago by guest from [City]" messages
  - Scrolling notification banner or toast notifications
- **Urgency messages** (on room cards)
  - "Only X rooms left" badge (when inventory < 3)
  - Red/orange color for urgency
- **Review count and rating** (on room cards)
  - Star rating display
  - Review count (e.g., "4.8 (247 reviews)")
- Subtle design (not manipulative or aggressive)
- Performance optimized (polling, not constant updates)

---

### ❌ HX-8341 & HX-8347 - Room Upgrade Bidding
**Status:** Not Started
**Missing Guest UI Screens:**
- **Upgrade bidding interface** (in My Account after booking)
  - "Upgrade Your Room" section in booking details
  - Available upgrades display (room type, images, features)
  - Minimum bid amount display
  - Bid amount input field
  - "Submit Bid" button
  - Bid status display (Pending/Accepted/Rejected/Expired)
  - Bid expiry countdown timer (24 hours)
  - Clear instructions and tooltips
- **Upgrade offer acceptance**
  - Notification when bid is accepted
  - "Accept Upgrade" button
  - Updated booking details after acceptance
  - Price difference display
  - Payment for upgrade difference

---

### ❌ HX-8351 & HX-8356 - Last-Minute Deals Engine
**Status:** Not Started
**Missing Guest UI Components:**
- **Last-minute deal badges** (on room cards in search results)
  - "Last-Minute Deal" badge with clock icon
  - Discount percentage display (e.g., "30% OFF")
  - Original price strikethrough
  - Discounted price in bold
  - Savings amount (e.g., "Save $150")
  - Urgency indicator (e.g., "Book within 24 hours")
- **Last-minute deals section** (on homepage)
  - Dedicated section for last-minute deals
  - Countdown timer for deal expiry
  - "View All Deals" button

---

### ❌ HX-8360 & HX-8366 - OTA Price Comparison
**Status:** Not Started
**Missing Guest UI Screens:**
- **Best Price Guarantee badge** (on room cards and room details)
  - "Best Price Guarantee" badge with checkmark
  - Savings amount vs OTA prices (e.g., "Save $50 vs Booking.com")
  - Percentage savings (e.g., "15% cheaper than OTAs")
- **Price comparison modal** (click on badge to see details)
  - Side-by-side comparison table
  - Direct booking rate (highlighted)
  - OTA rates (Booking.com, Expedia, Hotels.com)
  - Channel logos display
  - Savings calculation
  - "Book Direct & Save" button
  - Handle missing OTA data gracefully (show "N/A")
  - Data freshness indicator (e.g., "Prices updated 2 hours ago")

---

### ❌ HX-8371 & HX-8377 - Saved Searches & Wish Lists
**Status:** Not Started
**Missing Guest UI Screens:**
- **Save search functionality** (on search results page)
  - "Save Search" button in search bar
  - Name search modal (popup to name the search)
  - Success toast notification
- **Wish list functionality** (on room cards and room details)
  - Heart/bookmark icon on each room card
  - Click to add/remove from wish list
  - Visual feedback (filled heart when saved)
- **My Searches page** (`/account/searches`)
  - List of saved searches
  - Each search shows:
    - Search name
    - Search criteria (dates, guests, filters)
    - Current availability status
    - Current pricing
    - "Search Again" button
    - "Delete" button
    - Enable/disable notifications toggle
- **My Wish List page** (`/account/wishlist`)
  - Grid of saved rooms
  - Each room shows:
    - Room image
    - Room name and type
    - Current price
    - Availability status
    - "View Details" button
    - "Remove from Wishlist" button (X icon)
    - "Book Now" button
- **Availability notifications**
  - Email notification when saved search has availability
  - Email notification when wishlist room price drops
  - Notification preferences toggle

---

## SUMMARY

### Total Features: 63 Stories

**Admin Features (19 stories):** No guest-facing UI needed - configured in HotelKite-X platform

**Guest-Facing Features (44 stories):**
- ✅ **Fully Implemented:** 8 features (basic search, checkout, account, packages, deals, reviews, help, group booking)
- ⚠️ **Partially Implemented:** 12 features (need enhancements to existing screens)
- ❌ **Not Started:** 24 features (need new screens/components)

### Priority Recommendations:

**HIGH PRIORITY (Core Booking Experience):**
1. Advanced search filters and sorting
2. Room view/floor preference selection
3. Dynamic pricing breakdown
4. Multi-currency support
5. OTP authentication
6. Profile preferences
7. Booking history enhancements

**MEDIUM PRIORITY (Enhanced Experience):**
8. Experience booking system
9. Add-ons marketplace
10. Transportation booking
11. Social login
12. Account security settings
13. Alternative date suggestions
14. Social proof indicators

**LOW PRIORITY (Advanced Features):**
15. Itinerary builder
16. Day booking
17. Room upgrade bidding
18. Last-minute deals display
19. OTA price comparison
20. Saved searches & wish lists
21. Multi-language support

---

## NOTES

- All admin configuration features (HX-7964 to HX-8064) are managed in HotelKite-X platform
- Guests will see the results of admin configurations (banners, popups, coupons) in existing screens
- Focus on completing partially implemented features before starting new ones
- Mobile responsiveness is required for all new UI components
- All new screens should follow existing design system and component library

