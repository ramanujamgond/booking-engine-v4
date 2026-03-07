# Booking Engine Setup - Visual Architecture & Data Model Validation

**Last Updated:** March 7, 2026  
**Status:** Cross-validated with HotelKite-X repository schemas

This document explains how the booking engine setup is organized within HotelKite-X, showing where all booking engine configuration and management features sit, with accurate backend model references.

---

## 🔍 Cross-Validation Summary

**Repository:** bookingjini-tech/hotelkite-x (dev branch)  
**Schemas Analyzed:**
- `prisma/schema/booking-engine.prisma` - Booking engine-specific models
- `prisma/schema/core.prisma` - Core property, room, rate plan models
- `prisma/schema/reservation.prisma` - Reservation and package models
- `prisma/schema/places.prisma` - Place information models
- `prisma/schema/cm.prisma` - Channel manager models

**Key Findings:**
1. ✅ `NearbyLocation` (core.prisma) - Managed in Setup module for nearby locations
2. ✅ `Place` (places.prisma) - Rich place information with media and contacts
3. ✅ `Location` (booking-engine.prisma) - Booking engine-specific location display
4. ✅ `Package` (core.prisma) - Package model is in core schema, NOT reservation schema
5. ✅ `ExperienceBooking` (reservation.prisma) - Experience bookings with time slots
6. ✅ All booking engine models validated against actual schema

---

## 🏗️ HotelKite-X Platform Structure

```
HotelKite-X Platform (Admin/Staff Interface)
│
├── 📊 Dashboard
├── 🏨 Property Management
├── 🛏️ Room Management
├── 💰 Rate & Availability (Channel Manager)
├── 📅 Reservations
├── 👥 Front Office (FOM)
├── 📞 CRM & Contacts
│
└── 🌐 BOOKING ENGINE (New Module)
    │
    ├── 🎨 Appearance & Branding
    │   ├── Theme Customization
    │   ├── Color Palette
    │   ├── Logo & Favicon
    │   ├── Banner Management
    │   └── Device Preview (Desktop/Tablet/Mobile)
    │
    ├── ⚙️ Settings & Configuration
    │   ├── General Settings
    │   ├── URL & Domain Settings
    │   ├── Language & Currency
    │   ├── Date/Time Format
    │   ├── Booking Flow Options
    │   └── Additional Charges
    │
    ├── 💳 Payment Configuration
    │   ├── Payment Gateway Selection (20+ gateways)
    │   ├── Payment Methods (Prepaid/Partial/Pay at Hotel)
    │   ├── Gateway Credentials
    │   └── Payment Testing
    │
    ├── 🎟️ Coupons & Promotions
    │   ├── Create Coupon
    │   ├── Coupon List (Active/Upcoming/Expired)
    │   ├── Discount Rules
    │   ├── Room Type Restrictions
    │   ├── Blackout Dates
    │   └── Coupon Analytics
    │
    ├── 🎁 Promotions Management
    │   ├── Create Promotion
    │   ├── Promotion Scheduling
    │   ├── Conflict Detection
    │   ├── Promotion Preview
    │   └── Promotion List
    │
    ├── 🔔 Notification Popups
    │   ├── Create Popup
    │   ├── Popup Scheduling
    │   ├── Target Audience
    │   └── Popup Analytics
    │
    ├── 📦 Package Management
    │   ├── Create Package
    │   ├── Package Pricing
    │   ├── Package Inclusions
    │   ├── Package Availability
    │   └── Package Bookings List
    │
    ├── 🎭 Experience Management
    │   ├── Create Experience
    │   ├── Experience Categories
    │   ├── Time Slot Management
    │   ├── Special Pricing by Date
    │   └── Experience Bookings Calendar
    │
    ├── 🎫 Gift Voucher Management
    │   ├── Voucher Templates
    │   ├── Voucher Sales Report
    │   ├── Redemption Tracking
    │   └── Voucher Settings
    │
    ├── 🚌 Transportation Services
    │   ├── Service Setup (Shuttle/Van/Transfer)
    │   ├── Route Management
    │   ├── Schedule Configuration
    │   ├── Pricing Setup
    │   └── Booking Management
    │
    ├── ↩️ Refund Rules & Policies
    │   ├── Create Refund Policy
    │   ├── Refund Calculator Preview
    │   ├── Rate Plan Assignment
    │   └── Policy Templates
    │
    ├── 🔌 Plugin Integrations
    │   ├── Analytics (Google Analytics, etc.)
    │   ├── Marketing Tools
    │   ├── Chat Widgets
    │   └── Third-party Services
    │
    ├── 🧩 Widgets & Embeds
    │   ├── Instant Booking Widget
    │   ├── Widget Customization
    │   ├── Embed Code Generator
    │   ├── Widget Preview
    │   └── Widget Test Mode
    │
    ├── 📍 Places & Attractions
    │   ├── Add Nearby Place
    │   ├── Place Categories
    │   ├── Place Media Gallery
    │   └── Distance Information
    │
    ├── 📊 Analytics & Reports
    │   ├── Visitor Tracking
    │   ├── Conversion Reports
    │   ├── Booking Analytics
    │   ├── Revenue Reports
    │   └── Funnel Analysis
    │
    └── ❓ Help & FAQs
        ├── FAQ Management
        ├── Category Organization
        └── Content Editor
```

---

## 🎯 Navigation Structure in HotelKite-X

### Main Sidebar Menu

```
HotelKite-X
│
├── Dashboard
├── Property
├── Rooms
├── Rates & Availability
├── Reservations
├── Front Office
├── CRM
│
├── 🌐 Booking Engine ← NEW MODULE
│   │
│   ├── 🎨 Appearance
│   │   ├── Theme Settings
│   │   ├── Banners
│   │   └── Preview
│   │
│   ├── ⚙️ Configuration
│   │   ├── General Settings
│   │   ├── Payment Gateways
│   │   └── Additional Charges
│   │
│   ├── 🎟️ Marketing
│   │   ├── Coupons
│   │   ├── Promotions
│   │   └── Notification Popups
│   │
│   ├── 📦 Products
│   │   ├── Packages
│   │   ├── Experiences
│   │   ├── Gift Vouchers
│   │   └── Transportation
│   │
│   ├── 📋 Policies
│   │   ├── Refund Rules
│   │   └── Cancellation Policies
│   │
│   ├── 🔌 Integrations
│   │   ├── Plugins
│   │   ├── Widgets
│   │   └── Analytics
│   │
│   ├── 📍 Content
│   │   ├── Places & Attractions
│   │   └── FAQs
│   │
│   └── 📊 Analytics
│       ├── Visitor Tracking
│       ├── Conversion Reports
│       └── Revenue Reports
│
├── Housekeeping
├── Reports
└── Settings
```

---

## 📱 Detailed Screen Layouts

### 1. 🎨 Appearance & Branding

**Screen: Theme Customization**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Appearance > Theme Settings            │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Theme Template                                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                │
│  │ Modern   │ │ Classic  │ │ Minimal  │                │
│  │ [✓]      │ │ [ ]      │ │ [ ]      │                │
│  └──────────┘ └──────────┘ └──────────┘                │
│                                                          │
│  Color Palette                                           │
│  Primary Color:    [#2D6A4F] 🎨                         │
│  Background:       [#F5F0E8] 🎨                         │
│  Accent:           [#FFE44D] 🎨                         │
│  Text:             [#1A1A1A] 🎨                         │
│                                                          │
│  Branding                                                │
│  Logo:             [Upload] 📤  [Preview]               │
│  Favicon:          [Upload] 📤  [Preview]               │
│                                                          │
│  Device Preview                                          │
│  [Desktop] [Tablet] [Mobile]                            │
│  ┌────────────────────────────────────┐                 │
│  │                                    │                 │
│  │     Live Preview of Theme          │                 │
│  │                                    │                 │
│  └────────────────────────────────────┘                 │
│                                                          │
│  [Save Changes]  [Reset to Default]                     │
└─────────────────────────────────────────────────────────┘
```

**Screen: Banner Management**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Appearance > Banners                   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Add New Banner]                                      │
│                                                          │
│  Active Banners                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📷 Summer Sale Banner                              │ │
│  │ Position: Top | Schedule: Jun 1 - Aug 31          │ │
│  │ [Edit] [Disable] [Delete]                         │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📷 Holiday Special                                 │ │
│  │ Position: Hero | Schedule: Dec 15 - Jan 5         │ │
│  │ [Edit] [Disable] [Delete]                         │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

### 2. ⚙️ Settings & Configuration

**Screen: General Settings**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Configuration > General Settings       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Booking Engine URL                                      │
│  https://book.grandhotel.com                            │
│  [Custom Domain] [Test URL]                             │
│                                                          │
│  Default Settings                                        │
│  Default Language:     [English ▼]                      │
│  Default Currency:     [USD ▼]                          │
│  Date Format:          [MM/DD/YYYY ▼]                   │
│  Time Zone:            [America/New_York ▼]             │
│                                                          │
│  Booking Flow Options                                    │
│  ☑ Enable guest checkout (no registration)             │
│  ☑ Show OTA price comparison                           │
│  ☑ Enable room comparison tool                         │
│  ☑ Show social proof notifications                     │
│  ☑ Enable AI concierge                                 │
│                                                          │
│  Additional Charges                                      │
│  Convenience Fee:      [$5.00] per booking              │
│  Service Charge:       [2%] of total                    │
│                                                          │
│  [Save Settings]                                         │
└─────────────────────────────────────────────────────────┘
```

**Screen: Payment Gateway Configuration**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Configuration > Payment Gateways       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Add Payment Gateway]                                 │
│                                                          │
│  Active Gateways                                         │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 💳 Stripe                              [Enabled ✓] │ │
│  │ API Key: sk_live_***************                   │ │
│  │ [Edit] [Test] [Disable]                           │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 💳 Razorpay                            [Enabled ✓] │ │
│  │ Key ID: rzp_live_***************                   │ │
│  │ [Edit] [Test] [Disable]                           │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Available Gateways (20+)                                │
│  [PayU] [Paytm] [CCAvenue] [HDFC] [Axis] [More...]     │
│                                                          │
│  Payment Methods                                         │
│  ☑ Prepaid (full payment)                               │
│  ☑ Partial payment (deposit + balance at hotel)        │
│  ☑ Pay at hotel (no online payment)                    │
│  ☑ Bank transfer                                        │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

### 3. 🎟️ Marketing (Coupons & Promotions)

**Screen: Coupon Management**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Marketing > Coupons                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Create New Coupon]                                   │
│                                                          │
│  Filters: [Active ▼] [All Types ▼] [Search...]         │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🎟️ SUMMER25                           [Active 🟢] │ │
│  │ 25% off | Valid: Jun 1 - Aug 31                   │ │
│  │ Used: 45/100 | Revenue Impact: $12,450            │ │
│  │ [Edit] [Duplicate] [Disable] [Analytics]          │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🎟️ WELCOME15                          [Active 🟢] │ │
│  │ 15% off first booking | Valid: Always              │ │
│  │ Used: 234/∞ | Revenue Impact: $28,900             │ │
│  │ [Edit] [Duplicate] [Disable] [Analytics]          │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Screen: Create/Edit Coupon**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Marketing > Create Coupon              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Coupon Code:          [SUMMER25]                       │
│  Coupon Type:          [Public ▼]                       │
│                                                          │
│  Discount                                                │
│  Type:                 [Percentage ▼]                   │
│  Value:                [25] %                           │
│                                                          │
│  Validity Period                                         │
│  Start Date:           [06/01/2026] 📅                  │
│  End Date:             [08/31/2026] 📅                  │
│                                                          │
│  Usage Limits                                            │
│  Max Uses:             [100] (leave blank for unlimited)│
│  Per User Limit:       [1]                              │
│  Min Booking Value:    [$200]                           │
│                                                          │
│  Restrictions                                            │
│  Room Types:           [☑ Deluxe] [☑ Premium] [☐ Suite]│
│  Blackout Dates:       [+ Add Date Range]               │
│                                                          │
│  [Save Coupon]  [Save & Create Another]  [Cancel]       │
└─────────────────────────────────────────────────────────┘
```

**Screen: Promotions Management**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Marketing > Promotions                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Create New Promotion]                                │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🎉 Early Bird Special                 [Active 🟢] │ │
│  │ Book 30 days in advance, save 20%                 │ │
│  │ Schedule: Always active                            │ │
│  │ Impressions: 12,450 | Conversions: 234            │ │
│  │ [Edit] [Preview] [Pause] [Analytics]              │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🎉 Weekend Getaway                    [Scheduled] │ │
│  │ Stay 2 nights, get 3rd night free                 │ │
│  │ Schedule: Fri-Sun only                             │ │
│  │ [Edit] [Preview] [Activate] [Delete]              │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

### 4. 📦 Products (Packages, Experiences, etc.)

**Screen: Package Management**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Products > Packages                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Create New Package]                                  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📦 Romantic Escape                    [Active 🟢] │ │
│  │ 3 nights | $4,299                                  │ │
│  │ Inclusions: Room + Breakfast + Spa + Dinner       │ │
│  │ Bookings: 45 | Revenue: $193,455                  │ │
│  │ [Edit] [Duplicate] [Disable] [View Bookings]      │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📦 Family Fun Week                    [Active 🟢] │ │
│  │ 7 nights | $6,499                                  │ │
│  │ Inclusions: 2 Rooms + All Meals + Kids Activities │ │
│  │ Bookings: 23 | Revenue: $149,477                  │ │
│  │ [Edit] [Duplicate] [Disable] [View Bookings]      │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Screen: Experience Management**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Products > Experiences                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Create New Experience]                               │
│                                                          │
│  Categories: [All ▼] [Wellness] [Adventure] [Dining]   │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🧘 Sunrise Yoga on Beach             [Active 🟢] │ │
│  │ Category: Wellness | Duration: 60 min              │ │
│  │ Price: $45/person | Capacity: 15                   │ │
│  │ Time Slots: 6:00 AM, 7:00 AM                       │ │
│  │ Bookings Today: 8/15                               │ │
│  │ [Edit] [Calendar] [Special Pricing] [Disable]     │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🍽️ Underwater Dining                 [Active 🟢] │ │
│  │ Category: Dining | Duration: 120 min               │ │
│  │ Price: $350/person | Capacity: 20                  │ │
│  │ Time Slots: 7:00 PM, 9:00 PM                       │ │
│  │ Bookings Today: 12/20                              │ │
│  │ [Edit] [Calendar] [Special Pricing] [Disable]     │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Screen: Transportation Services**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Products > Transportation              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Add New Service]                                     │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🚌 Airport Shuttle Bus                [Active 🟢] │ │
│  │ Type: Scheduled Shuttle | Capacity: 25 seats       │ │
│  │ Route: Hotel ↔ Airport (45 min)                   │ │
│  │ Schedule: Every 2 hours (6 AM - 10 PM)             │ │
│  │ Price: $15/person                                  │ │
│  │ Today's Bookings: 34/150                           │ │
│  │ [Edit] [Routes] [Schedule] [Bookings]             │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 🚐 Private Van Service                [Active 🟢] │ │
│  │ Type: On-Demand | Capacity: 8 seats                │ │
│  │ Price: $200/day (with driver)                      │ │
│  │ Available: 3 vans                                  │ │
│  │ Today's Bookings: 2/3                              │ │
│  │ [Edit] [Availability] [Bookings]                  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

### 5. 📋 Policies (Refund Rules)

**Screen: Refund Rules Management**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Policies > Refund Rules                │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [+ Create New Refund Policy]                            │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📋 Flexible Cancellation              [Active 🟢] │ │
│  │ • Free cancellation up to 7 days before check-in  │ │
│  │ • 50% refund 3-7 days before                       │ │
│  │ • No refund within 3 days                          │ │
│  │ Assigned to: 12 rate plans                         │ │
│  │ [Edit] [Duplicate] [Assign Rate Plans] [Disable]  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📋 Non-Refundable                     [Active 🟢] │ │
│  │ • No refund on cancellation                        │ │
│  │ • No modification allowed                          │ │
│  │ Assigned to: 5 rate plans                          │ │
│  │ [Edit] [Duplicate] [Assign Rate Plans] [Disable]  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Refund Calculator Preview                               │
│  [Test with Sample Booking]                             │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

### 6. 🔌 Integrations

**Screen: Plugin Integrations**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Integrations > Plugins                 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Active Integrations                                     │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 📊 Google Analytics                   [Enabled ✓] │ │
│  │ Tracking ID: UA-XXXXXXXXX-X                        │ │
│  │ [Configure] [Test] [Disable]                       │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ 💬 Intercom Chat                      [Enabled ✓] │ │
│  │ App ID: abc123xyz                                  │ │
│  │ [Configure] [Test] [Disable]                       │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Available Plugins                                       │
│  [+ Facebook Pixel] [+ Hotjar] [+ Mailchimp]           │
│  [+ Zapier] [+ Segment] [+ More...]                    │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Screen: Instant Booking Widget**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Integrations > Instant Booking Widget  │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Widget Status: [Enabled ✓]                             │
│                                                          │
│  Widget Customization                                    │
│  Widget Type:          [Floating Button ▼]              │
│  Position:             [Bottom Right ▼]                 │
│  Primary Color:        [#2D6A4F] 🎨                     │
│  Button Text:          [Book Now]                       │
│                                                          │
│  Widget Preview                                          │
│  [Desktop] [Tablet] [Mobile]                            │
│  ┌────────────────────────────────────┐                 │
│  │                                    │                 │
│  │     Your Website Preview           │                 │
│  │                                    │                 │
│  │                    [Book Now 🏨]   │                 │
│  └────────────────────────────────────┘                 │
│                                                          │
│  Embed Code                                              │
│  ┌────────────────────────────────────────────────────┐ │
│  │ <script src="https://book.grandhotel.com/widget.js"│ │
│  │   data-property="12345"></script>                  │ │
│  │ [Copy Code] 📋                                     │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  [Test Widget] [Save Changes]                           │
└─────────────────────────────────────────────────────────┘
```

---

### 7. 📊 Analytics & Reports

**Screen: Booking Engine Analytics**
```
┌─────────────────────────────────────────────────────────┐
│ Booking Engine > Analytics > Dashboard                  │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Date Range: [Last 30 Days ▼]  [Custom Range]          │
│                                                          │
│  Key Metrics                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Visitors │ │ Bookings │ │ Revenue  │ │ Conv Rate│  │
│  │ 12,450   │ │   234    │ │ $145,600 │ │  1.88%   │  │
│  │ +12% ↑   │ │ +8% ↑    │ │ +15% ↑   │ │ +0.3% ↑  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│                                                          │
│  Conversion Funnel                                       │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Visitors: 12,450 ████████████████████████ 100%    │ │
│  │ Search:    8,920 ████████████████ 71.6%           │ │
│  │ Rooms:     3,450 ████████ 27.7%                   │ │
│  │ Checkout:    567 ██ 4.6%                          │ │
│  │ Confirmed:   234 █ 1.9%                           │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  Traffic Sources                                         │
│  🔍 Organic Search: 45% | 💰 Paid Ads: 25%             │
│  🔗 Direct: 20% | 📱 Social: 10%                       │
│                                                          │
│  Top Performing                                


---

## 📊 Backend Data Architecture

### Core Setup Module (HotelKite-X Core)

**Managed in:** `src/apps/setup/`

**Models (core.prisma):**
- `Organization` - Hotel chain/brand management
- `Property` - Hotel property configuration
- `RoomType` - Room type definitions
- `Room` - Physical room details
- `RatePlan` - Rate plan configurations (EP, CP, MAP, AP, OTHER)
- `Building` - Building structure
- `Floor` - Floor management
- `Package` - Package definitions with components and pricing rules
- `AddOnService` - Add-on services (meals, activities, transport)
- `AddOnServiceInventory` - Inventory tracking for add-ons
- `NearbyLocation` - Nearby locations (airports, stations, tourist places, shopping centers)
- `Place` - Rich place information with descriptions
- `PlaceMedia` - Place images and videos
- `PlaceContact` - Place contact information
- `Policy` - Hotel policies (child, cancellation, terms, privacy, payment)
- `PropertyMedia` - Property images (logo, favicon, gallery)
- `Currency` - Multi-currency support
- `ExchangeRate` - Currency conversion rates
- `Timezone` - Timezone management
- `TaxTemplate` - Tax configuration templates
- `PropertyTaxMapping` - Property-specific tax mappings

**Models (cm.prisma - Channel Manager):**
- `Inventory` - Room availability per date
- `BaseRate` - Base pricing per room type per date
- `ChannelRate` - Channel-specific rates
- `Restriction` - MIN_LOS, MAX_LOS, STOP_SELL rules
- `ConnectedChannel` - Channel integrations

---

### Booking Engine Module

**Managed in:** `src/apps/booking-engine/`

**Models (booking-engine.prisma):**

#### Theme & Appearance
- `ThemeTemplate` - Theme templates (Default, Modern, Classic)
- `ThemeSetting` - Property-specific theme configuration (colors, branding)
- `Banner` - Promotional banners with display order

#### Configuration
- `BookingEngineUrlSetting` - Custom URLs and thank you pages
- `BookingEngineSetting` - General settings (advance booking days, cut-off time)
- `AdditionalCharge` - Service charges and fees
- `WebsiteWidget` - Embeddable booking widgets
- `InstantBookingWidgetSettings` - Instant booking widget configuration

#### Marketing & Promotions
- `BookingEngineCoupon` - Coupon codes with discount rules
- `BookingEngineCouponRoomType` - Room type restrictions for coupons
- `BookingEngineCouponBlackoutDate` - Blackout dates for coupons
- `BookingEngineCouponUsage` - Coupon usage tracking
- `NotificationPopup` - Promotional popups with scheduling

#### Policies & Rules
- `RefundRule` - Cancellation and refund policies with seasonal rules

#### Integrations
- `PluginIntegration` - Third-party plugins (Google Analytics, Facebook Pixel, etc.)

#### Location Display
- `Location` - Booking engine-specific location display with distance info
  - Types: AIRPORT, TRAIN_STATION, BUS_STATION, METRO_STATION, TOURIST_ATTRACTION, SHOPPING_CENTER, HOSPITAL, RESTAURANT, BEACH, PARK, MUSEUM, THEATER, STADIUM, UNIVERSITY, BUSINESS_DISTRICT, OTHER

#### Analytics
- `VisitorDetails` - Visitor tracking (IP, referrer, device type)
- `Notification` - Generic notification logging

---

### Reservation Module

**Models (reservation.prisma):**
- `Reservation` - Booking details and status
- `Payment` - Payment transactions (SALE, REFUND)
- `ReservationModificationLog` - Booking change history
- `ReservationDocument` - Vouchers and invoices
- `ReservationActivityLog` - Audit trail for all reservation events
- `NotificationLog` - Guest notifications (email, SMS, WhatsApp, push)
- `Channel` - Booking channels (OTA, DIRECT, GDS, TRAVELAGENCY)
- `GroupBlock` - Group booking blocks
- `GroupBlockRoom` - Room allocations for group blocks
- `WaitlistEntry` - Waitlist management
- `ExperienceBooking` - Experience packages with time slots
- `ExperienceSpecialPrice` - Special pricing for experiences by date
- `BookingSequence` - Booking ID sequence generation

---

### CRM Module

**Models (contacts.prisma):**
- `Contact` - Guest profile and information (B2C guests)
- `ContactDocument` - Guest documents (passport, ID)
- `BusinessDetails` - Corporate client information

**Missing Models (to be added):**
- `ContactAuth` - Authentication provider tracking
- `ContactOTP` - OTP generation and verification
- `ContactSession` - JWT session management
- `ContactPreference` - Communication and marketing preferences
- `ContactAccessibility` - Accessibility requirements
- `ContactRoomPreference` - Room preferences
- `ContactAmenityPreference` - In-room amenity preferences
- `ContactDietaryPreference` - Dietary restrictions

---

## 🔄 Data Flow: Setup vs Booking Engine

### What's in Setup Module (Read-Only for Booking Engine)

**Core Property Data:**
- Property details, amenities, policies
- Room types, physical rooms, buildings, floors
- Rate plans (meal plans)
- Packages and add-on services
- Nearby locations (NearbyLocation model)
- Place information (Place, PlaceMedia, PlaceContact models)
- Tax templates and mappings

**Channel Manager Data:**
- Inventory (room availability)
- Base rates and channel rates
- Restrictions (MIN_LOS, MAX_LOS, STOP_SELL)

**Booking Engine Queries This Data (Read-Only):**
- Availability check → Queries `Inventory` model
- Rate display → Queries `BaseRate`, `ChannelRate` models
- Room information → Queries `RoomType`, `Room` models
- Nearby places → Queries `NearbyLocation`, `Place` models
- Package display → Queries `Package` model
- Add-on display → Queries `AddOnService` model

---

### What's in Booking Engine Module (Managed by Booking Engine)

**Appearance & Branding:**
- Theme settings (colors, logos, banners)
- Widget configurations

**Marketing & Promotions:**
- Coupons and discount codes
- Notification popups
- Promotional campaigns

**Policies:**
- Refund rules (cancellation policies)

**Configuration:**
- URL settings
- Booking engine settings
- Additional charges

**Integrations:**
- Plugin integrations (analytics, chat, marketing tools)

**Location Display:**
- Booking engine-specific location display (Location model)
- Distance and travel time information

**Analytics:**
- Visitor tracking
- Conversion analytics

---

## 🎯 Key Architectural Principles

1. **Separation of Concerns:**
   - Setup module manages core hotel data
   - Booking engine module manages guest-facing configuration
   - Reservation module manages bookings and transactions

2. **Read-Only Access:**
   - Booking engine QUERIES inventory, rates, restrictions
   - Booking engine DOES NOT modify core hotel data
   - All modifications happen through Setup module

3. **Data Ownership:**
   - `NearbyLocation` (core.prisma) - Owned by Setup module
   - `Place` (places.prisma) - Owned by Setup module
   - `Location` (booking-engine.prisma) - Owned by Booking Engine module
   - `Package` (core.prisma) - Owned by Setup module
   - `ExperienceBooking` (reservation.prisma) - Owned by Reservation module

4. **Multi-Schema Architecture:**
   - `core` schema - Core hotel data
   - `booking-engine` schema - Booking engine configuration
   - `reservation` schema - Booking and transaction data
   - `cm` schema - Channel manager data
   - `contacts` schema - CRM and guest data

---

## ✅ Validation Status

**Last Validated:** March 7, 2026  
**Repository:** bookingjini-tech/hotelkite-x (dev branch)  
**Validation Method:** Direct schema file analysis via GitHub MCP

**Validated Models:**
- ✅ All booking-engine.prisma models
- ✅ All core.prisma models (Property, RoomType, Package, NearbyLocation, Place)
- ✅ All reservation.prisma models (Reservation, ExperienceBooking, Payment)
- ✅ All places.prisma models (Place, PlaceMedia, PlaceContact)
- ✅ All cm.prisma models (Inventory, BaseRate, ChannelRate, Restriction)

**Corrections Made:**
1. Package model location: reservation.prisma → core.prisma ✅
2. Nearby locations: Place model → NearbyLocation model ✅
3. Added Place model for rich place information ✅
4. Added Location model for booking engine display ✅
5. Clarified multi-schema architecture ✅

---

**Document Version:** 2.0  
**Status:** Cross-validated with actual HotelKite-X schemas
