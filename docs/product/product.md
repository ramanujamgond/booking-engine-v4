================================================
FILE: docs/booking-engine/BOOKING_ENGINE_FRONTEND.md
================================================
# Booking Engine Frontend - Implementation Guide

**Version:** 1.0  
**Date:** 2024-12-30  
**Author:** Development Team  
**Status:** Implementation Ready  

## 1. Introduction

This document outlines the complete implementation guide for the Booking Engine Frontend. The booking engine provides a seamless guest experience from hotel discovery to booking confirmation, designed to maximize conversion rates and provide comprehensive booking functionality.

## 2. Architecture Overview

The booking engine frontend follows a step-by-step workflow that guides guests through the booking process while maintaining high performance and user experience standards.

### 2.1. Technology Stack
- **Frontend Framework:** React/Next.js (recommended)
- **State Management:** Redux/Zustand
- **API Integration:** RESTful APIs with proper error handling
- **Payment Integration:** Multiple gateway support
- **Responsive Design:** Mobile-first approach

## 3. Core Features Implementation

### Step 1: Load Hotel & Property Information
**Purpose:** Show hotel page with comprehensive property details

#### APIs Required:
```
GET /api/v1/booking-engine/properties/{propertyId}/hotel-info
GET /api/v1/booking-engine/properties/{propertyId}/amenities
GET /api/v1/booking-engine/properties/{propertyId}/banners
GET /api/v1/booking-engine/get-hotel-banner-list/{hotelId}
GET /api/v1/booking-engine/properties/{propertyId}/nearby-places
GET /api/v1/booking-engine/properties/{propertyId}/map-info
GET /api/v1/booking-engine/properties/{propertyId}/transportation-info
GET /api/v1/booking-engine/get-all-country
GET /api/v1/booking-engine/hotels_by_company
GET /api/v1/booking-engine/get-be-plugin-details/{hotelId}
```

#### UI Components Observed:
- **Header Navigation:** Home, Rooms, Packages, Day Booking, Add-ons
- **Hotel Hero Section:** Large banner image with property name and location
- **Quick Booking Widget:** Integrated check-in/check-out date picker with occupancy selector
- **Room Gallery:** Visual room cards with images and pricing
- **Property Information Tabs:** About Hotel, Policies, Near By Places, Map, How To Reach
- **Trust Indicators:** Star ratings, guest reviews, and certifications

#### Implementation Details:
- **Hotel Information Display:**
  - Property name, description, star rating
  - Contact information and address
  - Check-in/check-out times
  - Property policies overview

- **Visual Elements:**
  - Image carousel with high-quality photos
  - Interactive map integration (Google Maps/Mapbox)
  - Amenity icons and descriptions

- **Location Services:**
  - Nearby attractions, restaurants, shopping
  - Transportation options (airport, train, bus)
  - Distance calculations and travel times

#### Response Format Example:
```json
{
  "hotelInfo": {
    "id": 1,
    "name": "Grand Hotel Paradise",
    "description": "Luxury beachfront resort...",
    "starRating": 5,
    "address": {...},
    "coordinates": {"lat": 12.345, "lng": 67.890},
    "checkInTime": "15:00",
    "checkOutTime": "11:00"
  },
  "amenities": [...],
  "banners": [...],
  "nearbyPlaces": [...],
  "transportationInfo": [...]
}
```

---

### Step 2: Availability Calendar (Rate Discovery)
**Purpose:** Let guests explore prices by date with visual calendar interface

#### APIs Required:
```
GET /api/v1/booking-engine/properties/{propertyId}/calendar-rates
```

#### Implementation Details:
- **Calendar Interface:**
  - Monthly view options
  - Minimum rate display per date
  - Availability indicators (available/sold out)


#### Response Format:
```json
{
  "calendarRates": [
    {
      "date": "2024-01-15",
      "minRate": 150.00,
      "maxRate": 350.00,
      "availability": "AVAILABLE",
      "specialOffer": "Early Bird 20% Off",
      "currency": "USD"
    }
  ]
}
```

---

### Step 3: Date & Occupancy Selection
**Purpose:** Narrow down options with precise guest requirements

#### User Input Collection:
- **Date Selection:**
  - Check-in date (with minimum advance booking rules)
  - Check-out date (minimum stay requirements)
  - Length of stay validation

- **Occupancy Details:**
  - Number of rooms 
  - Adults per room 
  - Children per room with age specification
  - Infant accommodation

#### Validation Rules:
- Minimum/maximum stay requirements
- Advance booking restrictions
- Occupancy limits per room type
- Age-based pricing rules

#### Frontend Implementation:
```javascript
const occupancyState = {
  checkIn: Date,
  checkOut: Date,
  rooms: [
    {
      adults: 2,
      children: [
        { age: 8 },
        { age: 12 }
      ]
    }
  ]
}
```

---

### Step 4: Real-Time Inventory & Rate Fetch
**Purpose:** Most critical step - validate availability and calculate final pricing

#### APIs Required:
```
POST /api/v1/booking-engine/properties/{propertyId}/inventory-rate-fetch
```

#### Implementation Details:
- **Inventory Validation:**
  - Real-time room availability check
  - Room type matching with occupancy
  - Blackout date verification
  - Minimum stay compliance

- **Rate Calculation Engine:**
  - Base room rates
  - Occupancy-based pricing (extra adult/child charges)
  - Promotional discounts application
  - Tax calculations (GST, city tax, resort fees)
  - Add-on service pricing

#### Request Payload:
```json
{
  "checkInDate": "2024-02-15",
  "checkOutDate": "2024-02-18",
  "rooms": [
    {
      "adults": 2,
      "children": [{"age": 8}]
    }
  ],
  "promoCode": "SAVE20",
  "addOns": ["BREAKFAST", "SPA_CREDIT"]
}
```

#### Response Format:
```json
{
  "availability": true,
  "roomTypes": [
    {
      "roomTypeId": 1,
      "name": "Deluxe Ocean View",
      "available": 5,
      "pricing": {
        "baseRate": 200.00,
        "extraAdultCharge": 50.00,
        "childCharge": 25.00,
        "subtotal": 275.00,
        "taxes": 27.50,
        "total": 302.50,
        "currency": "USD"
      },
      "inclusions": ["WiFi", "Breakfast"],
      "policies": {...}
    }
  ],
  "promotions": [...],
  "addOns": [...]
}
```

---

### Step 5: Deal & Value Highlighting
**Purpose:** Optional but powerful - show competitive pricing and value propositions

#### APIs Required:
```
GET /api/v1/booking-engine/properties/{propertyId}/connected-ota-rates
GET /api/v1/booking-engine/connected-ota-rates
```

#### Implementation Details:
- **Price Comparison:**
  - OTA rate comparison (Booking.com, Expedia, etc.)
  - Direct booking benefits highlighting
  - Member exclusive rates

- **Value Propositions:**
  - Free cancellation periods
  - Exclusive amenities for direct bookings
  - Package deals and bundles

#### Response Format:
```json
{
  "directBookingRate": 250.00,
  "otaRates": [
    {
      "platform": "Booking.com",
      "rate": 275.00,
      "savings": 25.00
    }
  ],
  "directBookingBenefits": [
    "Free WiFi upgrade",
    "Late checkout",
    "Welcome drink"
  ],
  "bestRateGuarantee": true
}
```

---

### Step 6: Policies & Rules Display
**Purpose:** Critical for trust - transparent policy communication

#### APIs Required:
```
GET /api/v1/booking-engine/properties/{propertyId}/cancellation-policy
GET /api/v1/booking-engine/properties/{propertyId}/hotel-policy
GET /api/v1/booking-engine/properties/{propertyId}/child-policy
GET /api/v1/booking-engine/properties/{propertyId}/terms-and-conditions
```

#### Implementation Details:
- **Cancellation Policies:**
  - Free cancellation periods
  - Penalty structures
  - No-show policies
  - Modification rules

- **Hotel Policies:**
  - Check-in/check-out procedures
  - Pet policies
  - Smoking policies
  - Age restrictions

- **Terms & Conditions:**
  - Booking terms
  - Privacy policy
  - Liability disclaimers
  - Force majeure clauses

#### Policy Display Format:
```json
{
  "cancellationPolicy": {
    "freeCancellationUntil": "2024-02-13T18:00:00Z",
    "penaltyStructure": [
      {
        "period": "48-24 hours before",
        "penalty": "50% of total amount"
      }
    ]
  },
  "hotelPolicies": [...],
  "childPolicy": {...},
  "termsAndConditions": "..."
}
```

---

### Step 7: Add-ons & Paid Services
**Purpose:** Upsell moment - maximize revenue per booking

#### APIs Required:
```
GET /api/v1/booking-engine/properties/{propertyId}/paid-services
GET /api/v1/booking-engine/paidServices/{hotelId}
GET /api/v1/booking-engine/add-on-charges/{hotelId}
```

#### Implementation Details:
- **Service Categories:**
  - Dining (breakfast, dinner packages)
  - Spa & wellness services
  - Transportation (airport transfers)
  - Activities & experiences
  - Room upgrades

- **Pricing Display:**
  - Per person/per night/per stay pricing
  - Package deals and bundles
  - Early bird discounts
  - Quantity-based pricing

#### Add-on Structure:
```json
{
  "addOnServices": [
    {
      "id": "BREAKFAST",
      "name": "Continental Breakfast",
      "description": "Daily breakfast for 2 adults",
      "price": 25.00,
      "pricingType": "PER_PERSON_PER_NIGHT",
      "category": "DINING",
      "mandatory": false,
      "popular": true
    }
  ]
}
```

---

### Step 8: Guest Details & Auto Registration
**Purpose:** Streamlined guest information collection

#### APIs Required:
```
POST /api/v1/booking-engine/auth/user-signin
POST /api/v1/booking-engine/auth/send-otp
POST /api/v1/booking-engine/auth/verify-otp
```

#### Implementation Details:
- **Authentication Options:**
  - Email/phone OTP verification
  - Social login integration (Google, Facebook)
  - Guest checkout (no registration)
  - Returning guest recognition

- **Account Management Integration:**
  - **User Sign-in:** Secure authentication for returning guests with existing accounts
  - **OTP Verification:** Two-factor authentication for enhanced security
  - **Account Retrieval:** Fetch user profile and preferences for personalized experience
  - **Guest Recognition:** Auto-populate booking forms with saved guest information

- **Guest Information Collection:**
  - Primary guest details
  - Additional guest information
  - Special requests and preferences
  - Accessibility requirements

#### Account Management Flow:
1. **Returning Guest Detection:** Check if email/phone exists in system
2. **Authentication Process:** Secure sign-in with OTP verification
3. **Profile Loading:** Retrieve saved guest preferences and booking history
4. **Form Pre-population:** Auto-fill guest details from account information
5. **Preference Application:** Apply saved room preferences and special requests

#### Guest Data Structure:
```json
{
  "primaryGuest": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@email.com",
    "phone": "+1234567890",
    "nationality": "US"
  },
  "additionalGuests": [...],
  "specialRequests": "Late check-in requested",
  "preferences": {
    "roomFloor": "HIGH",
    "bedType": "KING"
  }
}
```

---

### Step 9: Booking Creation (Pre-Payment)
**Purpose:** Secure booking creation before payment processing

#### APIs Required:
```
POST /api/v1/booking-engine/bookings/new
GET /api/v1/booking-engine/tax-details
```

#### Implementation Details:
- **Booking Validation:**
  - Final inventory check
  - Rate validation
  - Policy compliance verification
  - Guest information validation

- **Booking Creation Process:**
  - Generate unique booking reference
  - Reserve inventory temporarily
  - Create booking record with PENDING status
  - Set payment timeout (typically 15-30 minutes)

#### Booking Creation Request:
```json
{
  "propertyId": 1,
  "checkInDate": "2024-02-15",
  "checkOutDate": "2024-02-18",
  "rooms": [...],
  "guestDetails": {...},
  "addOns": [...],
  "promoCode": "SAVE20",
  "paymentOption": "PREPAID",
  "totalAmount": 302.50,
  "currency": "USD"
}
```

#### Response:
```json
{
  "bookingId": "BK123456789",
  "status": "PENDING_PAYMENT",
  "expiresAt": "2024-01-15T10:30:00Z",
  "paymentRequired": 302.50,
  "paymentToken": "pay_token_xyz"
}
```

---

### Step 10: Payment Selection
**Purpose:** Flexible payment options for guest convenience

#### Payment Options:
- **Prepaid:** Full payment at booking
- **Partial:** Deposit now, balance at hotel
- **Pay at Hotel:** No online payment required
- **Bank Transfer:** For corporate bookings

#### Implementation Details:
- **Payment Method Support:**
  - Credit/debit cards (Visa, MasterCard, Amex)
  - Digital wallets (PayPal, Apple Pay, Google Pay)
  - Bank transfers and UPI (region-specific)
  - Buy now, pay later options

- **Security Features:**
  - PCI DSS compliance
  - 3D Secure authentication
  - Fraud detection
  - Secure tokenization

---

### Step 11: Payment Gateway Processing
**Purpose:** Secure payment processing with multiple gateway support

#### APIs Required:
```
POST /api/v1/booking-engine/payments/process
GET /api/v1/booking-engine/payments/{paymentId}/status
```

#### Implementation Details:
- **Gateway Integration:**
  - Multiple payment gateway support
  - Automatic failover mechanisms
  - Real-time payment status updates
  - Webhook handling for async updates

- **Payment Flow:**
  - Gateway redirection
  - 3D Secure authentication
  - Payment confirmation
  - Booking status update

#### Payment Processing:
```json
{
  "bookingId": "BK123456789",
  "paymentMethod": "CREDIT_CARD",
  "amount": 302.50,
  "currency": "USD",
  "gatewayPreference": "STRIPE",
  "returnUrl": "https://hotel.com/booking/confirm",
  "cancelUrl": "https://hotel.com/booking/cancel"
}
```

---

### Step 12: Booking Confirmation
**Purpose:** Successful booking completion and confirmation

#### What Happens on Success:
- **Booking Status Update:** PENDING → CONFIRMED
- **Inventory Management:** Permanent inventory deduction
- **Voucher Generation:** PDF voucher creation
- **Notifications:** Email/SMS to guest and hotel

#### APIs Required:
```
GET /api/v1/booking-engine/bookings/{bookingId}/voucher
POST /api/v1/booking-engine/notifications/send
POST /api/v1/booking-engine/be-notifications/{hotelId}
GET /api/v1/booking-engine/dashboard/uniqueVisitors/{hotelId}
```

#### Confirmation Process:
1. **Payment Verification:** Confirm successful payment
2. **Booking Finalization:** Update booking status to CONFIRMED
3. **Inventory Update:** Permanently reduce available inventory
4. **Voucher Generation:** Create PDF voucher with booking details
5. **Notification Dispatch:** Send confirmation emails/SMS
6. **Integration Updates:** Update PMS, channel manager, and other systems

#### Voucher Content:
```json
{
  "bookingReference": "BK123456789",
  "guestName": "John Doe",
  "hotelDetails": {...},
  "stayDetails": {...},
  "roomDetails": {...},
  "paymentSummary": {...},
  "policies": {...},
  "qrCode": "booking_qr_code",
  "downloadUrl": "https://hotel.com/vouchers/BK123456789.pdf"
}
```

---

### Step 13: My Account Access
**Purpose:** Guest self-service portal for booking management

#### APIs Required:
```
GET /api/v1/booking-engine/guests/{guestId}/bookings
GET /api/v1/booking-engine/bookings/{bookingId}/details
GET /api/v1/booking-engine/bookings/{bookingId}/voucher
PUT /api/v1/booking-engine/bookings/{bookingId}/modify
```

#### Guest Portal Features:
- **Booking Management:**
  - View all bookings (past, current, future)
  - Download vouchers and receipts
  - Modify booking details (subject to policies)
  - Cancel bookings with refund calculation

- **Account Management:**
  - **My Account Dashboard:** Centralized view of guest profile and booking history
  - **Guest Booking List:** Comprehensive list of all bookings with status tracking
  - **Profile Updates:** Modify personal information and contact details
  - **Preference Management:** Save room preferences, dietary requirements, and special requests
  - **Communication Settings:** Manage notification preferences and marketing consent

- **Enhanced User Experience:**
  - **Quick Access:** Single sign-on across all hotel services
  - **Booking History:** Detailed transaction history with downloadable receipts
  - **Loyalty Integration:** View points, status, and exclusive member benefits
  - **Personalization:** Customized recommendations based on booking history

#### Booking List Response:
```json
{
  "bookings": [
    {
      "bookingId": "BK123456789",
      "status": "CONFIRMED",
      "hotelName": "Grand Hotel Paradise",
      "checkIn": "2024-02-15",
      "checkOut": "2024-02-18",
      "totalAmount": 302.50,
      "canModify": true,
      "canCancel": true,
      "cancellationDeadline": "2024-02-13T18:00:00Z"
    }
  ]
}
```

---

### Step 14: Cancellation & Refund (If Applicable)
**Purpose:** Handle booking cancellations and refund processing

#### APIs Required:
```
GET /api/v1/booking-engine/bookings/{bookingId}/cancel-eligibility
GET /api/v1/booking-engine/bookings/{bookingId}/check-cancel-eligibility
POST /api/v1/booking-engine/bookings/{bookingId}/cancel
POST /api/v1/booking-engine/refunds/create
POST /api/v1/booking-engine/refunds/create-refund
GET /api/v1/booking-engine/refunds/{refundId}/status
GET /api/v1/booking-engine/refunds/{refundId}/check-refund-status
GET /api/v1/booking-engine/refunds/{refundId}/details
GET /api/v1/booking-engine/refunds/{refundId}/refund-details
```

#### Cancellation Process:
1. **Eligibility Verification:** Check cancellation policy compliance and time restrictions
2. **Refund Calculation:** Calculate refund amount based on policy and timing
3. **Cancellation Execution:** Update booking status to CANCELLED with audit trail
4. **Inventory Release:** Return inventory to available pool for resale
5. **Refund Processing:** Initiate refund to original payment method
6. **Status Monitoring:** Track refund processing status and completion
7. **Notification Dispatch:** Send cancellation confirmation to guest and hotel

#### Enhanced Cancellation Features:
- **Real-time Eligibility Check:** Dynamic policy validation based on current date/time
- **Flexible Refund Options:** Full refund, partial refund, or credit voucher options
- **Refund Status Tracking:** Real-time monitoring of refund processing stages
- **Detailed Refund Information:** Comprehensive refund breakdown with fees and timelines
- **Multi-payment Method Support:** Handle refunds for split payments and multiple cards
- **Automated Notifications:** Email and SMS updates throughout the cancellation process

#### Enhanced Cancellation Eligibility Response:
```json
{
  "canCancel": true,
  "cancellationDeadline": "2024-02-13T18:00:00Z",
  "timeRemaining": "48 hours 30 minutes",
  "refundEligibility": {
    "isEligible": true,
    "refundAmount": 250.00,
    "cancellationFee": 52.50,
    "processingFee": 5.00,
    "netRefund": 192.50
  },
  "refundMethod": "ORIGINAL_PAYMENT_METHOD",
  "processingTime": "5-7 business days",
  "policy": {
    "description": "Free cancellation until 48 hours before check-in",
    "penaltyStructure": [
      {
        "period": "More than 48 hours",
        "penalty": "No penalty"
      },
      {
        "period": "24-48 hours before",
        "penalty": "50% of total amount"
      },
      {
        "period": "Less than 24 hours",
        "penalty": "100% of total amount"
      }
    ]
  },
  "alternativeOptions": [
    {
      "type": "RESCHEDULE",
      "description": "Reschedule without penalty",
      "available": true
    },
    {
      "type": "CREDIT_VOUCHER",
      "description": "Convert to hotel credit voucher",
      "bonusPercentage": 10
    }
  ]
}
```

#### Comprehensive Refund Status Response:
```json
{
  "refundId": "RF123456789",
  "bookingId": "BK123456789",
  "status": "PROCESSING",
  "statusHistory": [
    {
      "status": "INITIATED",
      "timestamp": "2024-01-15T10:00:00Z",
      "description": "Refund request created"
    },
    {
      "status": "PROCESSING",
      "timestamp": "2024-01-15T10:05:00Z",
      "description": "Submitted to payment gateway"
    }
  ],
  "refundAmount": 250.00,
  "processingFee": 5.00,
  "netRefund": 245.00,
  "currency": "USD",
  "refundMethod": "CREDIT_CARD",
  "originalPayment": {
    "method": "VISA",
    "lastFourDigits": "1234",
    "amount": 302.50
  },
  "estimatedCompletion": "2024-01-22",
  "actualCompletion": null,
  "gatewayReference": "gw_ref_xyz789",
  "refundReference": "ref_xyz123"
}
```

#### Detailed Refund Information Response:
```json
{
  "refundId": "RF123456789",
  "bookingDetails": {
    "bookingId": "BK123456789",
    "bookingReference": "CONF123456",
    "guestName": "John Doe",
    "hotelName": "Grand Hotel Paradise",
    "checkIn": "2024-02-15",
    "checkOut": "2024-02-18",
    "originalAmount": 302.50
  },
  "refundBreakdown": {
    "roomCharges": 275.00,
    "taxes": 27.50,
    "totalPaid": 302.50,
    "cancellationFee": 52.50,
    "processingFee": 5.00,
    "refundableAmount": 250.00,
    "netRefund": 245.00
  },
  "paymentDetails": {
    "originalMethod": "CREDIT_CARD",
    "cardType": "VISA",
    "lastFourDigits": "1234",
    "refundDestination": "Same card"
  },
  "timeline": {
    "cancellationDate": "2024-01-15T10:00:00Z",
    "refundInitiated": "2024-01-15T10:05:00Z",
    "estimatedCompletion": "2024-01-22T23:59:59Z",
    "processingDays": "5-7 business days"
  },
  "documentation": {
    "cancellationReceipt": "https://hotel.com/receipts/cancel_BK123456789.pdf",
    "refundReceipt": "https://hotel.com/receipts/refund_RF123456789.pdf",
    "policyDocument": "https://hotel.com/policies/cancellation.pdf"
  },
  "supportContact": {
    "email": "support@hotel.com",
    "phone": "+1-800-HOTEL-1",
    "hours": "24/7"
  }
}
```

---

## 4. Additional Booking Engine APIs

### 4.1. Configuration & Setup APIs

#### Get All Countries
```
GET /api/v1/booking-engine/get-all-country
```
**Purpose:** Retrieve list of all countries for guest registration and property filtering.

#### Hotels by Company
```
GET /api/v1/booking-engine/hotels_by_company
```
**Purpose:** Get all hotels managed by a specific company for multi-property booking engines.

#### Plugin Details
```
GET /api/v1/booking-engine/get-be-plugin-details/{hotelId}
```
**Purpose:** Retrieve booking engine plugin configuration and customization settings for specific hotel.

#### Hotel Banner List
```
GET /api/v1/booking-engine/get-hotel-banner-list/{hotelId}
```
**Purpose:** Get hotel-specific banner images and promotional content for display.

### 4.2. Pricing & Services APIs

#### Paid Services by Hotel
```
GET /api/v1/booking-engine/paidServices/{hotelId}
```
**Purpose:** Retrieve hotel-specific paid services and add-ons available for booking.

#### Add-on Charges by Hotel
```
GET /api/v1/booking-engine/add-on-charges/{hotelId}
```
**Purpose:** Get detailed pricing for additional services and charges specific to the hotel.

#### Tax Details
```
GET /api/v1/booking-engine/tax-details
```
**Purpose:** Retrieve tax configuration and rates applicable to bookings for accurate pricing calculation.

### 4.3. Analytics & Notifications APIs

#### Unique Visitors Dashboard
```
GET /api/v1/booking-engine/dashboard/uniqueVisitors/{hotelId}
```
**Purpose:** Track unique visitors and analytics data for booking engine performance monitoring.

#### Booking Engine Notifications
```
POST /api/v1/booking-engine/be-notifications/{hotelId}
```
**Purpose:** Send hotel-specific notifications related to booking engine activities and updates.

#### Connected OTA Rates (Global)
```
GET /api/v1/booking-engine/connected-ota-rates
```
**Purpose:** Global endpoint for retrieving OTA rate comparisons across multiple properties.

### 4.4. Account Management APIs

#### User Authentication & Sign-in
```
POST /api/v1/booking-engine/auth/user-signin
```
**Purpose:** Authenticate returning guests with existing accounts, enabling personalized booking experience and access to saved preferences.

**Implementation Details:**
- Validates user credentials (email/phone + password or OTP)
- Returns authentication token for session management
- Triggers profile data loading for form pre-population
- Enables access to booking history and saved preferences

#### OTP Generation & Verification
```
POST /api/v1/booking-engine/auth/send-otp
POST /api/v1/booking-engine/auth/verify-otp
```
**Purpose:** Secure two-factor authentication system for enhanced account security during sign-in and sensitive operations.

**Implementation Details:**
- **Send OTP:** Generate and send verification code via SMS/email
- **Verify OTP:** Validate the provided code and complete authentication
- Supports both registration and login flows
- Configurable OTP expiry and retry limits

#### Account Profile Management
```
GET /api/v1/booking-engine/auth/myAccount
```
**Purpose:** Retrieve comprehensive user account information including profile details, preferences, and account settings.

**Response includes:**
- Personal information (name, contact details, nationality)
- Saved preferences (room type, floor preference, bed type)
- Communication preferences and marketing consent
- Account status and verification details
- Loyalty program information and points balance

#### Guest Booking History
```
GET /api/v1/booking-engine/auth/guest-booking-list
```
**Purpose:** Fetch complete booking history for authenticated guests, providing comprehensive transaction records and booking management capabilities.

**Features:**
- Chronological booking list with status tracking
- Filter options (date range, booking status, property)
- Quick access to booking details and vouchers
- Cancellation and modification eligibility indicators
- Integration with loyalty program benefits

### 4.5. Cancellation & Refund Management APIs

#### Cancellation Eligibility Verification
```
GET /api/v1/booking-engine/bookings/{bookingId}/check-cancel-eligibility
```
**Purpose:** Comprehensive validation of booking cancellation eligibility based on current policies, timing, and booking status.

**Implementation Details:**
- Real-time policy validation against current date/time
- Check booking status and payment confirmation
- Calculate applicable cancellation fees and penalties
- Determine refund eligibility and amount
- Validate special conditions (group bookings, packages, etc.)

#### Refund Creation & Processing
```
POST /api/v1/booking-engine/refunds/create-refund
```
**Purpose:** Initiate refund process for cancelled bookings with comprehensive refund management and tracking capabilities.

**Features:**
- Support for full and partial refunds
- Handle multiple payment methods and split payments
- Generate refund reference numbers
- Calculate processing fees and timelines
- Integration with payment gateway refund APIs
- Audit trail for refund transactions

#### Refund Status Monitoring
```
GET /api/v1/booking-engine/refunds/{refundId}/check-refund-status
```
**Purpose:** Real-time tracking of refund processing status across different payment gateways and financial institutions.

**Status Tracking:**
- **INITIATED:** Refund request created and submitted
- **PROCESSING:** Payment gateway processing the refund
- **APPROVED:** Refund approved by payment provider
- **COMPLETED:** Funds successfully returned to customer
- **FAILED:** Refund processing failed (with error details)
- **CANCELLED:** Refund request cancelled or reversed

#### Comprehensive Refund Details
```
GET /api/v1/booking-engine/refunds/{refundId}/refund-details
```
**Purpose:** Detailed refund information including breakdown, timeline, and transaction history for complete transparency.

**Detailed Information:**
- Original booking and payment details
- Refund calculation breakdown with fees
- Processing timeline and estimated completion
- Payment method and destination account details
- Transaction history and status updates
- Supporting documentation and receipts

### 4.6. Implementation Integration

These additional APIs should be integrated into the existing booking flow as follows:

#### During Initialization:
- **get-all-country**: Load country list for guest forms
- **hotels_by_company**: Multi-property selection
- **get-be-plugin-details**: Load customization settings
- **get-hotel-banner-list**: Load hotel-specific banners

#### During Pricing Calculation:
- **paidServices/{hotelId}**: Load hotel-specific services
- **add-on-charges/{hotelId}**: Get accurate pricing
- **tax-details**: Apply correct tax calculations

#### During Cancellation Process:
- **check-cancel-eligibility**: Validate cancellation eligibility and calculate refunds
- **create-refund**: Initiate refund processing for cancelled bookings
- **check-refund-status**: Monitor refund processing progress
- **refund-details**: Provide comprehensive refund information

#### During Guest Details Collection:
- **auth/user-signin**: Authenticate returning guests
- **auth/send-otp**: Send verification codes for security
- **auth/verify-otp**: Validate OTP and complete authentication
- **auth/myAccount**: Load guest profile and preferences

#### During Account Portal Access:
- **auth/guest-booking-list**: Display comprehensive booking history
- **auth/myAccount**: Show account dashboard and profile management

#### During/After Booking:
- **be-notifications/{hotelId}**: Send booking notifications
- **dashboard/uniqueVisitors/{hotelId}**: Track conversion metrics

#### Response Format Examples:

**Get All Countries:**
```json
{
  "countries": [
    {
      "code": "US",
      "name": "United States",
      "dialCode": "+1"
    },
    {
      "code": "IN",
      "name": "India",
      "dialCode": "+91"
    }
  ]
}
```

**Plugin Details:**
```json
{
  "hotelId": 123,
  "pluginConfig": {
    "theme": "modern",
    "primaryColor": "#007bff",
    "logoUrl": "https://hotel.com/logo.png",
    "customCss": "...",
    "features": {
      "multiCurrency": true,
      "guestReviews": true,
      "socialLogin": true
    }
  }
}
```

**Account Profile Response:**
```json
{
  "user": {
    "id": 12345,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@email.com",
    "phone": "+1234567890",
    "nationality": "US",
    "dateOfBirth": "1985-06-15",
    "preferences": {
      "roomType": "DELUXE",
      "floorPreference": "HIGH",
      "bedType": "KING",
      "smokingPreference": "NON_SMOKING"
    },
    "loyaltyProgram": {
      "membershipLevel": "GOLD",
      "points": 2500,
      "memberSince": "2020-01-15"
    },
    "communicationPreferences": {
      "emailNotifications": true,
      "smsNotifications": false,
      "marketingConsent": true
    },
    "accountStatus": "VERIFIED",
    "lastLogin": "2024-12-30T10:30:00Z"
  }
}
```

**Guest Booking List Response:**
```json
{
  "bookings": [
    {
      "bookingId": "BK123456789",
      "bookingReference": "CONF123456",
      "status": "CONFIRMED",
      "hotelName": "Grand Hotel Paradise",
      "checkIn": "2024-02-15",
      "checkOut": "2024-02-18",
      "nights": 3,
      "rooms": 1,
      "guests": 2,
      "totalAmount": 302.50,
      "currency": "USD",
      "canModify": true,
      "canCancel": true,
      "cancellationDeadline": "2024-02-13T18:00:00Z",
      "bookingDate": "2024-01-15T14:30:00Z",
      "paymentStatus": "PAID",
      "voucherAvailable": true
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 3,
    "totalBookings": 25,
    "pageSize": 10
  },
  "summary": {
    "totalBookings": 25,
    "upcomingBookings": 2,
    "completedBookings": 20,
    "cancelledBookings": 3
  }
}
```

**User Authentication Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "refresh_token_here",
  "expiresIn": 3600,
  "user": {
    "id": 12345,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@email.com",
    "isVerified": true
  }
}
```

**Tax Details:**
```json
{
  "taxRates": [
    {
      "type": "GST",
      "rate": 12.0,
      "applicableOn": "ROOM_RATE"
    },
    {
      "type": "CITY_TAX",
      "rate": 2.5,
      "applicableOn": "PER_NIGHT_PER_PERSON"
    }
  ]
}
```

---

## 5. Technical Implementation Guidelines


### 5.1. Error Handling
- **API Error Handling:** Graceful error messages and retry mechanisms
- **Validation:** Client-side and server-side validation
- **Fallback UI:** Loading states and error boundaries
- **Timeout Handling:** Payment timeout management

### 5.2. Performance Optimization
- **Lazy Loading:** Component and route-based code splitting
- **Caching:** API response caching and browser storage
- **Image Optimization:** Responsive images and lazy loading
- **Bundle Optimization:** Tree shaking and minification


## 6. Security Considerations

### 6.1. Authentication & Authorization
- **JWT Tokens:** Secure authentication tokens
- **Session Management:** Secure session handling
- **Rate Limiting:** API rate limiting and abuse prevention
- **CSRF Protection:** Cross-site request forgery protection

---

## 7. Testing Strategy

### 7.1. Unit Testing
- Component testing with Jest and React Testing Library
- API service testing with mock responses
- Utility function testing
- State management testing

### 7.2. Integration Testing
- End-to-end booking flow testing
- Payment gateway integration testing
- API integration testing
- Cross-browser compatibility testing

### 7.3. Performance Testing
- Load testing for high traffic scenarios
- Payment processing stress testing
- Mobile performance testing
- Accessibility testing

---

## 8. Deployment & Monitoring

### 8.1. Deployment Strategy
- **CI/CD Pipeline:** Automated testing and deployment
- **Environment Management:** Development, staging, production
- **Feature Flags:** Gradual feature rollout
- **Rollback Strategy:** Quick rollback capabilities

### 8.2. Monitoring & Analytics
- **Performance Monitoring:** Real-time performance metrics
- **Error Tracking:** Comprehensive error logging
- **Conversion Analytics:** Booking funnel analysis
- **User Experience Monitoring:** Core web vitals tracking

---

## 9. Conclusion

This comprehensive booking engine frontend implementation guide provides a complete roadmap for building a high-converting, user-friendly booking experience. The step-by-step approach ensures all critical aspects are covered while maintaining flexibility for customization and optimization.

The implementation should focus on:
- **User Experience:** Intuitive, fast, and mobile-responsive design
- **Conversion Optimization:** Clear pricing, trust signals, and streamlined flow
- **Technical Excellence:** Robust error handling, security, and performance
- **Business Value:** Revenue maximization through upselling and direct bookings

Regular testing, monitoring, and optimization will ensure the booking engine continues to meet business objectives and provide excellent guest experiences.


================================================
FILE: docs/booking-engine/BOOKING_ENGINE_IDEATION_DOC.md
================================================
# Booking Engine Ideation

## Overview

This document outlines the step-by-step flow, APIs involved, and key features of the Hotelkite Booking Engine.

---

## Room Booking API Flow

| Step | API Name                   | Description                                                                |
| ---- | -------------------------- | -------------------------------------------------------------------------- |
| 1    | `inventory-rate-fetch`     | Real-time fetch of inventory and rate based on selection and availability. |
| 2    | `min-rates`                | Fetches 60-day rate snapshot for availability calendar display.            |
| 3    | `paid-services`            | Lists any extra/optional paid services available for guests.               |
| 4    | `add-on-charges`           | Retrieves conditional charges like early check-in, extra guests, etc.      |
| 5    | `be-notifications`         | Retrieves system-wide and hotel-specific notification content.             |
| 6    | `get-promotion-details`    | Fetches details of active promotions and discounts.                        |
| 7    | `bookings-new`             | This API is use for creat a new reservation.                               |
| 8    | `uniqueVisitors`           | Tracks unique visitor count for analytics.                                 |
| 9    | `get-be-version-data`      | Fetches version-specific data for the Booking Engine.                      |
| 10   | `check-private-coupon`     | Checks the validity of a private coupon.                                   |
| 11   | `download-invoice-details` | Downloads invoice details.                                                 |

---

## Generic APIs

| Step | API Name                | Description                                                                |
| ---- | ----------------------- | -------------------------------------------------------------------------- |
| 1    | `get-hotel-info`        | Fetches core hotel data: room types, rate plans, room & hotel amenities.   |
| 2    | `auth`                  | Returns authenticated company-specific configuration and access control.   |
| 3    | `hotels_by_company`     | Lists all hotels under the authenticated company (multi-property logic).   |
| 4    | `locale-details`        | Fetches applicable GST or service taxes as per room type and rate plan.    |
| 5    | `connected-ota-rates`   | Compares property pricing vs. OTA pricing to display offer/value insights. |
| 6    | `get-be-plugin-details` | Provides configuration info related to the Booking Engine plugin.          |
| 7    | `hotel-amenities`       | Fetches hotel amenities.                                                   |
| 8    | `get-hotel-banner-list` | Retrieves a list of banners for the hotel.                                 |
| 9    | `footer/payment-icon`   | Fetches payment icons for the footer.                                      |
| 10   | `currency`              | Fetches available currencies.                                              |
| 11   | `get-all-country`       | Fetches all countries.                                                     |
| 12   | `get-all-states`        | Fetches all states for a given country.                                    |
| 13   | `get-all-city`          | Fetches all cities for a given state.                                      |

---

## Manage Account

| Step | API Name             | Description                                 |
| ---- | -------------------- | ------------------------------------------- |
| 1    | `user-signin`        | Allows users to sign in to their account.   |
| 2    | `send-otp`           | Sends a one-time password for verification. |
| 3    | `verify-otp`         | Verifies the one-time password.             |
| 4    | `myAccount`          | Fetches user account details.               |
| 5    | `guest-booking-list` | Retrieves a list of bookings for the guest. |

---

## Cancel Booking

| Step | API Name                   | Description                                       |
| ---- | -------------------------- | ------------------------------------------------- |
| 1    | `check-cancel-eligibility` | Checks if a booking is eligible for cancellation. |
| 2    | `create-refund`            | Creates a refund for a cancelled booking.         |
| 3    | `check-refund-status`      | Checks the status of a refund.                    |
| 4    | `refund-details`           | Fetches details of a refund.                      |

---

## Booking Flow Summary

1.  **Hotel Info Load**: The booking engine begins by calling `get-hotel-info` to fetch all data about room types, rate plans, and amenities.
2.  **Company Authentication**: The `auth` API fetches company-wide configurations.
3.  **Multi-Property Logic**: `hotels_by_company` retrieves other hotels listed under the same company.
4.  **Tax & Add-ons**: Calls for `tax-details`, `add-on-charges`, and `paid-services` are made to prepare for pricing calculations.
5.  **Availability Calendar**: Rates for 60 days are pulled via `calendar-rate-fetch` to show availability.
6.  **Deal Highlighting**: `deal-of-the-day` API compares internal prices vs. OTA prices to highlight the value.
7.  **Inventory Check**: On selection of date/room, `inventory-rate-fetch` gets real-time room availability and prices.
8.  **Plugin Data**: The plugin detail API (`get-be-plugin-details`) fetches Booking Engine-specific configurations.
9.  **Notifications**: System and hotel notifications are fetched using `be-notifications` API.
10. **Nearby Info & Maps**: Display nearby places, and Google Maps are integrated for location assistance.
11. **Cancellation Policy**: Guests can view cancellation policy **without logging in**, during the booking process.

---

## Booking Confirmation

1.  **Room Availability Check**: The guest visits the booking engine to check for room availability.
2.  **Date Selection**: The guest selects their desired check-in and check-out dates.
3.  **Room Selection**: The guest selects the room type, rate plan, and number of rooms.
4.  **Guest Details**: The guest fills in all the required details.
5.  **Checkout**: The guest proceeds to the checkout page.
6.  **Payment Method**: The guest selects a payment method.
7.  **Payment Gateway**: The guest is redirected to the payment gateway to complete the payment.
8.  **Confirmation**: Once the payment is complete, a confirmation voucher is sent to both the guest and the hotelier.

---

## Payment Gateway Integrations

| Gateway            | Credentials                           |
| ------------------ | ------------------------------------- |
| hdfc_payu          | key, salt                             |
| sslcommerz         | store_id, store_passwd                |
| sslcommerzv4       | store_id, store_passwd                |
| atompay            | user_id, password, product_id         |
| ICICI              | storename                             |
| razorpay           | key, secret                           |
| ccavenue           | working_key, access_code, merchant_id |
| paytm              | m_id                                  |
| Axis               | AccessCode, MerchantID, SecureSecret  |
| worldline          | m_id, secret                          |
| stripe             | key                                   |
| sabpaisa           | username, password, key, salt         |
| easebuzz           | merchant_key, salt                    |
| hdfc_smart_gateway | merchant_key, api_key, response_key   |
| pinelabs           | client_id, client_secret              |
| zaakpay            | secret_key, merchant_identifier       |
| compassplus        | $cert_file, $key_file                 |

---

## Payment Options

Guests can choose one of the following four payment methods:

| Payment Type      | Description                                                                |
| ----------------- | -------------------------------------------------------------------------- |
| **Prepaid**       | Guest pays the full amount online at the time of booking.                  |
| **Partial**       | Guest pays a partial amount online; the rest is paid at the property.      |
| **Pay at Hotel**  | Full payment is made at the hotel during check-in.                         |
| **Bank Transfer** | Guest transfers the amount via bank and uploads proof of payment manually. |

---

## User Registration & Account Handling

- When a guest books a room using their **phone number**, they are automatically registered.
- After booking, the guest can **log in** to the **My Account** section to:
    - View their bookings
    - Cancel or modify existing bookings
    - View voucher and booking details

---

## Additional Features

- **Nearby Places & Maps**: Integrated with Google Maps and nearby location data to help travelers.
- **Cancellation Policy**: Clearly displayed **before** booking. No login required.
- **Dynamic Pricing & Offers**: A real-time dynamic pricing engine adjusts rates based on multiple factors like occupancy, demand, day of the week, lead time, and guest segment.

---

## End-to-End Flow Summary

1.  Guest visits Booking Engine page.
2.  Initial hotel data is loaded.
3.  User selects room, meal plan, and dates.
4.  All applicable charges and deals are displayed.
5.  Guest reviews cancellation policy, nearby areas, and maps.
6.  Guest proceeds to booking and selects payment mode.
7.  Confirmation voucher is sent to guest and hotelier.
8.  Guest logs in to manage bookings if needed.

---

# Package Booking Engine

---

## Overview

This document explains the architecture, API flow, and functionality of the package booking module integrated into the Booking Engine.

This module allows guests to book multi-day packages offered by the property.

---

## 1. Package Booking Engine

### APIs & Flow

| Step | API Name                     | Description                                   |
| ---- | ---------------------------- | --------------------------------------------- |
| 1    | `get-active-package-list`    | Fetches all available packages at a hotel.    |
| 2    | `check-package-availability` | Checks date-wise availability of the package. |
| 3    | `create-package-booking`     | Books the package for the guest.              |

### Features

- Shows day-wise itinerary and inclusions
- Supports prepaid, partial, pay at hotel, and bank transfer payment methods
- Option to apply promo codes
- Guest is registered via phone number
- Guest can view/modify/cancel the booking via **My Account**

---

# Experience Booking Engine

---

## Overview

This document explains the architecture, API flow, and functionality of the experience booking module integrated into the Booking Engine.

This module allows guests to book single-day experiences/events offered by the property or third-party vendors.

---

## 2. Experience Booking Engine

### APIs & Flow

| Step | API Name                    | Description                                                      |
| ---- | --------------------------- | ---------------------------------------------------------------- |
| 1    | `get-experience-list`       | Fetches all available experiences (e.g. pool party, yoga class). |
| 2    | `get-experience-details`    | Returns activity details, time slots, guest limits, pricing.     |
| 3    | `get-tax-details`           | Fetches applicable taxes for the experience.                     |
| 4    | `experience-availability`   | Checks date & time slot availability.                            |
| 5    | `create-experience-booking` | Books the experience.                                            |
| 6    | `voucher-generator`         | Sends booking confirmation to guest and hotel.                   |

### Features

- Ideal for single-day events
- May or may not include meal/snack option
- Payment options: prepaid, pay at hotel, bank transfer
- No stay included
- Registered via phone number
- Guest can access **My Account** for bookings

---

## Add-Ons

- **Cancellation Policy**: Visible during booking
- **Nearby Places & Map View**: Included for user context
- **Multilingual & Mobile Responsive**: UI optimized
- **Notifications**: Email/SMS confirmations
- **Plugin Integration**: For easy CMS embedding

---

# Future Enhancements and Ideation

This section outlines potential features and improvements to transform the booking engine into a robust, direct sales channel, leveraging the full power of the Aura PMS architecture.

## 1. Deep Guest Personalization & Enhanced Experience

- **Dynamic Guest Profiles:**
    - **Concept:** Go beyond basic contact info. Create rich, dynamic guest profiles by integrating with the CRM and FOM modules.
    - **Data Points:** Track past stays, room preferences (e.g., high floor, away from elevator), preferred amenities, dietary notes, special occasions (birthdays, anniversaries), and total spend.
    - **Implementation:** The booking engine adapter will fetch and display personalized information for returning guests.

- **AI-Powered Recommendations:**
    - **Concept:** Use guest data to offer intelligent, automated recommendations during the booking process.
    - **Examples:**
        - "Since you enjoyed the sea-view room last time, would you like to book it again?"
        - "Celebrating an anniversary? Add our celebration package with champagne and chocolates."
        - "Guests who book this room also enjoy our spa package."
    - **Implementation:** Leverage a recommendation engine that analyzes guest data and booking patterns.

- **Integrated Loyalty Program:**
    - **Concept:** A seamless, integrated loyalty program to reward repeat guests.
    - **Features:** Points accumulation and redemption, tiered benefits (e.g., free upgrades, late check-out), and exclusive member-only rates.
    - **Implementation:** Integrate with the subscription and CRM modules to manage loyalty accounts and benefits.

## 2. Advanced Sales & Marketing Capabilities

- **Sophisticated Promo Code Engine:**
    - **Concept:** A powerful and flexible promo code engine to drive direct bookings.
    - **Features:**
        - **Discount Types:** Percentage-based, fixed amount, free nights, "buy X get Y" offers.
        - **Restrictions:** Applicable to specific room types, rate plans, booking dates, stay dates, minimum length of stay, and guest segments.
        - **Tracking & Analytics:** Track promo code usage and analyze their effectiveness.
    - **Implementation:** A dedicated promotions module that integrates with the booking engine and ARI orchestrator.

- **Corporate & Group Booking Portals:**
    - **Concept:** Dedicated, self-service portals for corporate clients and group organizers.
    - **Corporate Portal Features:** Negotiated rates, direct billing, and booking management for employees.
    - **Group Portal Features:** Room block management, guest list management, and individual payment options for group members.
    - **Implementation:** A separate front-end application that interacts with the booking engine and reservation modules.

- **Gift Vouchers & E-commerce:**
    - **Concept:** Allow guests to purchase and redeem gift vouchers for stays, packages, experiences, or monetary values.
    - **Implementation:** An e-commerce module that integrates with the payment gateway and accounting modules.

- **Strategic Upselling & Cross-selling:**
    - **Concept:** Offer relevant add-ons and upgrades at multiple touchpoints.
    - **Touchpoints:** During the booking process, in the confirmation email, and pre-arrival.
    - **Examples:** Room upgrades, early check-in/late check-out, spa treatments, airport transfers, and local tours.
    - **Implementation:** The booking engine will display these offers based on the guest's booking and profile.

## 3. Operational Excellence & Technology

- **Real-time, Bi-directional Inventory Sync:**
    - **Concept:** Ensure that the booking engine's inventory is always in perfect sync with the PMS and all other channels.
    - **Implementation:** The booking engine adapter will have a direct, real-time connection to the ARI orchestrator, ensuring instant updates.

- **Mobile-First, App-like Experience:**
    - **Concept:** A fast, intuitive, and seamless booking experience on all devices, with a focus on mobile.
    - **Features:** Progressive Web App (PWA) capabilities for offline access and push notifications.
    - **Implementation:** A modern, responsive front-end framework (e.g., React, Vue.js).

- **Seamless Multi-language & Multi-currency:**
    - **Concept:** Allow guests to browse and book in their preferred language and currency.
    - **Implementation:** Deep integration with the core multi-language and multi-currency capabilities of Aura PMS, including real-time exchange rate conversions.

- **Advanced Analytics & Reporting for Hoteliers:**
    - **Concept:** Provide hoteliers with actionable insights into their direct booking performance.
    - **Metrics:** Conversion rates, booking sources, guest demographics, revenue per booking, and booking pace.
    - **Implementation:** A dedicated analytics dashboard that pulls data from the booking engine and other relevant modules.

- **Webhooks & Developer API:**
    - **Concept:** Allow for seamless integration with third-party systems.
    - **Examples:**
        - **Webhooks:** Send real-time notifications for new bookings, modifications, and cancellations to marketing automation platforms or CRMs.
        - **API:** Allow third-party developers to build custom applications on top of the booking engine.
    - **Implementation:** A secure and well-documented API and webhook system.

## 4. Enhanced User Interface & User Experience (UI/UX)

- **Interactive Property & Room Maps:**
    - **Concept:** Allow guests to visualize the property layout and choose their preferred room location.
    - **Implementation:** An interactive map that shows the location of different room types, amenities, and points of interest.

- **Immersive Visuals: 360° Tours & High-Quality Video:**
    - **Concept:** Provide guests with a rich, immersive visual experience.
    - **Implementation:** Integrate 360-degree virtual tours and high-quality videos of rooms, facilities, and the surrounding area.

- **Social Proof & Trust Signals:**
    - **Concept:** Build trust and confidence with potential guests.
    - **Features:**
        - Display verified guest reviews and ratings from multiple sources (e.g., TripAdvisor, Google, and direct feedback).
        - Show real-time booking notifications ("Someone from New York just booked a deluxe room").
    - **Implementation:** Integrate with review platforms and implement a real-time notification system.

- **Saved Searches, Favorites & Wishlists:**
    - **Concept:** Allow guests to save their preferences and plan their trips over time.
    - **Implementation:** A user account feature that allows guests to save their searches, create wishlists of their favorite rooms or packages, and receive price drop alerts.

---

# Improvements on Existing Features

This section focuses on enhancing the current features of the booking engine to improve performance, user experience, and conversion rates.

## 1. API and Performance Optimizations

- **`get-hotel-info` API:**
    - **Improvement:** Implement lazy loading. The initial API call should fetch only the most critical data for the first view (e.g., room types, rate plans). Less critical data like detailed amenity lists, extensive descriptions, and large image galleries can be loaded on demand as the user navigates.
    - **Benefit:** Faster initial page load times, leading to lower bounce rates.

- **`inventory-rate-fetch` API:**
    - **Improvement:** Introduce a caching layer (e.g., Redis) for frequently requested date ranges. This cache can be intelligently invalidated when the ARI orchestrator pushes updates.
    - **Benefit:** Reduced database load and faster response times for availability checks.

- **`deal-of-the-day` API:**
    - **Improvement:** Evolve this from a simple price comparison to a "value proposition" engine. Instead of just showing a lower price, highlight the benefits of booking direct, such as "Includes free breakfast when you book direct" or "Get a complimentary room upgrade."
    - **Benefit:** Shifts the focus from price to value, encouraging more direct bookings.

## 2. Enhanced Payment Flexibility

- **Buy Now, Pay Later (BNPL):**
    - **Improvement:** Integrate with popular BNPL providers (e.g., Klarna, Afterpay, Affirm).
    - **Benefit:** Offers guests more flexible payment options, potentially increasing conversion rates for higher-priced bookings.

- **Digital Wallet Integration:**
    - **Improvement:** Add support for one-click payments via Apple Pay, Google Pay, and PayPal.
    - **Benefit:** Streamlines the checkout process, reduces friction, and improves the mobile booking experience.

- **True Multi-currency Payments:**
    - **Improvement:** Allow guests to not only view prices but also complete the payment in their local currency.
    - **Benefit:** Improves transparency, reduces currency conversion anxiety for international guests, and can lead to higher conversion rates.

## 3. Streamlined User Account Management

- **Social Login:**
    - **Improvement:** Allow guests to register and log in using their social media accounts (e.g., Google, Facebook).
    - **Benefit:** Reduces registration friction and makes it easier for guests to access their accounts.

- **Comprehensive Guest Dashboard:**
    - **Improvement:** Enhance the "My Account" section into a full-fledged guest dashboard.
    - **Features:**
        - Past and upcoming bookings.
        - Downloadable invoices and vouchers.
        - Loyalty program status and points balance.
        - Personalized offers and recommendations.
        - Ability to manage communication preferences.
    - **Benefit:** Creates a single source of truth for the guest and encourages repeat engagement.

## 4. Advanced Package & Experience Booking

- **Dynamic Packaging:**
    - **Improvement:** Allow guests to build their own packages. For example, they could select a room, then add a spa treatment, a romantic dinner, and airport transfers.
    - **Benefit:** Offers ultimate flexibility and allows guests to create their perfect trip, increasing the average booking value.

- **Real-time Experience Availability:**
    - **Improvement:** For experiences with limited slots (e.g., yoga class, chef's table), display real-time availability and allow guests to book specific time slots.
    - **Benefit:** Prevents overbooking and provides a better user experience.

- **Third-Party Experience Integration:**
    - **Improvement:** If the hotel partners with local tour operators or attractions, integrate with their booking systems via API.
    - **Benefit:** Allows the hotel to act as a one-stop-shop for travelers, generating ancillary revenue and improving the guest experience.

---

# Module Architecture and Structure

Based on the analysis of existing modules like `fom`, the new `booking-engine` module will be located at `src/apps/booking-engine` and will follow this structure:

```
src/apps/booking-engine/
├── booking-engine.di-container.ts  # Main DI container for the module
├── theme/
│   ├── index.ts
│   ├── controllers/
│   ├── dtos/
│   ├── routes/
│   ├── services/
│   └── validations/
├── banner/
│   ├── index.ts
│   ├── controllers/
│   ├── dtos/
│   ├── routes/
│   ├── services/
│   └── validations/
├── settings/
│   ├── index.ts
│   ├── controllers/
│   ├── dtos/
│   ├── routes/
│   ├── services/
│   └── validations/
├── widget/
│   ├── index.ts
│   ├── controllers/
│   ├── dtos/
│   ├── routes/
│   ├── services/
│   └── validations/
├── integrations/
│   ├── index.ts
│   ├── controllers/
│   ├── dtos/
│   ├── routes/
│   ├── services/
│   └── validations/
├── visitor/
│   ├── index.ts
│   ├── controllers/
│   ├── dtos/
│   ├── routes/
│   ├── services/
│   └── validations/
└── payment/
    ├── index.ts
    ├── controllers/  # For handling callbacks
    ├── dtos/
    ├── routes/
    └── services/     # For the payment microservice client/adapter
```



================================================
FILE: docs/booking-engine/BOOKING_ENGINE_LIFECYCLE.md
================================================
# Booking Engine Lifecycle

## 1. Introduction

This document outlines the complete lifecycle of a booking made through the Hotel Kite Booking Engine. It covers the guest's journey from the initial search and discovery phase to post-stay engagement, detailing the key stages, user actions, and system interactions involved.

---

## 2. Pre-Booking Phase

This phase encompasses all activities a potential guest undertakes before they are ready to make a reservation. The primary goal is to provide a seamless, informative, and engaging user experience that leads to a booking.

### 2.1. Discovery and Search

- **Action:** The guest arrives at the booking engine, either through a direct link, a marketing campaign, or an embeddable "Book Now" widget on the hotel's own website.
- **System Interaction:**
    - The system loads essential hotel data, including room types, rate plans, amenities, hotel policies, and location details.
    - It authenticates the request and fetches any company-specific configurations.
    - A 60-day rate snapshot is displayed, providing an at-a-glance view of availability and pricing.
    - To build trust, the engine integrates with Google and TripAdvisor to display real-time reviews and can be configured to showcase a curated selection of positive guest reviews to build social proof.
    - A live chat widget (e.g., Tawk.to) is available for immediate guest support.

#### Multi-Property Room Booking

The booking engine will allow guests to book rooms across multiple properties within a single session. Guests can select rooms from different hotels under the same chain or management group. The booking summary will consolidate all selected rooms and provide a unified checkout experience.

**Benefit:** Ideal for hospitality groups and travel planners managing stays across different destinations.

### 2.2. Exploration and Consideration

- **Action:** The guest explores the available room types, packages, and experiences. They may also view photos, read descriptions, and check amenities.
- **System Interaction:**
    - The system displays available packages and experiences.
    - It provides detailed information on any selected offerings.
    - Special offers and value propositions may be highlighted as a "Deal of the Day."

#### Additional Ancillary Modules

- **Banquet Booking:** A module for booking events, conferences, and banquets.
- **Tour Booking:** A module for booking local tours and activities directly through the booking engine.

**Benefit:** These modules will open up new revenue streams and position the booking engine as a comprehensive travel and event planning tool.

### 2.3. Availability and Pricing Check

- **Action:** The guest selects their desired dates, number of guests, and room type.
- **System Interaction:**
    - The system fetches real-time availability and pricing for the selected criteria.
    - It then calculates the total price, including all applicable taxes and any additional charges.

#### Occupancy-Based Search

Guests will be able to search for rooms based on the number of adults, children, and infants. This ensures that only rooms meeting the selected occupancy criteria are displayed.

- **Future Enhancement:** A planned feature will allow guests to input the specific age for each child, enabling more accurate pricing and room allocation.

**Benefit:** Improves search accuracy and user experience by offering the most relevant room types and rate plans.

---

## 3. Booking Phase

This phase begins when the guest decides to make a reservation and proceeds to the checkout process.

### 3.1. Guest Information and Payment

- **Action:** The guest enters their personal details, applies any promotional codes, and selects a payment method.
- **System Interaction:**
    - A persistent cart summary is displayed throughout the process, showing selected rooms and the running total.
    - The system validates the guest's information and any applied coupons.
    - If the guest chooses an online payment method (Prepaid or Partial), they are redirected to an integrated payment gateway (e.g., PayU, Razorpay, Stripe).
    - For "Pay at Hotel" or "Bank Transfer," the booking is confirmed without immediate online payment.

#### Refundable Booking Option

- **Action:** Guests will have the option to pay a small premium to make their booking fully refundable.
- **Benefit:** Offers guests greater flexibility and peace of mind, reducing booking hesitation.

### 3.2. Booking Confirmation

- **Action:** The guest completes the booking process.
- **System Interaction:**
    - A reservation is created in Hotel Kite for the selected room, package, or experience.
    - The system generates and sends a booking voucher to both the guest and the hotelier.
    - The guest is automatically registered in the system using their phone number.

### 3.3. Post-Booking Engagement (Gamification)

- **Action:** Immediately after the booking is confirmed, the guest is presented with a gamified element like a scratch card or a spin wheel.
- **System Interaction:**
    - The guest interacts with the element to reveal a reward.
    - The reward could be loyalty points, a discount coupon for their next booking, or a complimentary add-on for their current stay (e.g., a free drink at the bar).
    - The reward is automatically added to the guest's profile in the CRM and loyalty module.
- **Benefit:** This provides instant gratification, increases guest engagement, and encourages repeat bookings.

---

## 4. Pre-Stay Phase

This phase covers the period between booking confirmation and the guest's arrival at the property. The goal is to build anticipation, provide useful information, and generate ancillary revenue.

### 4.1. Pre-Arrival Communication

- **Action:** The guest receives a pre-arrival email with their booking details, hotel information, and any relevant travel tips.
- **System Interaction:** The system can be configured to send automated pre-arrival emails / whatsapp at a specified time before check-in.
- **Future Enhancement (Hyper-Personalization):** Instead of generic emails, the system will leverage CRM data to send highly personalized notifications. For example, for a returning guest, it might say, "Welcome back, [Guest Name]! We noticed you enjoyed the sea-view room last year. Would you like to book the same room again?"

### 4.2. Upselling and Cross-selling

- **Action:** The guest may be offered opportunities to upgrade their room, purchase add-ons (e.g., spa treatments, airport transfers, romantic packages), or book local experiences.
- **System Interaction:** These offers can be included in pre-arrival emails or displayed in the "My Account" section of the booking engine.
- **Future Enhancement (AI-Powered Recommendations):** An AI engine will analyze the guest's profile and booking details to offer the most relevant and enticing upsell opportunities. For example, offering a discounted suite upgrade with free gym access to a guest who has previously booked a deluxe room.

---

## 5. In-Stay Phase

This phase covers the guest's experience at the property, from check-in to check-out.

### 5.1. Check-in

- **Action:** The guest arrives at the hotel and completes the check-in process.
- **System Interaction:** The front office staff retrieves the guest's booking from Hotel Kite and completes the check-in process.

### 5.2. In-Room Services and Communication

- **Action:** The guest can use in-room services (e.g., room service, laundry) and communicate with the hotel staff.
- **System Interaction:** These requests are managed through the FOM (Front Office Management) module of Hotel Kite.

---

## 6. Post-Stay Phase

This phase begins after the guest has checked out and is focused on gathering feedback, encouraging repeat bookings, and fostering loyalty.

### 6.1. Check-out and Final Settlement

- **Action:** The guest checks out of the hotel and settles any outstanding payments.
- **System Interaction:** The front office staff completes the check-out process in Hotel Kite and generates the final invoice.

### 6.2. Feedback Collection

- **Action:** The guest receives a post-stay email with a link to a feedback form or a review website.
- **System Interaction:** The system can be configured to send automated post-stay emails. Guest feedback is collected and managed through the reputation management module, providing valuable insights for operational improvements.

### 6.3. Engagement

- **Action:** The guest may receive targeted marketing emails with special offers for future stays.
- **System Interaction:** The CRM module is used to manage guest data and send targeted marketing campaigns based on past booking history and guest preferences.
- **Future Enhancement (Proactive Engagement):** After a stay, the CRM can trigger personalized offers for future bookings based on the guest's recent experience. For example, if a family enjoyed the pool, they might receive an offer for a "family fun" package on their next visit.

---

## 7. Post-Booking Management

### 7.1. Manage Booking Portal

- **Action:** Guests can log into a dedicated "My Account" portal using a secure OTP sent to their mobile number.
- **System Interaction:**
    - The portal allows guests to view their upcoming, completed, and canceled booking history.
    - Guests can download invoices and initiate cancellations directly from the dashboard, subject to the hotel's policy.

---

## 8. Frequently Asked Questions

To provide clarity and build guest confidence, the booking engine prominently displays answers to common traveler questions.

- **Do they serve breakfast?** The system provides clear information on whether breakfast is served, the type (e.g., continental, buffet), and which rate plans include it.
- **Can I park there?** Details on parking availability, whether it is complimentary or paid, and if a reservation is required are displayed.
- **Is there a swimming pool?** The booking engine highlights key amenities, including the availability and operational hours of facilities like a swimming pool.



================================================
FILE: docs/booking-engine/COUPON_API.md
================================================
# Coupon API

This document provides the API reference for the Coupon module.

## Endpoints

### Create a new coupon

- **Endpoint:** `POST /coupons`
- **Description:** Creates a new coupon.
- **Request Body:**

| Field              | Type                                                 | Description                                          |
| ------------------ | ---------------------------------------------------- | ---------------------------------------------------- |
| `propertyId`       | `number`                                             | The ID of the property this coupon belongs to.       |
| `name`             | `string`                                             | The name of the coupon.                              |
| `code`             | `string`                                             | The coupon code.                                     |
| `discountType`     | `enum('PERCENTAGE', 'FIXED_AMOUNT')`                 | The type of discount.                                |
| `discountValue`    | `number`                                             | The value of the discount.                           |
| `maxUses`          | `number`                                             | The maximum number of times this coupon can be used. |
| `startDate`        | `string(datetime)`                                   | The start date of the coupon.                        |
| `endDate`          | `string(datetime)`                                   | The end date of the coupon.                          |
| `applicableDays`   | `enum('ALL_DAYS', 'WEEKDAYS', 'WEEKENDS', 'CUSTOM')` | The days of the week the coupon is applicable.       |
| `customDays`       | `any` (optional)                                     | Custom days if `applicableDays` is `CUSTOM`.         |
| `hasBlackoutDates` | `boolean` (optional)                                 | Whether the coupon has blackout dates.               |
| `roomTypeIds`      | `array(number)`                                      | The IDs of the room types this coupon applies to.    |
| `blackoutDates`    | `array(string(datetime))` (optional)                 | An array of blackout dates.                          |

- **Response:**
    - `201 Created`: Returns the created coupon object.
    - `400 Bad Request`: If the request body is invalid.

### Update a coupon

- **Endpoint:** `PUT /coupons/:id`
- **Description:** Updates an existing coupon.
- **Request Body:** Same as the create endpoint, but all fields are optional.
- **Response:**
    - `200 OK`: Returns the updated coupon object.
    - `400 Bad Request`: If the request body is invalid.
    - `404 Not Found`: If the coupon with the specified ID does not exist.

### Get a coupon by ID

- **Endpoint:** `GET /coupons/:id`
- **Description:** Retrieves a coupon by its ID.
- **Response:**
    - `200 OK`: Returns the coupon object.
    - `404 Not Found`: If the coupon with the specified ID does not exist.

### Get all coupons

- **Endpoint:** `GET /coupons`
- **Description:** Retrieves all coupons.
- **Response:**
    - `200 OK`: Returns an array of coupon objects.
    - `500 Internal Server Error`: If an error occurs while fetching the coupons.



================================================
FILE: docs/booking-engine/NOTIFICATION_POPUP_API.md
================================================
# Notification Popup API

This document provides the API reference for the Notification Popup module.

## Endpoints

### Create a new notification popup

- **Endpoint:** `POST /notification-popups`
- **Description:** Creates a new notification popup.
- **Request Body:**

| Field        | Type               | Description                                   |
| ------------ | ------------------ | --------------------------------------------- |
| `propertyId` | `number`           | The ID of the property this popup belongs to. |
| `title`      | `string`           | The title of the popup.                       |
| `message`    | `string`           | The message of the popup.                     |
| `type`       | `string`           | The type of popup.                            |
| `startDate`  | `string(datetime)` | The start date of the popup.                  |
| `endDate`    | `string(datetime)` | The end date of the popup.                    |
| `isActive`   | `boolean`          | Whether the popup is active or not.           |

- **Response:**
    - `201 Created`: Returns the created notification popup object.
    - `400 Bad Request`: If the request body is invalid.

### Update a notification popup

- **Endpoint:** `PUT /notification-popups/:id`
- **Description:** Updates an existing notification popup.
- **Request Body:** Same as the create endpoint, but all fields are optional.
- **Response:**
    - `200 OK`: Returns the updated notification popup object.
    - `400 Bad Request`: If the request body is invalid.
    - `404 Not Found`: If the popup with the specified ID does not exist.

### Get a notification popup by ID

- **Endpoint:** `GET /notification-popups/:id`
- **Description:** Retrieves a notification popup by its ID.
- **Response:**
    - `200 OK`: Returns the notification popup object.
    - `404 Not Found`: If the popup with the specified ID does not exist.

### Get all notification popups

- **Endpoint:** `GET /notification-popups`
- **Description:** Retrieves all notification popups.
- **Response:**
    - `200 OK`: Returns an array of notification popup objects.
    - `500 Internal Server Error`: If an error occurs while fetching the popups.

### Activate a notification popup

- **Endpoint:** `PATCH /notification-popups/:id/activate`
- **Description:** Activates a notification popup.
- **Response:**
    - `200 OK`: Returns the updated notification popup object.
    - `404 Not Found`: If the popup with the specified ID does not exist.

### Deactivate a notification popup

- **Endpoint:** `PATCH /notification-popups/:id/deactivate`
- **Description:** Deactivates a notification popup.
- **Response:**
    - `200 OK`: Returns the updated notification popup object.
    - `404 Not Found`: If the popup with the specified ID does not exist.



================================================
FILE: docs/booking-engine/room-rate-plan-api.md
================================================
# Room Rate Plan API

This API provides endpoints to manage room types with their associated rate plans, including activation and deactivation functionality.

## Important Behavior Notes

- **Cascading Updates**: When a rate plan is activated/deactivated, all its room type combinations in the booking engine are automatically updated:
  - **Rate Plan Activation**: Sets `isActiveInBookingEngine = true` for all room type + rate plan combinations
  - **Rate Plan Deactivation**: Sets `isActiveInBookingEngine = false` for all room type + rate plan combinations
- **Granular Control**: Individual room type + rate plan combinations can be managed independently using the booking engine specific endpoints
- **Default Value**: New room type + rate plan combinations default to `isActiveInBookingEngine = true`

## Endpoints

### 1. Get Room Types with Rate Plans

**GET** `/api/v1/booking-engine/properties/{propertyId}/room-rate-plans`

Retrieves all room types with their associated rate plans for a property.

#### Query Parameters
- `active` (optional): Filter rate plans by active status (`true` or `false`)

#### Response
```json
{
  "success": true,
  "message": "Room types with rate plans retrieved successfully.",
  "data": [
    {
      "id": 1,
      "name": "Deluxe Room",
      "shortCode": "DLX",
      "description": "Spacious deluxe room with city view",
      "isActive": true,
      "ratePlans": [
        {
          "id": 1,
          "name": "Best Available Rate",
          "shortCode": "BAR",
          "planType": "EP",
          "description": "Best available rate for the room",
          "isActive": true,
          "isDefault": true,
          "priceAdjustment": null,
          "isAvailable": true,
          "isActiveInBookingEngine": true
        }
      ]
    }
  ]
}
```

### 2. Activate Rate Plan

**PATCH** `/api/v1/booking-engine/properties/{propertyId}/room-rate-plans/{ratePlanId}/activate`

Activates a rate plan by setting its `isActive` flag to `true`. **Automatically activates all room type + rate plan combinations in the booking engine** by setting `isActiveInBookingEngine` to `true` for all related combinations.

#### Response
```json
{
  "success": true,
  "message": "Rate plan activated successfully.",
  "data": {
    "id": 1,
    "name": "Best Available Rate",
    "shortCode": "BAR",
    "planType": "EP",
    "isActive": true,
    // ... other rate plan fields
  }
}
```

### 3. Deactivate Rate Plan

**PATCH** `/api/v1/booking-engine/properties/{propertyId}/room-rate-plans/{ratePlanId}/deactivate`

Deactivates a rate plan by setting its `isActive` flag to `false`. **Automatically deactivates all room type + rate plan combinations in the booking engine** by setting `isActiveInBookingEngine` to `false` for all related combinations.

#### Response
```json
{
  "success": true,
  "message": "Rate plan deactivated successfully.",
  "data": {
    "id": 1,
    "name": "Best Available Rate",
    "shortCode": "BAR",
    "planType": "EP",
    "isActive": false,
    // ... other rate plan fields
  }
}
```

### 4. Activate Room Type Rate Plan in Booking Engine

**PATCH** `/api/v1/booking-engine/properties/{propertyId}/room-rate-plans/room-types/{roomTypeId}/rate-plans/{ratePlanId}/activate-booking-engine`

Activates a specific room type + rate plan combination in the booking engine by setting `isActiveInBookingEngine` to `true`. This allows hoteliers to selectively enable specific room-meal plan combinations for sale in the booking engine.

#### Response
```json
{
  "success": true,
  "message": "Room type rate plan activated in booking engine successfully.",
  "data": {
    "id": 1,
    "roomTypeId": 1,
    "ratePlanId": 1,
    "isActiveInBookingEngine": true,
    "isAvailable": true,
    "priceAdjustment": null,
    // ... other room type rate plan fields
  }
}
```

### 5. Deactivate Room Type Rate Plan in Booking Engine

**PATCH** `/api/v1/booking-engine/properties/{propertyId}/room-rate-plans/room-types/{roomTypeId}/rate-plans/{ratePlanId}/deactivate-booking-engine`

Deactivates a specific room type + rate plan combination in the booking engine by setting `isActiveInBookingEngine` to `false`. This prevents the specific combination from being available for sale in the booking engine while keeping the rate plan itself active.

#### Response
```json
{
  "success": true,
  "message": "Room type rate plan deactivated in booking engine successfully.",
  "data": {
    "id": 1,
    "roomTypeId": 1,
    "ratePlanId": 1,
    "isActiveInBookingEngine": false,
    "isAvailable": true,
    "priceAdjustment": null,
    // ... other room type rate plan fields
  }
}
```

## Authentication & Authorization

All endpoints require authentication and appropriate permissions:
- **Read operations**: `SYSTEM_READ_ANY`, `ORGANIZATION_READ_ANY`, or `PROPERTY_READ_ANY`
- **Update operations**: `SYSTEM_UPDATE_ANY`, `ORGANIZATION_UPDATE_ANY`, or `PROPERTY_UPDATE_ANY`

## Error Responses

### 404 Not Found
```json
{
  "success": false,
  "message": "Rate plan with ID {ratePlanId} not found for this property."
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "User not found in request"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Insufficient permissions"
}
```

## Usage Examples

### Get all room types with active rate plans only
```bash
GET /api/v1/booking-engine/properties/123/room-rate-plans?active=true
```

### Get all room types with all rate plans
```bash
GET /api/v1/booking-engine/properties/123/room-rate-plans
```

### Activate a rate plan
```bash
PATCH /api/v1/booking-engine/properties/123/room-rate-plans/456/activate
```

### Deactivate a rate plan
```bash
PATCH /api/v1/booking-engine/properties/123/room-rate-plans/456/deactivate
```

### Activate a room type rate plan combination in booking engine
```bash
PATCH /api/v1/booking-engine/properties/123/room-rate-plans/room-types/789/rate-plans/456/activate-booking-engine
```

### Deactivate a room type rate plan combination in booking engine
```bash
PATCH /api/v1/booking-engine/properties/123/room-rate-plans/room-types/789/rate-plans/456/deactivate-booking-engine
```

