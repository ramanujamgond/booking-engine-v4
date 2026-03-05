# Design Document

## Introduction

This document provides the technical design for implementing 12 concept screens for the Grand Hotel Paradise booking engine. The design follows the established Cloudbeds-inspired design system, leverages existing components, and extends the mock data structure to support all new screens.

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **State Management**: React Context API (existing BookingContext)
- **Data**: Mock data structures (no API integration)

## Design System Reference

All screens follow the design system documented in `design.md`:
- Color palette: `#F5F0E8` (bg), `#1A1A1A` (text), `#FFE44D` (accent), `#2D6A4F` (CTA)
- Typography: Serif headings, sans-serif body
- Spacing: 8px grid system
- Border radius: 4px (tags), 12-20px (cards), 24px (buttons)
- Buttons: Pill-shaped with trailing arrow icons (↗)
- Animations: 150-250ms transitions, Framer Motion page transitions

## Architecture Overview

### Component Reuse Strategy

Existing components to leverage:
- Layout: `Navbar`, `Footer`, `DirectBookingBanner`
- Booking: `BookingWidget`, `BookingBar`, `DateRangePicker`, `Dropdown`
- Rooms: `RoomCard`, `RoomListCard`, `RoomsSection`
- Features: `AddOnsSection`, `AddOnsModal`, `AmenitiesSection`
- UI: `ImageGallery`, `ReviewsSection`, `PoliciesSection`
- Modals: `CompareModal`, `RoomConfigModal`
- Utilities: `ThemeSwitcher`, `AiConcierge`, `SocialProofToast`

### New Components to Create

1. Account components: `BookingHistoryCard`, `ProfileEditor`, `PreferencesPanel`
2. Voucher components: `VoucherHeader`, `BookingDetailsCard`, `QRCodeDisplay`
3. Cancellation components: `CancellationPolicyCard`, `RefundCalculator`, `CancellationConfirmation`
4. Comparison components: `ComparisonTable`, `FeatureRow`, `ComparisonHeader`
5. Deals components: `PromoCard`, `DealsBanner`, `NewsletterSignup`
6. Search components: `FilterSidebar`, `SearchHeader`, `ResultsGrid`
7. Calendar components: `CalendarGrid`, `DateCell`, `PriceTrendChart`
8. Help components: `FAQAccordion`, `CategoryTabs`, `SearchBar`
9. Reviews components: `ReviewCard`, `RatingBreakdown`, `ReviewFilters`
10. Gift components: `VoucherPreview`, `AmountSelector`, `RecipientForm`
11. Group components: `GroupBookingForm`, `ProgressIndicator`, `SummaryPanel`


## Data Model Extensions

### Extended Mock Data Structures

```typescript
// Add to mock-data.ts

export interface Booking {
  id: string;
  referenceNumber: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  hotelName: string;
  hotelImage: string;
  hotelLocation: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomType: string;
  roomImage: string;
  bedType: string;
  guests: { adults: number; children: number };
  guestInfo: {
    name: string;
    email: string;
    phone: string;
  };
  addOns: Array<{ name: string; price: number }>;
  pricing: {
    roomTotal: number;
    addOnsTotal: number;
    taxes: number;
    total: number;
  };
  cancellationPolicy: string;
  qrCode: string;
  bookedDate: string;
}

export interface GuestPreferences {
  roomType: string[];
  floorPreference: string;
  bedPreference: string;
  specialRequests: string;
}

export interface PromoCode {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  validFrom: string;
  validTo: string;
  terms: string[];
  status: 'active' | 'expired' | 'upcoming';
}

export interface FAQ {
  id: string;
  category: 'booking' | 'payment' | 'cancellation' | 'checkin';
  question: string;
  answer: string;
  popular: boolean;
}

export interface GiftVoucher {
  id: string;
  amount: number;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  message: string;
  deliveryMethod: 'email' | 'physical';
  validUntil: string;
  code: string;
}

export interface GroupBookingRequest {
  id: string;
  groupSize: number;
  checkIn: string;
  checkOut: string;
  roomsNeeded: number;
  eventType: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  specialRequests: string;
  status: 'pending' | 'quoted' | 'confirmed';
}
```


## Routing Structure

### New Routes

```
/account                              → My Account Dashboard
/bookings/[bookingId]                 → Booking Details/Voucher Page
/bookings/[bookingId]/cancel          → Cancellation Flow
/compare                              → Room Comparison Tool
/deals                                → Promo Code/Deals Page
/search                               → Search Results Page
/calendar                             → Calendar View
/help                                 → FAQ/Help Center
/reviews                              → Reviews & Ratings Page
/gift-voucher                         → Gift Voucher Purchase
/group-booking                        → Group Booking Request
```

### Route Parameters

- `[bookingId]`: Dynamic route for booking-specific pages (e.g., "BK-2026-001234")
- Query params for search: `?checkIn=2026-03-15&checkOut=2026-03-18&adults=2&children=0`
- Query params for compare: `?rooms=1,2,4` (room IDs to compare)


## Screen Designs

### 1. My Account Dashboard (`/account`)

**Layout**: Two-column layout with sidebar navigation and main content area

**Components**:
- `AccountHeader`: Welcome message with guest name
- `BookingHistoryCard`: Card displaying booking summary with action buttons
- `ProfileEditor`: Form for editing guest information
- `PreferencesPanel`: Display and edit saved preferences

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  Navbar                                          │
├─────────────────────────────────────────────────┤
│  Welcome back, [Guest Name]                     │
├──────────────┬──────────────────────────────────┤
│  Sidebar     │  Main Content                    │
│  - Bookings  │  ┌────────────────────────────┐  │
│  - Profile   │  │ Upcoming Bookings          │  │
│  - Prefs     │  │ [Booking Card]             │  │
│              │  │ [Booking Card]             │  │
│              │  └────────────────────────────┘  │
│              │  ┌────────────────────────────┐  │
│              │  │ Past Bookings              │  │
│              │  │ [Booking Card]             │  │
│              │  └────────────────────────────┘  │
├──────────────┴──────────────────────────────────┤
│  Footer                                          │
└─────────────────────────────────────────────────┘
```

**State Management**:
- Local state for active tab (Bookings/Profile/Preferences)
- Mock data for bookings array
- Form state for profile editing

**Animations**:
- Fade in on page load
- Smooth tab transitions
- Card hover effects


### 2. Booking Details/Voucher Page (`/bookings/[bookingId]`)

**Layout**: Single-column printable layout with voucher format

**Components**:
- `VoucherHeader`: Status banner with booking reference
- `HotelInfoCard`: Hotel details with image and contact
- `BookingDetailsCard`: Check-in/out dates, room details, guest info
- `QRCodeDisplay`: QR code for mobile check-in
- `PaymentSummaryCard`: Itemized pricing breakdown
- `ActionButtons`: Download PDF, Modify, Cancel buttons

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  [Status Banner: Confirmed]                     │
│  Booking Reference: BK-2026-001234              │
├─────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────┐  │
│  │ Grand Hotel Paradise                      │  │
│  │ [Hotel Image]                             │  │
│  │ Location | Contact                        │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ Check-in: Mar 15, 2026 | 3:00 PM         │  │
│  │ Check-out: Mar 18, 2026 | 11:00 AM       │  │
│  │ [QR Code]                                 │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ Room Details                              │  │
│  │ [Room Image] Deluxe Ocean View            │  │
│  │ King Bed | 2 Adults                       │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ Guest Information                         │  │
│  │ Name | Email | Phone                      │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ Payment Summary                           │  │
│  │ Room: $897 | Taxes: $89.70 | Total: $987 │  │
│  └───────────────────────────────────────────┘  │
│  [Download PDF] [Modify] [Cancel]               │
└─────────────────────────────────────────────────┘
```

**State Management**:
- Fetch booking data by ID from mock data
- Print-friendly CSS media queries
- PDF generation trigger

**Animations**:
- Fade in on load
- QR code pulse animation
- Button hover states


### 3. Cancellation Flow (`/bookings/[bookingId]/cancel`)

**Layout**: Centered single-column form with warning styling

**Components**:
- `CancellationPolicyCard`: Display policy with highlighted terms
- `RefundCalculator`: Show refund amount based on timing
- `CancellationReasonDropdown`: Select reason for cancellation
- `ConfirmationCheckbox`: Two-step confirmation
- `CancellationButtons`: Confirm/Keep Booking CTAs

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  ⚠️ Cancel Booking BK-2026-001234               │
├─────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────┐  │
│  │ Cancellation Policy                       │  │
│  │ Free cancellation up to 48 hours before   │  │
│  │ After that: 50% refund                    │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ Refund Breakdown                          │  │
│  │ Original Amount: $987                     │  │
│  │ Cancellation Fee: $0                      │  │
│  │ Refund Amount: $987                       │  │
│  │ Refund Timeline: 5-7 business days        │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ Reason for Cancellation                   │  │
│  │ [Dropdown: Change of plans]               │  │
│  └───────────────────────────────────────────┘  │
│  ☐ I understand the cancellation policy         │
│  [Confirm Cancellation] [Keep Booking]          │
└─────────────────────────────────────────────────┘
```

**State Management**:
- Calculate refund based on current date vs check-in date
- Form validation for reason and confirmation
- Modal confirmation before final cancellation

**Animations**:
- Warning shake animation on load
- Refund amount counter animation
- Button state transitions


### 4. Room Comparison Tool (`/compare`)

**Layout**: Horizontal scrollable table with sticky header

**Components**:
- `ComparisonHeader`: Room selection and clear all button
- `ComparisonTable`: Feature-by-feature comparison grid
- `FeatureRow`: Individual feature comparison row
- `SelectRoomButton`: CTA for each room column

**UI Structure**:
```
┌───────────────────────────────────────────────────┐
│  Compare Rooms                    [Clear All]     │
├───────────────────────────────────────────────────┤
│  Feature      │ Room 1    │ Room 2    │ Room 3    │
│  ─────────────┼───────────┼───────────┼─────────  │
│  Image        │ [Img]     │ [Img]     │ [Img]     │
│  Name         │ Deluxe    │ Premium   │ Garden    │
│  Price        │ $299      │ $499      │ $749      │
│  Size         │ 45 m²     │ 72 m²     │ 95 m²     │
│  Max Guests   │ 2         │ 3         │ 4         │
│  Bed Type     │ King      │ King+Sofa │ King+2    │
│  View         │ Ocean     │ Ocean     │ Garden    │
│  Balcony      │ ✓         │ ✓         │ ✓        │
│  Bathtub      │ ✗         │ ✓         │ ✓        │
│  Pool         │ ✗         │ ✗         │ Private  │
│  WiFi         │ ✓         │ ✓         │ ✓        │
│  Mini Bar     │ ✓         │ ✓         │ ✓        │
│  [Select]     │ [Select]  │ [Select]  │ [Select]  │
└───────────────────────────────────────────────────┘
```

**State Management**:
- Query params for selected room IDs
- Horizontal scroll state
- Sticky header on scroll

**Animations**:
- Slide in columns on load
- Highlight differences on hover
- Smooth scroll to features


### 5. Promo Code/Deals Page (`/deals`)

**Layout**: Grid layout with featured deals and promo cards

**Components**:
- `DealsBanner`: Hero section with current best offer
- `PromoCard`: Individual promo code card with copy button
- `NewsletterSignup`: Email signup for exclusive deals
- `DealsFilter`: Filter by status (active/expired/upcoming)

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  Special Offers & Deals                         │
│  [Featured Deal Banner]                         │
├─────────────────────────────────────────────────┤
│  Active Deals                                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │ 20% OFF  │ │ $50 OFF  │ │ FREE SPA │         │
│  │ SUMMER20 │ │ WELCOME  │ │ ROMANCE  │         │
│  │ Valid:   │ │ Valid:   │ │ Valid:   │         │
│  │ Mar-Jun  │ │ All Year │ │ Feb-Mar  │         │
│  │ [Copy]   │ │ [Copy]   │ │ [Copy]   │         │
│  └──────────┘ └──────────┘ └──────────┘         │
│  Upcoming Deals                                 │
│  ┌──────────┐ ┌──────────┐                      │
│  │ 30% OFF  │ │ BOGO     │                      │
│  │ FALL30   │ │ FRIENDS  │                      │
│  │ Starts:  │ │ Starts:  │                      │
│  │ Sep 1    │ │ Oct 15   │                      │
│  └──────────┘ └──────────┘                      │
│  ┌───────────────────────────────────────────┐  │
│  │ Get Exclusive Deals                       │  │
│  │ [Email Input] [Subscribe]                 │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

**State Management**:
- Filter state for deal status
- Clipboard API for copy functionality
- Toast notification on copy success

**Animations**:
- Card entrance stagger
- Copy button success animation
- Yellow highlight pulse on discount


### 6. Search Results Page (`/search`)

**Layout**: Sidebar + main content grid layout

**Components**:
- `SearchHeader`: Display search criteria with edit button
- `FilterSidebar`: Price range, room type, amenities filters
- `ResultsGrid`: Grid of room cards with results
- `SortDropdown`: Sort by price, popularity, rating
- `NoResultsState`: Empty state with suggestions

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  Search: Mar 15-18 | 2 Adults    [Edit Search] │
├──────────────┬──────────────────────────────────┤
│  Filters     │  Sort by: [Price ▾]   12 rooms  │
│  ─────────   │  ┌──────────┐ ┌──────────┐      │
│  Price Range │  │ [Room 1] │ │ [Room 2] │      │
│  [$-$$$$$]   │  │ $299/nt  │ │ $499/nt  │      │
│              │  │ [Select] │ │ [Select] │      │
│  Room Type   │  └──────────┘ └──────────┘      │
│  ☐ Deluxe    │  ┌──────────┐ ┌──────────┐      │
│  ☑ Suite     │  │ [Room 3] │ │ [Room 4] │      │
│  ☐ Villa     │  │ $749/nt  │ │ $1199/nt │      │
│              │  │ [Select] │ │ [Select] │      │
│  Meal Plan   │  └──────────┘ └──────────┘      │
│  ☐ Breakfast │                                  │
│  ☐ Half Board│                                  │
│              │                                  │ates


### 7. Calendar View (`/calendar`)

**Layout**: Full-width calendar grid with price trend chart

**Components**:
- `CalendarGrid`: Monthly calendar with daily rates
- `DateCell`: Individual date cell with rate and availability
- `PriceTrendChart`: Line chart showing price trends
- `MonthNavigator`: Previous/next month buttons
- `FlexibleDatesToggle`: Toggle for flexible date search

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  March 2026                    [< Prev] [Next >]│
│  ☐ Flexible Dates                               │
├─────────────────────────────────────────────────┤
│  Sun   Mon   Tue   Wed   Thu   Fri   Sat       │
│  ─────────────────────────────────────────────  │
│  1     2     3     4     5     6     7          │
│  $299  $299  $299  $299  $349  $349  $349      │
│  ✓     ✓     ✓     ✓     ✓     ✓     ✓         │
│                                                  │
│  8     9     10    11    12    13    14         │
│  $349  $299  $279  $279  $279  $349  $349      │
│  ✓     ✓     ⭐    ⭐    ⭐    ✓     ✓         │
│                                                  │
│  15    16    17    18    19    20    21         │
│  $349``

**State Management**:
- Current month state
- Selected date range
- Hover state for date cells
- Flexible dates toggle

**Animations**:
- Month transition slide
- Date cell hover scale
- Chart line draw animation


### 8. FAQ/Help Center (`/help`)

**Layout**: Tabbed layout with search and accordion

**Components**:
- `HelpSearchBar`: Search input with instant filtering
- `CategoryTabs`: Tabs for Booking, Payment, Cancellation, Check-in
- `FAQAccordion`: Expandable Q&A items
- `ContactSupportButton`: CTA to reach support
- `LiveChatTrigger`: Floating chat button

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  How can we help you?                           │
│  [Search: Type your question...]                │
├─────────────────────────────────────────────────┤
│  [Booking] [Payment] [Cancellation] [Check-in]  │
├─────────────────────────────────────────────────┤
│  Popular Questions                              │
│  ┌───────────────────────────────────────────┐  │
│  │ ▶ What is your cancellation policy?      │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ ▼ How do I modify my booking?            │  │
│  │   You can modify your booking up to...   │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ ▶ What payment methods do you accept?    │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ ▶ What time is check-in?                 │  │
│  └───────────────────────────────────────────┘  │
│                                                  │
│  Still need help?                               │
│  [Contact Support] [Live Chat]                  │
│                                                  │
│  [💬 Live Chat] ← Floating button               │
└─────────────────────────────────────────────────┘
```

**State Management**:
- Active category tab
- Search query state
- Expanded accordion items
- Filtered FAQ results

**Animations**:
- Accordion expand/collapse
- Search results fade in
- Tab transition slide


### 9. Reviews & Ratings Page (`/reviews`)

**Layout**: Rating summary + filtered review list

**Components**:
- `RatingOverview`: Overall rating with star display
- `RatingBreakdown`: Bar chart of rating distribution
- `ReviewFilters`: Filter by rating, date, traveler type
- `ReviewCard`: Individual review with guest info and response
- `WriteReviewButton`: CTA for past guests
- `ReviewPagination`: Page navigation

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  Guest Reviews                                  │
├─────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────┐  │
│  │ Overall Rating: 4.8 ⭐⭐⭐⭐⭐           │  │
│  │ Based on 2,847 reviews                    │  │
│  │                                           │  │
│  │ 5 ⭐ ████████████████████ 85%            │  │
│  │ 4 ⭐ ████ 10%                            │  │
│  │ 3 ⭐ ██ 3%                               │  │
│  │ 2 ⭐ █ 1%                                │  │
│  │ 1 ⭐ █ 1%                                │  │
│  └───────────────────────────────────────────┘  │
│                                         ────────┐  │
│  │ Sarah M. 🇺🇸 | ⭐⭐⭐⭐⭐ | 2 weeks ago  │  │
│  │ ✓ Verified Booking                        │  │
│  │ Absolutely breathtaking. The overwater... │  │
│  │                                           │  │
│  │ Hotel Response:                           │  │
│  │ Thank you Sarah! We're thrilled...        │  │
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │ James L. 🇬🇧 | ⭐⭐⭐⭐⭐ | 1 month ago │  │
│  │ ✓ Verified Booking                        │  │
│  │ Best hotel experience we've ever had...   │  │
│  └───────────────────────────────────────────┘  │
│                                                  │
│  [1] [2] [3] ... [95] [Next]                    │
│                                                  │
│  [Write a Review]                               │
└─────────────────────────────────────────────────┘
```

**State Management**:
- Filter state (rating, date, type)
- Pagination state
- Filtered reviews array
- Sort order

**Animations**:
- Rating bars animate on load
- Review cards fade in
- Filter transitions


### 10. Gift Voucher Purchase (`/gift-voucher`)

**Layout**: Two-column layout with form and preview

**Components**:
- `AmountSelector`: Preset amounts + custom input
- `RecipientForm`: Recipient name and email fields
- `PersonalMessageInput`: Text area for custom message
- `DeliveryMethodSelector`: Email vs physical delivery
- `VoucherPreview`: Live preview of voucher design
- `PaymentSection`: Payment form

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  Gift a Stay at Grand Hotel Paradise            │
├──────────────────────┬──────────────────────────┤
│  Select Amount       │  Voucher Preview         │
│  [$100] [$250] [$500]│  ┌────────────────────┐  │
│  [$1000] [Custom]    │  │ 🎁 Gift Voucher    │  │
│                      │  │                    │  │
│  Recipient Details   │  │ $500               │  │
│  Name: [Input]       │  │                    │  │
│  Email: [Input]      │  │ To: [Name]         │  │
│                      │  │ From: [Your Name]  │  │
│  Personal Message    │  │                    │  │
│  [Text Area]         │  │ [Message]          │  │
│                      │  │                    │  │
│  Delivery Method     │  │ Valid until:       │  │
│  ○ Email (Instant)   │  │ Dec 31, 2026       │  │
│  ○ Physical Mail     │  │                    │  │
│                      │  │ Code: GV-2026-XXX  │  │
│  Your Details        │  └────────────────────┘  │
│  Name: [Input]       │                          │
│  Email: [Input]      │                          │
│                      │                          │
│  Payment             │                          │
│  [Card Details]      │                          │
│                      │                          │
│  [Purchase Voucher]  │                          │
└──────────────────────┴──────────────────────────┘
```

**State Management**:
- Form state for all inputs
- Live preview updates
- Validation state
- Payment processing state

**Animations**:
- Amount button selection
- Preview card updates
- Form validation feedback


### 11. Group Booking Request (`/group-booking`)

**Layout**: Multi-step form with progress indicator and summary sidebar

**Components**:
- `ProgressIndicator`: Step indicator (1/4, 2/4, etc.)
- `GroupBookingForm`: Multi-step form fields
- `SummaryPanel`: Sticky sidebar with entered information
- `EventTypeSelector`: Dropdown for event type
- `RoomRequirementsInput`: Number and types of rooms needed
- `SubmitButton`: Request quote CTA

**UI Structure**:
```
┌─────────────────────────────────────────────────┐
│  Group Booking Request                          │
│  ● ○ ○ ○  Step 1 of 4: Group Details           │
├──────────────────────┬──────────────────────────┤
│  Group Size          │  Summary                 │
│  [50] guests         │  ┌────────────────────┐  │
│                      │  │ Group Size: 50     │  │
│  Event Type          │  │ Event: Wedding     │  │
│  [Wedding ▾]         │  │ Dates: Mar 15-18   │  │
│                      │  │ Rooms: 20          │  │
│  Check-in Date       │  │                    │  │
│  [Mar 15, 2026]      │  │ Contact:           │  │
│                      │  │ [Pending]          │  │
│  Check-out Date      │  └────────────────────┘  │
│  [Mar 18, 2026]      │                          │
│                      │                          │
│  [Next: Room Details]│                          │
│                      │                          │
│  ─────────────────── │                          │
│  Step 2: Room Details│                          │
│  Number of Rooms     │                          │
│  [20] rooms          │                          │
│                      │                          │
│  Room Types Needed   │                          │
│  ☑ Deluxe (10)       │                          │
│  ☑ Suite (8)         │                          │
│  ☑ Villa (2)         │                          │
│                      │                          │
│  [Back] [Next]       │                          │
└──────────────────────┴──────────────────────────┘
```

**State Management**:
- Multi-step form state
- Current step tracking
- Form validation per step
- Summary data aggregation

**Animations**:
- Step transitions slide
- Progress indicator fill
- Summary updates


### 12. Booking Confirmation Page (`/confirmation/[bookingId]`)

**Status**: Already implemented

**Location**: `booking-engine/src/app/confirmation/[bookingId]/page.tsx`

**Features**:
- Success animation with checkmark
- Booking reference display
- Hotel and booking details
- Download voucher button
- Add to calendar button
- "What's Next" section with pre-arrival tips


## Component Library

### Shared Components

All screens will use these shared components for consistency:

**Layout Components**:
- `Navbar`: Top navigation (existing)
- `Footer`: Bottom footer (existing)
- `PageContainer`: Max-width wrapper with padding
- `SectionHeader`: Consistent section titles

**UI Components**:
- `Button`: Primary, secondary, outline variants with arrow icons
- `Card`: Base card component with shadow and radius
- `Badge`: Status badges (confirmed, cancelled, etc.)
- `Tag`: Small labels with background color
- `Input`: Form input with validation states
- `Dropdown`: Select dropdown with chevron
- `Checkbox`: Styled checkbox
- `Radio`: Styled radio button
- `Accordion`: Expandable content sections
- `Modal`: Overlay modal with backdrop
- `Toast`: Notification toast messages
- `Skeleton`: Loading skeleton placeholders
- `Pagination`: Page navigation controls

**Animation Utilities**:
- `FadeIn`: Fade in animation wrapper
- `SlideIn`: Slide in animation wrapper
- `Stagger`: Staggered children animation
- `PageTransition`: Page-level transition wrapper


## Responsive Design Strategy

### Breakpoints

```css
/* Mobile: 320px - 767px */
/* Tablet: 768px - 1023px */
/* Desktop: 1024px+ */
```

### Mobile Adaptations

**My Account Dashboard**:
- Stack sidebar navigation horizontally as tabs
- Single column layout for booking cards

**Booking Details/Voucher**:
- Maintain single column (already mobile-friendly)
- Reduce padding and font sizes
- Stack action buttons vertically

**Cancellation Flow**:
- Single column (already mobile-friendly)
- Larger touch targets for buttons

**Room Comparison**:
- Horizontal scroll for table
- Sticky first column (feature names)
- Reduce to 2 rooms max on mobile

**Promo/Deals**:
- Single column grid
- Full-width promo cards

**Search Results**:
- Convert sidebar to modal overlay
- Filter button triggers modal
- Single column results grid

**Calendar View**:
- Reduce calendar to show 1 week at a time
- Swipe navigation between weeks
- Larger date cells for touch

**FAQ/Help**:
- Stack tabs horizontally with scroll
- Full-width accordion items

**Reviews**:
- Single column layout
- Reduce rating breakdown size
- Stack filters vertically

**Gift Voucher**:
- Stack form and preview vertically
- Preview appears below form

**Group Booking**:
- Hide summary sidebar
- Show summary as expandable section
- Full-width form steps


## Animation Specifications

### Page Transitions

All page transitions use Framer Motion with consistent timing:

```typescript
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

const pageTransition = {
  duration: 0.2,
  ease: "easeInOut"
};
```

### Component Animations

**Card Entrance**:
- Stagger delay: 50ms between cards
- Fade in + slide up
- Duration: 200ms

**Button Hover**:
- Scale: 1.02
- Duration: 150ms
- Ease: easeOut

**Accordion Expand**:
- Height: auto
- Duration: 200ms
- Ease: easeInOut

**Modal Open**:
- Backdrop fade: 200ms
- Content scale: 0.95 → 1.0
- Duration: 250ms

**Toast Notification**:
- Slide in from top
- Duration: 300ms
- Auto-dismiss: 3000ms

**Loading Skeleton**:
- Pulse animation
- Duration: 1500ms
- Infinite loop


## Implementation Phases

### Phase 1: Essential Screens (Priority: High)

1. **My Account Dashboard** (`/account`)
   - Components: 5 new components
   - Estimated effort: Medium
   - Dependencies: Mock booking data

2. **Booking Details/Voucher** (`/bookings/[bookingId]`)
   - Components: 6 new components
   - Estimated effort: Medium
   - Dependencies: Mock booking data, QR code generation

3. **Cancellation Flow** (`/bookings/[bookingId]/cancel`)
   - Components: 5 new components
   - Estimated effort: Small
   - Dependencies: Booking data, refund calculation logic

### Phase 2: Conversion Optimization (Priority: High)

4. **Room Comparison Tool** (`/compare`)
   - Components: 4 new components
   - Estimated effort: Medium
   - Dependencies: Existing room data

5. **Promo Code/Deals** (`/deals`)
   - Components: 3 new components
   - Estimated effort: Small
   - Dependencies: Mock promo data

6. **Search Results** (`/search`)
   - Components: 5 new components
   - Estimated effort: Medium
   - Dependencies: Existing room data, filter logic

### Phase 3: Enhanced Experience (Priority: Medium)

7. **Calendar View** (`/calendar`)
   - Components: 4 new components
   - Estimated effort: Large
   - Dependencies: Calendar rate data, chart library

8. **FAQ/Help Center** (`/help`)
   - Components: 4 new components
   - Estimated effort: Small
   - Dependencies: Mock FAQ data

9. **Reviews & Ratings** (`/reviews`)
   - Components: 4 new components
   - Estimated effort: Medium
   - Dependencies: Existing review data

### Phase 4: Advanced Features (Priority: Low)

10. **Gift Voucher** (`/gift-voucher`)
    - Components: 5 new components
    - Estimated effort: Medium
    - Dependencies: Mock voucher data

11. **Group Booking** (`/group-booking`)
    - Components: 4 new components
    - Estimated effort: Medium
    - Dependencies: Multi-step form logic


## Testing Strategy

### Visual Testing

- Screenshot comparison for each screen at 3 breakpoints (mobile, tablet, desktop)
- Verify design system consistency (colors, typography, spacing)
- Check animation smoothness and timing
- Validate hover and focus states

### Functional Testing

- Navigation between all screens
- Form validation and submission
- Filter and sort functionality
- Modal open/close behavior
- Responsive layout at various screen sizes
- Browser compatibility (Chrome, Firefox, Safari, Edge)

### Accessibility Testing

- Keyboard navigation
- Screen reader compatibility
- Color contrast ratios (WCAG AA minimum)
- Focus indicators
- ARIA labels and roles
- Touch target sizes (minimum 40px)

### Performance Testing

- Page load times
- Animation frame rates (target 60fps)
- Image optimization
- Bundle size monitoring


## Technical Considerations

### Mock Data Generation

Create realistic mock data for:
- 10-15 sample bookings with various statuses
- 20+ promo codes (active, expired, upcoming)
- 50+ FAQ items across 4 categories
- 100+ reviews with ratings distribution
- Calendar rates for 12 months
- Guest preferences and profile data
- Gift voucher templates
- Group booking event types

### State Management

- Extend BookingContext for new features if needed
- Use local component state for UI-only state
- Consider URL state for filters and pagination
- Session storage for form progress (group booking)

### Code Organization

```
src/
├── app/
│   ├── account/
│   │   └── page.tsx
│   ├── bookings/
│   │   ├── [bookingId]/
│   │   │   ├── page.tsx
│   │   │   └── cancel/
│   │   │       └── page.tsx
│   ├── compare/
│   │   └── page.tsx
│   ├── deals/
│   │   └── page.tsx
│   ├── search/
│   │   └── page.tsx
│   ├── calendar/
│   │   └── page.tsx
│   ├── help/
│   │   └── page.tsx
│   ├── reviews/
│   │   └── page.tsx
│   ├── gift-voucher/
│   │   └── page.tsx
│   └── group-booking/
│       └── page.tsx
├── components/
│   ├── account/
│   ├── booking/
│   ├── comparison/
│   ├── deals/
│   ├── search/
│   ├── calendar/
│   ├── help/
│   ├── reviews/
│   ├── gift/
│   ├── group/
│   └── shared/
└── lib/
    ├── mock-data.ts (extend)
    ├── booking-context.tsx (extend if needed)
    └── utils.ts (helper functions)
```

### Performance Optimization

- Lazy load components not in viewport
- Optimize images with Next.js Image component
- Memoize expensive calculations
- Debounce search and filter inputs
- Virtual scrolling for long lists (reviews, calendar)
- Code splitting by route


## Design Decisions & Rationale

### Why These Screens?

The 12 concept screens were chosen to demonstrate a complete booking journey:
- **Pre-booking**: Search, compare, calendar, deals, reviews
- **Booking**: Room selection (existing), checkout (existing)
- **Post-booking**: Confirmation, account, voucher, cancellation
- **Special features**: Gift vouchers, group bookings, help center

### Design System Consistency

All screens follow the Cloudbeds-inspired design system to maintain:
- Visual coherence across the entire application
- Professional, premium hospitality feel
- Warm, approachable user experience
- High accessibility standards

### Component Reuse

Maximizing reuse of existing components:
- Reduces development time
- Ensures consistency
- Simplifies maintenance
- Leverages proven patterns

### Mock Data Approach

Using comprehensive mock data allows:
- Rapid prototyping without backend dependencies
- Realistic user experience demonstration
- Easy iteration on UI/UX
- Clear data structure documentation for future API integration

### Animation Philosophy

Subtle, purposeful animations:
- Enhance user experience without distraction
- Provide feedback for user actions
- Guide attention to important elements
- Maintain 60fps performance

### Responsive Strategy

Mobile-first approach with progressive enhancement:
- Ensures usability on all devices
- Touch-friendly interactions
- Optimized for small screens first
- Enhanced features for larger screens


## Appendix

### Color Palette Reference

```css
/* From design.md */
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

### Typography Scale

```css
--text-xs: 13px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 24px;
--text-2xl: 32px;
--text-3xl: 48px;
--text-hero: 68px;
```

### Spacing Scale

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

### Border Radius Scale

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-2xl: 20px;
--radius-pill: 9999px;
--radius-circle: 50%;
```

### Shadow Scale

```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.10);
--shadow-float: 0 2px 8px rgba(0, 0, 0, 0.15);
```

### Transition Timing

```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
```

---

**Document Version**: 1.0  
**Last Updated**: March 5, 2026  
**Status**: Ready for Implementation
