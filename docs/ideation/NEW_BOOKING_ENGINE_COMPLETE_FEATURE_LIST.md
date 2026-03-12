# HotelKite-X Booking Engine - Complete Feature List

**Version:** 1.0  
**Date:** March 7, 2026  
**Purpose:** Comprehensive feature list for the new booking engine combining old engine features, HotelKite-X backend capabilities, current implementation, and advanced roadmap features.

---

## Architecture Overview

### Booking Engine Role
The booking engine is a **guest-facing direct booking interface** that allows hotel guests to:
- Search for available rooms
- View rates and packages
- Make reservations
- Manage their bookings
- Access their account

### Data Flow Architecture

**HotelKite-X Platform (Backend) → Booking Engine (Frontend)**

The booking engine **consumes data** from HotelKite-X platform and **does NOT manage** backend operations:

#### What HotelKite-X Manages (Backend):
- **Inventory Management:** Room counts, physical rooms, sellable units, block inventory
- **Rate Management:** Base rates, rate plans, pricing rules, derived rates, restrictions
- **Restriction Management:** MIN_LOS, MAX_LOS, STOP_SELL, CTA, CTD rules
- **Channel Distribution:** Syncing inventory/rates/restrictions to all sales channels
- **Property Configuration:** Room types, rate plans, amenities, policies
- **Booking Processing:** Reservation creation, payment processing, confirmation
- **Admin Operations:** All hotel staff and management functions

#### What Booking Engine Does (Frontend):
- **Query & Display:** Fetches and displays available inventory, rates, and restrictions
- **Guest Interface:** Provides search, booking flow, and account management UI
- **Booking Submission:** Collects guest information and submits booking requests
- **Read-Only Operations:** All data displayed is read-only from HotelKite-X APIs

### Key Prisma Schemas (HotelKite-X Backend)

#### Channel Manager Schema (`cm.prisma`)
- **Inventory Model:** Manages available room counts per room type per date
- **BaseRate Model:** Stores base rates for room types by date
- **ChannelRate Model:** Channel-specific rates with pricing models (STANDARD, OBP, RLO)
- **Restriction Model:** Manages booking restrictions (MIN_LOS, MAX_LOS, STOP_SELL, CTA, CTD)
- **ConnectedChannel Model:** Defines sales channels (OTAs, Booking Engine, GDS)

#### Core Schema (`core.prisma`)
- **Property Model:** Hotel property configuration
- **RoomType Model:** Room type definitions with physical and sellable counts
- **RatePlan Model:** Rate plan configurations (EP, CP, MAP, AP)
- **Room Model:** Individual physical rooms with operational status

#### Booking Engine Schema (`booking-engine.prisma`)
- **ThemeSetting Model:** Booking engine theme and branding
- **BookingEngineCoupon Model:** Coupon codes and promotions
- **RefundRule Model:** Cancellation and refund policies
- **PluginIntegration Model:** Third-party integrations (analytics, payment gateways)

### Important Terminology Clarifications

**"Inventory Management" in this document means:**
- ✅ Booking Engine: Query and display available inventory (read-only)
- ❌ NOT: Manage, update, or configure inventory (that's HotelKite-X responsibility)

**"Rate Management" in this document means:**
- ✅ Booking Engine: Query and display rates (read-only)
- ❌ NOT: Set rates, configure pricing rules, or manage rate plans (that's HotelKite-X responsibility)

**"Restriction Management" in this document means:**
- ✅ Booking Engine: Query and enforce restrictions during booking flow (read-only)
- ❌ NOT: Configure or update restrictions (that's HotelKite-X responsibility)

---

## 1. Core Booking Features

**Backend Models:**
- `Inventory` (cm.prisma) - Room availability per date
- `RoomType` (core.prisma) - Room type definitions
- `Room` (core.prisma) - Physical room details (viewType, floorId, positionStory)
- `Restriction` (cm.prisma) - MIN_LOS, MAX_LOS, STOP_SELL rules
- `BaseRate` (cm.prisma) - Base pricing per room type per date
- `ChannelRate` (cm.prisma) - Channel-specific rates

### Room Booking
- Real-time availability display (queries inventory from HotelKite-X)
- Real-time availability check
- Multi-room booking
- Date range selection
- Room rate display
- Dynamic pricing
- Alternative date suggestions
- Minimum stay requirements
- Maximum stay limits
- Calendar view booking
- Room type selection
- Occupancy-based search (adults, children, infants)
- Room configuration and customization
- Room comparison tool
- Room images and gallery
- Room amenities display
- Room size and bed type information
- Room view selection (ocean, city, garden, pool)
- Floor preference selection
- Room location preferences (near/away from elevator, quiet area)

### Search & Discovery
- Advanced search filters
- Price range filtering
- Room type filters
- Meal plan filters
- Amenities filters
- Guest rating filters
- Sort options (price, rating, size, popularity)
- Active filter chips with remove option
- Search results grid/list view toggle
- Results count display
- No results state with suggestions
- Flexible dates toggle
- Calendar view with pricing
- Price trend chart
- Best price indicators
- Weekend/weekday pricing display

### Availability Display
- Real-time availability display (read-only from HotelKite-X)
- Inventory status indicators
- Room type-wise availability display
- Availability indicators (available, limited, sold out)
- Sold out notifications
- Limited availability warnings
- Last room alerts
- Availability calendar view

**Note:** Inventory management (setting room counts, managing blocks, updating availability) is handled in HotelKite-X platform. The booking engine only queries and displays this data.

---

## 2. Pricing & Rate Display

**Backend Models:**
- `RatePlan` (core.prisma) - Rate plan configurations (EP, CP, MAP, AP, OTHER)
- `BaseRate` (cm.prisma) - Base rates per room type per date
- `ChannelRate` (cm.prisma) - Channel-specific rates with pricing models
- `Restriction` (cm.prisma) - Rate restrictions and rules
- `Property` (core.prisma) - Currency and tax configuration
- `Currency` (core.prisma) - Multi-currency support with exchange rates
- `ExchangeRate` (core.prisma) - Currency conversion rates

### Rate Plans Display
- Multiple rate plans display
- Rate plan selection
- Derived rate plans display
- Rack price display
- Minimum rates display
- Seasonal pricing display
- Dynamic pricing display
- Occupancy-based pricing display
- Length-of-stay discounts display
- Early bird discounts display
- Last-minute deals display
- Promotional rates display
- Member-exclusive pricing display
- Corporate rates display
- Group rates display
- OTA-wise rate comparison
- Best rate guarantee display

**Note:** Rate management (setting base rates, configuring rate plans, managing restrictions) is handled in HotelKite-X Channel Manager. The booking engine queries and displays these rates.

### Pricing Display
- Base room rates
- Extra adult charges
- Extra child charges
- Infant charges
- Tax breakdown display
- Total price calculation
- Price per night display
- Total stay cost
- Currency conversion
- Multi-currency support (USD, INR, EUR, BDT, etc.)
- Currency selector
- Savings calculator (vs OTA prices)
- Discount display
- Original vs discounted pricing

---

## 3. Meal Plans & Add-ons

**Backend Models:**
- `RatePlan` (core.prisma) - Meal plan types (EP, CP, MAP, AP, OTHER)
- `Package` (core.prisma) - Package definitions with inclusions, pricing rules, validity dates
- `AddOnService` (core.prisma) - Add-on services with type, price, applicability rules
- `AddOnServiceInventory` (core.prisma) - Inventory tracking for add-ons

### Meal Plans
- Room Only (EP)
- Breakfast included (CP)
- Half Board (MAP)
- Full Board (AP)
- All Inclusive plans
- Meal plan pricing
- Meal plan selection during booking
- Meal plan upgrade options

### Add-on Services
- Add-on marketplace
- Paid services display
- Active paid services filtering
- Add-on service selection
- Add-on charges calculation
- Per-person add-ons
- Per-night add-ons
- One-time add-ons
- Add-on categories (dining, spa, transportation, activities)
- Popular add-ons highlighting
- Add-on images and descriptions
- Add-on availability check

### Service Categories
- Dining services (breakfast, dinner packages, in-room dining)
- Spa & wellness services
- Transportation (airport transfers, car rental, chauffeur)
- Activities & experiences
- Room upgrades
- Special occasion packages
- Business services
- Family services (babysitting, kids club)

---

## 4. Packages & Experiences

**Backend Models:**
- `Package` (core.prisma) - Package definitions with components, pricing rules, validity dates
- `ExperienceBooking` (reservation.prisma) - Experience packages with time slots, pricing, blackout dates
- `ExperienceSpecialPrice` (reservation.prisma) - Special pricing for experiences by date
- `GuestItinerary` (to be added) - Guest-created itineraries with multi-property support
- `ItineraryItem` (to be added) - Individual items (stays, experiences, transportation) with propertyId for multi-property
- `ItineraryConflict` (to be added) - Smart conflict detection
- `TransportationService` (to be added) - Hotel shuttle buses, vans, transfers (scheduled/on-demand)
- `TransportationRoute` (to be added) - Routes between properties, airports, attractions
- `TransportationBooking` (to be added) - Guest bookings for transportation services
- Day booking features (to be added to schema)

### Package Booking
- Package listing
- Package details view
- Package availability check
- Package date selection
- Package booking flow
- Package images display
- Package inclusions list
- Package pricing (per night, total)
- Package capacity display
- Badge indicators (Most Popular, Best Value)
- Package comparison
- Dynamic package builder
- Custom package creation
- Package templates (Romantic, Family, Wellness, Adventure)
- Bundle discounts
- Package save & resume
- Package sharing

### Day Booking (Day Outing)
- Day package listing
- Day package availability
- Day package booking
- Day booking pricing
- Hourly booking options
- Day-use bookings
- Flexible check-in/check-out times
- Time slot selection
- Early check-in premium pricing
- Late check-out premium pricing
- Guaranteed time slots

### Experience Booking
- Experience listing
- Experience categories (Wellness, Adventure, Dining, Cultural)
- Experience details view
- Duration display
- Pricing per person/couple
- Time slot booking
- Availability status
- Experience images gallery
- Experience reviews
- Spa & wellness booking
- Dining reservations
- Activity scheduling
- Event tickets
- On-property activities
- Local experiences marketplace
- Third-party experience integration
- Curated collections
- Distance & duration information
- Instant confirmation

### Itinerary Builder
- Dynamic itinerary planner
- Drag-and-drop timeline
- Multi-day itinerary creation
- Smart scheduling with conflict detection
- Budget tracker
- Itinerary templates
- Shareable itineraries
- Collaborative editing
- Mobile itinerary access

**Storage Requirements for Itinerary Builder:**

**GuestItinerary Model (to be added):**
```
- id (BigInt, primary key)
- contactId (BigInt) - Guest who created the itinerary
- organizationId (Int, optional) - For chain hotels, links to hotel group
- name (String) - Itinerary name/title
- startDate (DateTime) - Itinerary start date
- endDate (DateTime) - Itinerary end date
- totalBudget (Decimal, optional) - Budget limit
- currentSpend (Decimal) - Current total cost
- status (Enum: DRAFT, CONFIRMED, COMPLETED, CANCELLED)
- isTemplate (Boolean) - Whether this is a template
- templateType (String, optional) - Romantic, Family, Wellness, Adventure
- shareToken (String, unique) - Token for sharing itinerary
- isPublic (Boolean) - Whether itinerary is publicly shareable
- collaborators (String[]) - Email addresses of collaborators
- isActive, createdAt, updatedAt
```

**ItineraryItem Model (to be added):**
```
- id (BigInt, primary key)
- itineraryId (BigInt) - Parent itinerary
- propertyId (Int) - Property where activity takes place (supports multi-property)
- itemType (Enum: STAY, EXPERIENCE, ACTIVITY, DINING, SPA, TRANSPORTATION, TRANSFER, CUSTOM)
- itemSubType (String, optional) - e.g., "BUS_SERVICE", "VAN_RENTAL", "AIRPORT_TRANSFER"
- reservationId (BigInt, optional) - Link to Reservation for STAY items
- experienceBookingId (Int, optional) - Link to ExperienceBooking if applicable
- packageId (Int, optional) - Link to Package if applicable
- transportationServiceId (Int, optional) - Link to TransportationService (new model)
- title (String) - Item title
- description (String, optional)
- scheduledDate (DateTime) - Date of activity
- startTime (String) - Start time (HH:MM)
- endTime (String) - End time (HH:MM)
- duration (Int) - Duration in minutes
- pickupLocation (String, optional) - For transportation items
- dropoffLocation (String, optional) - For transportation items
- location (String, optional) - Location/venue for activities
- capacity (Int, optional) - For transportation (seats available)
- vehicleType (String, optional) - BUS, VAN, CAR, TAXI
- cost (Decimal) - Cost of this item
- currency (String)
- status (Enum: PLANNED, CONFIRMED, COMPLETED, CANCELLED)
- notes (String, optional)
- sortOrder (Int) - Order in timeline
- isActive, createdAt, updatedAt
```

**TransportationService Model (to be added):**
```
- id (Int, primary key)
- propertyId (Int) - Property offering the service
- organizationId (Int, optional) - For chain-wide services
- serviceName (String) - e.g., "Hotel Shuttle Bus", "Airport Transfer Van"
- serviceType (Enum: SHUTTLE_BUS, PRIVATE_VAN, SHARED_VAN, CAR_RENTAL, TAXI)
- vehicleType (String) - BUS, VAN, CAR, LUXURY_CAR
- capacity (Int) - Number of seats
- isRecurring (Boolean) - For scheduled shuttle services
- scheduleType (Enum: ON_DEMAND, SCHEDULED, FIXED_ROUTE)
- availableRoutes (Json) - Array of routes with pickup/drop points
- operatingHours (Json) - Start and end times
- operatingDays (String[]) - Days of week
- pricePerPerson (Decimal, optional) - For shared services
- pricePerVehicle (Decimal, optional) - For private bookings
- advanceBookingRequired (Boolean)
- minimumBookingHours (Int) - How many hours in advance
- cancellationPolicy (String)
- amenities (String[]) - AC, WiFi, Refreshments, etc.
- driverIncluded (Boolean)
- isActive, createdAt, updatedAt
```

**TransportationRoute Model (to be added):**
```
- id (Int, primary key)
- transportationServiceId (Int)
- routeName (String) - e.g., "Hotel to Airport", "Property A to Property B"
- fromPropertyId (Int, optional) - Starting property
- toPropertyId (Int, optional) - Destination property
- fromLocation (String) - Pickup address/location
- toLocation (String) - Drop-off address/location
- fromCoordinates (Json) - {lat, lng}
- toCoordinates (Json) - {lat, lng}
- estimatedDuration (Int) - Minutes
- distance (Decimal) - Kilometers
- stops (Json[]) - Intermediate stops with coordinates
- isActive, createdAt, updatedAt
```

**TransportationBooking Model (to be added):**
```
- id (BigInt, primary key)
- itineraryItemId (BigInt) - Link to itinerary item
- transportationServiceId (Int)
- routeId (Int, optional)
- contactId (BigInt) - Guest making booking
- reservationId (BigInt, optional) - Associated reservation
- bookingDate (DateTime) - Date of service
- pickupTime (String) - HH:MM
- pickupLocation (String)
- dropoffLocation (String)
- numberOfPassengers (Int)
- vehicleType (String)
- specialRequests (String, optional) - Luggage, child seat, etc.
- driverName (String, optional)
- driverPhone (String, optional)
- vehicleNumber (String, optional)
- status (Enum: PENDING, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED)
- totalCost (Decimal)
- currency (String)
- isActive, createdAt, updatedAt
```

**ItineraryConflict Model (to be added):**
```
- id (BigInt, primary key)
- itineraryId (BigInt)
- item1Id (BigInt) - First conflicting item
- item2Id (BigInt) - Second conflicting item
- conflictType (Enum: TIME_OVERLAP, LOCATION_CONFLICT, BUDGET_EXCEEDED)
- conflictDetails (String)
- isResolved (Boolean)
- resolvedAt (DateTime, optional)
```

---

### Use Case Examples:

#### 1. Multi-Property Chain Hotel Stay:

**Scenario:** Guest wants to stay at 3 different properties in a hotel chain

**Itinerary:**
```
Day 1-3: Property A (Beach Resort)
  - Stay: Reservation at Beach Resort
  - Activity: Water sports, beach yoga
  - Transportation: Hotel shuttle bus to city center

Day 4-6: Property B (Mountain Lodge) 
  - Transportation: Inter-property transfer (Van service from Property A to B)
  - Stay: Reservation at Mountain Lodge
  - Activity: Hiking, spa treatments
  
Day 7-9: Property C (City Hotel)
  - Transportation: Inter-property transfer (Van service from Property B to C)
  - Stay: Reservation at City Hotel
  - Activity: City tours, shopping
  - Transportation: Airport transfer (Private van to airport)
```

**How it works:**
- `GuestItinerary.organizationId` links to hotel chain
- Each `ItineraryItem` with `itemType: STAY` has different `propertyId`
- Transportation items link properties together
- Guest sees unified itinerary across all properties
- Single booking, single payment, seamless experience

#### 2. Hotel Shuttle Bus Service:

**Scenario:** Hotel offers scheduled shuttle bus to airport and city center

**TransportationService Setup:**
```
Service: "Airport Shuttle Bus"
- serviceType: SHUTTLE_BUS
- vehicleType: BUS
- capacity: 25 seats
- scheduleType: SCHEDULED
- operatingHours: 6:00 AM - 10:00 PM
- operatingDays: [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
- pricePerPerson: $15
- Fixed departures: Every 2 hours
```

**Routes:**
```
Route 1: Hotel → Airport
- fromLocation: "Grand Hotel Main Entrance"
- toLocation: "International Airport Terminal 1"
- estimatedDuration: 45 minutes
- stops: ["City Center Mall", "Business District"]

Route 2: Hotel → City Center
- fromLocation: "Grand Hotel Main Entrance"
- toLocation: "City Center Shopping District"
- estimatedDuration: 30 minutes
```

**Guest Booking:**
- Guest adds shuttle to itinerary
- Selects route and departure time
- Books seat on scheduled bus
- Receives confirmation with pickup time
- Can track bus location on day of travel

#### 3. Private Van Rental for Family:

**Scenario:** Family of 6 wants private van for entire stay

**TransportationService Setup:**
```
Service: "Private Van with Driver"
- serviceType: PRIVATE_VAN
- vehicleType: VAN
- capacity: 8 seats
- scheduleType: ON_DEMAND
- pricePerVehicle: $200/day
- driverIncluded: true
- amenities: [AC, WiFi, Child Seats, Refreshments]
```

**Guest Itinerary:**
```
Day 1:
- 10:00 AM: Airport pickup (Van)
- 2:00 PM: Check-in at hotel
- 4:00 PM: Van to beach (30 min)
- 7:00 PM: Van to restaurant (20 min)

Day 2:
- 9:00 AM: Van to theme park (1 hour)
- 6:00 PM: Van back to hotel

Day 3:
- 11:00 AM: Check-out
- 12:00 PM: Van to airport
```

**How it works:**
- Single van booking for entire stay
- Multiple itinerary items reference same `TransportationBooking`
- Driver assigned for all trips
- Guest can modify pickup times
- Real-time tracking and communication with driver

#### 4. Inter-Property Transfer (Chain Hotels):

**Scenario:** Guest moving from beach property to mountain property

**TransportationRoute:**
```
Route: "Beach Resort to Mountain Lodge"
- fromPropertyId: Property A (Beach Resort)
- toPropertyId: Property B (Mountain Lodge)
- distance: 120 km
- estimatedDuration: 150 minutes
- stops: [
    {name: "Scenic Viewpoint", coordinates: {lat, lng}},
    {name: "Local Market", coordinates: {lat, lng}}
  ]
```

**Guest Experience:**
- Books transfer when planning multi-property stay
- Can choose departure time
- Option to add stops at viewpoint or market
- Luggage transferred automatically
- Seamless check-out/check-in coordination

#### 5. Recurring Shuttle Service:

**Scenario:** Hotel offers free shuttle to nearby attractions

**TransportationService:**
```
Service: "Complimentary Attraction Shuttle"
- serviceType: SHUTTLE_BUS
- scheduleType: FIXED_ROUTE
- pricePerPerson: $0 (complimentary)
- capacity: 15 seats
- operatingHours: 9:00 AM - 6:00 PM
- Departures: Every hour on the hour
```

**Routes:**
```
Route 1: Hotel → Beach → Shopping Mall → Hotel (Loop)
Route 2: Hotel → Museum → Art Gallery → Hotel (Loop)
```

**Guest Booking:**
- Reserve seat on specific departure
- Receive reminder 30 minutes before
- Can cancel up to 1 hour before
- Track shuttle location in real-time

---

## 5. User Management & Authentication

**Backend Data Storage:** Contact Model (`contacts.prisma` in CRM schema)

**Authentication Approach:**
- NO traditional username/password registration system
- Guests book WITHOUT creating an account upfront
- Guest identification via primary email OR mobile number provided during booking
- OTP-based authentication (email/SMS/WhatsApp) for post-booking access
- Guests can login with OTP to view/manage bookings and access account features
- Future: Full B2C mobile app with proper guest authentication system

**Contact Model Fields (CRM Schema):**
```
- id (BigInt, primary key)
- firstName (String, required)
- lastName (String, optional)
- email (String, optional)
- emailHash (String, unique, for identification)
- phone (String, optional)
- phoneHash (String, unique, for identification)
- addressLine1, addressLine2 (String, optional)
- city, state, country, postalCode (String, optional)
- documents (ContactDocument relation)
- reservations (Reservation relation)
- isActive, createdAt, updatedAt
```

**Key Architecture Notes:**
- Contact model = CRM for B2C guests (NOT auth.prisma User model which is for hotel staff only)
- Contact is GLOBAL - NOT scoped to any specific property or organization
- Used across ALL direct sales channels (booking engine, walk-in, phone bookings, etc.)
- Single source of truth for guest data across all properties
- Enables marketing, retention, guest preferences, communication history
- Linked to Reservation via `customerId` field
- One Contact can have multiple Reservations at different properties
- Guest can book at any property with single account
- Email and phone are globally unique across entire system

### User Registration & Login
- ✅ Guest user booking (no registration required) - **Backend: Contact created during booking**
- ✅ Email/phone identification - **Backend: Contact.email, Contact.phone, Contact.emailHash, Contact.phoneHash (globally unique)**
- ✅ OTP-based login - **Backend: OTP sent to Contact.email or Contact.phone**
- ✅ OTP verification - **Backend: Verify OTP and grant access to ALL bookings across ALL properties**
- ✅ Returning guest recognition - **Backend: Query Contact by emailHash or phoneHash (works across all properties)**
- ✅ Multi-property access - **Backend: Single login grants access to bookings at any property**
- ⚠️ Social login (Google, Facebook) - **Future feature for B2C app**
- ❌ Traditional user registration - **Not implemented (OTP-based approach instead)**
- ❌ Password management - **Not applicable (OTP-based authentication)**
- ❌ Session management - **To be implemented for OTP sessions**
- ❌ JWT authentication - **To be implemented for guest sessions**

**Missing Fields/Models for User Registration & Login:**

**ContactAuth Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt) - Link to Contact
- authProvider (Enum: OTP, GOOGLE, FACEBOOK, APPLE)
- providerId (String, optional) - Social login provider ID
- lastLoginAt (DateTime)
- lastLoginIp (String)
- loginCount (Int)
- isActive, createdAt, updatedAt
```

**ContactOTP Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt) - Link to Contact
- otpCode (String) - 6-digit OTP
- otpType (Enum: EMAIL, SMS, WHATSAPP)
- sentTo (String) - Email or phone number
- expiresAt (DateTime) - OTP expiry time
- isVerified (Boolean)
- verifiedAt (DateTime, optional)
- attempts (Int) - Number of verification attempts
- maxAttempts (Int) - Maximum allowed attempts (default: 3)
- isActive, createdAt
```

**ContactSession Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt) - Link to Contact
- sessionToken (String, unique) - JWT token
- deviceType (String) - MOBILE, DESKTOP, TABLET
- deviceInfo (Json) - Browser, OS, device details
- ipAddress (String)
- userAgent (String)
- expiresAt (DateTime)
- lastActivityAt (DateTime)
- isActive (Boolean)
- createdAt, updatedAt
```

### User Profile
- ✅ Personal information storage - **Backend: Contact.firstName, Contact.lastName**
- ✅ Contact details management - **Backend: Contact.email, Contact.phone**
- ✅ Address management - **Backend: Contact.addressLine1, addressLine2, city, state, country, postalCode**
- ✅ Document storage - **Backend: ContactDocument model (passport, ID, etc.)**
- ⚠️ Profile editor UI - **Frontend feature to be implemented**
- ⚠️ Mobile number change - **Frontend feature to be implemented**
- ❌ Email preferences - **Not yet in Contact model (needs to be added)**
- ❌ Communication settings - **Not yet in Contact model (needs to be added)**
- ❌ Marketing consent management - **Not yet in Contact model (needs to be added)**
- ❌ Accessibility preferences - **Not yet in Contact model (needs to be added)**

**Missing Fields in Contact Model (contacts.prisma):**

Add to existing `Contact` model:
```
- profilePhotoUrl (String, optional) - Profile picture URL
- dateOfBirth (DateTime, optional) - Guest date of birth
- gender (Enum: MALE, FEMALE, OTHER, PREFER_NOT_TO_SAY, optional)
- nationality (String, optional) - Country code (e.g., "US", "IN")
- languagePreference (String, optional) - Preferred language code (e.g., "en", "es")
- currencyPreference (String, optional) - Preferred currency (e.g., "USD", "EUR")
- timezone (String, optional) - Timezone (e.g., "America/New_York")
```

**ContactPreference Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt, unique) - One-to-one with Contact
- emailNotifications (Boolean, default: true)
- smsNotifications (Boolean, default: true)
- whatsappNotifications (Boolean, default: false)
- pushNotifications (Boolean, default: true)
- marketingEmails (Boolean, default: false)
- marketingConsent (Boolean, default: false)
- marketingConsentDate (DateTime, optional)
- promotionalOffers (Boolean, default: true)
- bookingReminders (Boolean, default: true)
- reviewRequests (Boolean, default: true)
- newsletterSubscription (Boolean, default: false)
- communicationFrequency (Enum: DAILY, WEEKLY, MONTHLY, NEVER, default: WEEKLY)
- isActive, createdAt, updatedAt
```

**ContactAccessibility Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt, unique) - One-to-one with Contact
- requiresWheelchairAccess (Boolean, default: false)
- requiresVisualAid (Boolean, default: false)
- requiresHearingAid (Boolean, default: false)
- requiresServiceAnimal (Boolean, default: false)
- mobilityAssistance (Boolean, default: false)
- accessibilityNotes (String, optional) - Additional requirements
- preferredFontSize (Enum: SMALL, MEDIUM, LARGE, EXTRA_LARGE, default: MEDIUM)
- highContrastMode (Boolean, default: false)
- screenReaderEnabled (Boolean, default: false)
- isActive, createdAt, updatedAt
```

### Guest Preferences
- ❌ Room type preferences - **Not yet in Contact model (needs to be added)**
- ❌ Floor preference - **Not yet in Contact model (needs to be added)**
- ❌ Bed type preference - **Not yet in Contact model (needs to be added)**
- ❌ Pillow menu selection - **Not yet in Contact model (needs to be added)**
- ❌ Room temperature preference - **Not yet in Contact model (needs to be added)**
- ❌ Minibar customization - **Not yet in Contact model (needs to be added)**
- ❌ Special requests - **Stored in Reservation model, not Contact**
- ❌ Dietary requirements - **Not yet in Contact model (needs to be added)**
- ❌ Accessibility requirements - **Not yet in Contact model (needs to be added)**
- ❌ Saved preferences - **Preference storage system needs to be designed**

**ContactRoomPreference Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt, unique) - One-to-one with Contact
- preferredRoomTypes (Int[]) - Array of RoomType IDs
- preferredFloor (Enum: GROUND, LOW, MIDDLE, HIGH, TOP, NO_PREFERENCE)
- avoidFloors (Int[]) - Array of floor numbers to avoid
- preferredBedType (Enum: SINGLE, DOUBLE, QUEEN, KING, TWIN, NO_PREFERENCE)
- extraBedRequired (Boolean, default: false)
- cribRequired (Boolean, default: false)
- preferredRoomView (Enum: OCEAN, CITY, GARDEN, POOL, MOUNTAIN, NO_PREFERENCE)
- preferredRoomLocation (Enum: NEAR_ELEVATOR, AWAY_FROM_ELEVATOR, QUIET_AREA, NEAR_POOL, NO_PREFERENCE)
- smokingPreference (Enum: NON_SMOKING, SMOKING, NO_PREFERENCE)
- petFriendlyRequired (Boolean, default: false)
- connectingRoomsRequired (Boolean, default: false)
- isActive, createdAt, updatedAt
```

**ContactAmenityPreference Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt, unique) - One-to-one with Contact
- preferredPillowType (Enum: SOFT, MEDIUM, FIRM, MEMORY_FOAM, FEATHER, NO_PREFERENCE)
- extraPillowsRequired (Int, default: 0)
- preferredRoomTemperature (Enum: COOL_18C, MODERATE_21C, WARM_24C, NO_PREFERENCE)
- minibarPreference (Enum: STOCKED, EMPTY, HEALTHY_OPTIONS, NO_ALCOHOL, NO_PREFERENCE)
- minibarCustomItems (String[], optional) - Specific items to stock
- bathrobeRequired (Boolean, default: false)
- slippersRequired (Boolean, default: false)
- extraTowelsRequired (Boolean, default: false)
- hypoallergenicBeddingRequired (Boolean, default: false)
- aromatherapyPreference (String, optional) - Lavender, Eucalyptus, etc.
- newspaperDelivery (Boolean, default: false)
- newspaperLanguage (String, optional)
- wakeUpCallPreference (Boolean, default: false)
- defaultWakeUpTime (String, optional) - HH:MM format
- isActive, createdAt, updatedAt
```

**ContactDietaryPreference Model (NEW - to be added to contacts.prisma):**
```
- id (BigInt, primary key)
- contactId (BigInt, unique) - One-to-one with Contact
- dietaryRestrictions (Enum[]) - VEGETARIAN, VEGAN, HALAL, KOSHER, GLUTEN_FREE, LACTOSE_FREE, NUT_ALLERGY, SHELLFISH_ALLERGY, DIABETIC, LOW_SODIUM, NONE
- foodAllergies (String[]) - Specific food allergies
- foodDislikes (String[]) - Foods to avoid
- cuisinePreferences (String[]) - Italian, Chinese, Indian, etc.
- spiceLevel (Enum: MILD, MEDIUM, SPICY, EXTRA_SPICY, NO_PREFERENCE)
- mealTimePreferences (Json) - {breakfast: "8:00 AM", lunch: "1:00 PM", dinner: "7:00 PM"}
- specialDietaryNotes (String, optional)
- isActive, createdAt, updatedAt
```

**Summary of Missing Models:**
1. ❌ `ContactAuth` - Social login and authentication tracking
2. ❌ `ContactOTP` - OTP generation and verification
3. ❌ `ContactSession` - JWT session management
4. ❌ `ContactPreference` - Communication and marketing preferences
5. ❌ `ContactAccessibility` - Accessibility requirements
6. ❌ `ContactRoomPreference` - Room preferences (type, floor, bed, view, location)
7. ❌ `ContactAmenityPreference` - In-room amenity preferences (pillow, temperature, minibar)
8. ❌ `ContactDietaryPreference` - Dietary restrictions and food preferences

**Summary of Missing Fields in Contact Model:**
1. ❌ `profilePhotoUrl` - Profile picture
2. ❌ `dateOfBirth` - Guest age/birthday
3. ❌ `gender` - Gender identity
4. ❌ `nationality` - Country of origin
5. ❌ `languagePreference` - Preferred language
6. ❌ `currencyPreference` - Preferred currency
7. ❌ `timezone` - Guest timezone

---

## 6. My Account & Booking Management

**Backend Models:**
- `Contact` (contacts.prisma) - Guest profile and information
- `Reservation` (reservation.prisma) - Booking details and status
- `Payment` (reservation.prisma) - Payment transactions
- `ReservationModificationLog` (reservation.prisma) - Booking change history
- `ReservationDocument` (reservation.prisma) - Vouchers and invoices

**Account Scope:**
- Guest account is GLOBAL across all properties and organizations
- Single login provides access to ALL bookings regardless of property
- One Contact record can have multiple Reservations at different properties
- Unified booking history shows reservations from ALL properties
- Guest can book at Property A today, Property B tomorrow with same account

### Account Dashboard
- Account header with user info
- Sidebar navigation
- Dashboard overview
- Quick actions
- Booking statistics (across all properties)
- Loyalty points display (organization-specific)
- Member status
- Total properties booked count
- Total organizations booked count

### Booking History
- Unified view of ALL bookings across ALL properties
- Upcoming bookings view (all properties)
- Completed bookings view (all properties)
- Cancelled bookings view (all properties)
- Booking history cards with property identification
- Property name display on each booking card
- Property location display on each booking card
- Organization name display (for chain hotels)
- Booking status filters
- Property filter (filter by specific property)
- Organization filter (filter by hotel chain)
- Booking search
- Date range filtering
- Booking details view
- Voucher download
- Invoice download
- Booking modification
- Booking cancellation

### Booking Details & Voucher
- Voucher header with booking reference
- Hotel information card
- Booking details card (dates, room, guests)
- QR code display
- Payment summary card
- Add-ons list
- Action buttons (modify, cancel, download)
- Cancellation policy display
- Print-friendly layout
- Email voucher
- SMS voucher
- Dynamic voucher generation

---

## 7. Cancellation & Refund Management

**Backend Models:**
- `RefundRule` (booking-engine.prisma) - Cancellation policies and refund rules
- `Reservation` (reservation.prisma) - Booking status, cancellationDate, cancellationReason, cancellationFee
- `Payment` (reservation.prisma) - Payment and refund transactions (type: SALE, REFUND)

### Cancellation Policy
- Cancellation policy display
- Policy-based rules
- Free cancellation periods
- Penalty structures
- No-show policies
- Modification rules
- Time-based refund rules
- Refund percentage rules
- Non-refundable booking options
- Flexible cancellation options

### Cancellation Flow
- Cancellation eligibility check
- Cancellation policy card
- Refund calculator (dynamic based on timing)
- Cancellation reason dropdown
- Confirmation checkbox
- Cancellation buttons (confirm/go back)
- Refund amount display
- Processing time information
- Cancellation confirmation
- Refund status tracking
- Refund details display

### Refund Processing
- Refund amount calculation
- Refund creation
- Refund processing
- Refund status check
- Refund to original payment method
- Refund timeline display
- Refund receipt generation
- Alternative refund options (credit voucher)
- Reschedule without penalty option

---

## 8. Coupons & Promotions

**Backend Models:**
- `BookingEngineCoupon` (booking-engine.prisma) - Coupon codes, discounts, validity, usage limits
- `NotificationPopup` (booking-engine.prisma) - Promotional popups
- Promotion management (to be added to schema)

### Coupon System
- Coupon code creation
- Coupon code validation
- Public coupons
- Private coupons
- Discount percentage configuration
- Discount amount configuration
- Coupon validity period
- Usage limit per coupon
- User-specific coupons
- Minimum booking value requirements
- Coupon redemption tracking
- Coupon application at checkout
- Coupon management (add/update/delete)
- Date-based coupon availability
- Room type restrictions
- Blackout dates
- Coupon analytics dashboard

### Promotions & Deals
- Promotional popups
- Deals banner
- Featured promotions
- Filter by status (active, upcoming, expired)
- Filter by discount type (percentage, fixed)
- Promo code cards
- Discount badges
- Validity dates display
- Terms & conditions
- Copy promo code functionality
- Newsletter signup for deals
- Promotional notifications
- Flash sales
- Limited-time offers
- Countdown timers
- Promotion scheduling
- Promotion conflict detection
- Promotion preview
- Promotion list management

---

## 9. Hotel Information & Content

**Backend Models:**
- `Property` (core.prisma) - Hotel details, name, description, star rating, policies
- `PropertyMedia` (core.prisma) - Images, videos, virtual tours (logo, favicon, gallery)
- `PropertyAmenity` (amenity.prisma) - Hotel amenities and facilities
- `NearbyLocation` (core.prisma) - Nearby locations (airports, stations, tourist places, shopping centers)
- `Place` (places.prisma) - Rich place information with descriptions, media, and contact details
- `Location` (booking-engine.prisma) - Booking engine-specific location display with distance info

### Property Information
- Hotel details display
- Hotel name and tagline
- Star rating display
- Hotel description
- Location information
- Address display
- Coordinates and map integration
- Check-in/check-out times
- Contact information
- Hotel policies display
- Child policy
- Pet policy
- Smoking policy
- Age restrictions

### Visual Content
- Hotel logo display
- Hero image/banner
- Image galleries
- Hotel exterior images
- Hotel interior images
- Room images (4+ per room)
- Amenity images
- Experience images
- 360-degree virtual tours
- Video content

### Amenities & Facilities
- Hotel amenities list
- Amenity icons
- Amenity descriptions
- Amenity categories
- Room amenities
- Property facilities
- Accessibility features

### Location Services
- Interactive map (Google Maps/Mapbox)
- Nearby locations by category (AIRPORT, TRAIN_STATION, BUS_STATION, TOURIST_ATTRACTION, SHOPPING_CENTER, etc.)
- Distance and travel time display
- Place descriptions with rich HTML content
- Place media gallery (images/videos)
- Place contact information (phone, email, website, address)
- Google Places integration (via googlePlaceId)
- Primary location marking
- Custom location labels
- Transportation information
- How to reach information

---

## 10. Reviews & Ratings

**Backend Models:**
- `ChannelReview` (reservation.prisma) - Reviews from OTAs and channels
- `GuestFeedback` (fom.prisma) - Direct guest feedback and ratings
- Review aggregation from third-party APIs (Booking.com, Google, TripAdvisor)

### Review Display
- Overall rating display
- Review count
- Rating distribution chart
- Detailed review cards
- Review text
- Reviewer name and country
- Reviewer avatar
- Review date
- Verified booking badges
- Traveler type (solo, couple, family, business)
- Hotel responses
- Helpful vote buttons

### Review Filtering
- Filter by rating (5-star, 4-star, etc.)
- Filter by traveler type
- Sort options (recent, helpful, rating)
- Popular reviews highlighting
- Review search

### Review Integration
- Booking.com reviews integration
- Google reviews integration
- TripAdvisor integration
- Review aggregation

---

## 11. Gift Vouchers

**Backend Models:**
- Gift voucher model (to be added to schema)
- `Payment` (reservation.prisma) - Voucher purchase transactions
- Voucher redemption tracking (to be added)

### Voucher Purchase
- Amount selector (preset + custom)
- Recipient form (name, email)
- Personal message input
- Delivery method selector (email, physical)
- Voucher preview
- Voucher design templates
- Payment processing
- Terms & conditions
- Purchase confirmation
- Voucher code generation
- Voucher validity period
- Voucher redemption
- Voucher balance check

---

## 12. Group Bookings

**Backend Models:**
- `GroupBlock` (reservation.prisma) - Group booking blocks with code, dates, status
- `GroupBlockRoom` (reservation.prisma) - Room allocations per date for group blocks
- `Reservation` (reservation.prisma) - Individual reservations linked to group block

### Group Booking Request
- Progress indicator
- Event type selector
- Date range picker
- Room requirements input
- Guest count calculator
- Special requests textarea
- Contact information form
- Summary panel
- Submit request functionality
- Group booking confirmation
- Group rate negotiation
- Group booking management

---

## 13. Help & Support

**Backend Models:**
- FAQ content (to be added to schema or managed via CMS)
- `GuestCommunicationLog` (fom.prisma) - Support communication history
- Support ticket system (to be added)

### Help Center
- Help search bar
- Category tabs (Booking, Payment, Cancellation, Check-in)
- FAQ accordion (40+ FAQs)
- Popular questions highlighting
- FAQ categories
- Detailed answers
- Contact support button
- Live chat trigger
- Support ticket system
- Email support
- Phone support
- 24/7 support availability

---

## 14. Notifications & Communication

**Backend Models:**
- `NotificationLog` (reservation.prisma) - All guest notifications (email, SMS, WhatsApp, push)
- `GuestCommunicationLog` (fom.prisma) - Communication history with guests
- Notification templates (to be added to schema)

### Guest Notifications
- Booking confirmation notifications
- Cancellation notifications
- Modification notifications
- Payment notifications
- Pre-arrival notifications
- Post-stay notifications
- Promotional notifications
- Offer notifications

### Notification Channels
- Email notifications
- SMS notifications
- WhatsApp notifications
- Push notifications (mobile app)
- In-app notifications

### Notification Templates
- Email templates
- SMS templates
- WhatsApp templates
- Customizable templates
- Multi-language templates

### Notification Management
- Notification preferences
- Notification frequency settings
- Opt-in/opt-out management
- Notification history

---

## 15. Theme & Customization

**Backend Models:**
- `ThemeSetting` (booking-engine.prisma) - Theme configuration, colors, logos, banners
- `BookingEngineSettings` (booking-engine.prisma) - General booking engine configuration
- `Banner` (booking-engine.prisma) - Banner management and scheduling

### Theme Management
- Theme template management
- Customizable theme settings
- Theme preview
- Theme selection
- Color customization
- Logo upload
- Favicon upload
- Banner management
- Banner image upload
- Banner positioning
- Banner scheduling
- Device preview (desktop, tablet, mobile)

### Booking Engine Settings
- General configuration
- URL settings
- Custom domains
- Booking flow customization
- Language preferences
- Currency preferences
- Date format settings
- Time zone settings

---

## 16. Widgets & Embeds

**Backend Models:**
- `InstantBookingWidget` (booking-engine.prisma) - Widget configuration and settings
- Widget embed code generation (backend API)

### Instant Booking Widget
- Quick booking widget
- Embeddable widget
- Widget customization
- Widget preview
- Widget code generation
- Date range selection
- Room type selection
- Guest count selection
- Real-time availability check
- Instant price calculation
- Widget test mode
- Widget device preview
- Embed code generation
- Widget enable/disable toggle

### Social Widgets
- Social media integration
- Share buttons
- Social proof widgets
- Instagram feed
- Facebook integration

---

## 17. Analytics & Tracking

**Backend Models:**
- `VisitorTracking` (booking-engine.prisma) - Visitor sessions and behavior
- `Reservation` (reservation.prisma) - Booking data for analytics
- `Payment` (reservation.prisma) - Revenue data
- Analytics aggregation tables (to be added)

### Visitor Analytics
- Visitor tracking
- Session tracking
- Unique visitors count
- Page views
- Bounce rate
- Time on site
- Traffic source tracking
- Conversion tracking
- Funnel analysis
- Visitor behavior analysis

### Booking Analytics
- Booking reports
- Revenue reports
- Occupancy reports
- Room night reports
- Average stay reports
- Rate plan performance reports
- Commission reports
- Date-wise booking reports
- Conversion rate tracking
- Abandonment rate tracking

---

## 18. Integration & Plugins

**Backend Models:**
- `PluginIntegration` (booking-engine.prisma) - Third-party plugin configurations
- `ConnectedChannel` (cm.prisma) - Channel manager integrations
- PMS integration configurations (to be added)

### Third-Party Integrations
- Plugin integration framework
- Analytics integration (Google Analytics, etc.)
- Marketing tool integration
- CRM integration
- Email marketing integration
- Payment gateway plugins
- Channel manager integration
- PMS integration (GEMS, IDS, Hotelogix)
- CRS (Central Reservation System)
- RMS (Revenue Management System)
- Google Hotel Ads integration
- Meta-search integration

---

## 19. Advanced Features (Roadmap)

**Backend Models:**
- AI recommendation engine (to be added)
- Dynamic pricing models (to be added)
- Upselling rules engine (to be added)
- Bidding system (to be added)

### AI-Powered Features
- AI trip planner
- AI itinerary builder
- Smart room recommendations
- Personalized package suggestions
- AI chatbot for booking assistance
- Intelligent search
- Predictive pricing
- Demand forecasting

### Dynamic Pricing Engine
- Demand-based pricing
- Booking pace analysis
- Historical demand patterns
- Competitor pricing analysis
- Time-based pricing (day of week, seasonal)
- Lead time pricing
- Guest-based pricing
- Length-of-stay pricing
- Channel-based pricing
- Real-time pricing calculation
- A/B testing for pricing strategies
- Price optimization algorithms

### Strategic Upselling
- Room upgrade suggestions
- Meal plan upgrades
- Package bundle suggestions
- Transportation add-ons
- Post-booking upsells
- Pre-arrival upsells
- In-stay upsells
- Stay extension offers
- Rule-based recommendations
- Conversion tracking

### Room Upgrade Bidding
- Bid submission interface
- Minimum bid amounts
- Automatic bid acceptance
- Bid expiry management
- Upgrade confirmation
- Refund on rejection
- Bidding analytics

### Last-Minute Deals
- Automated discount triggers
- Time-based escalation
- Flash sales (2-4 hours)
- Mobile-exclusive deals
- Email blast integration
- Geo-targeted offers
- Occupancy-based discounts
- Same-day booking deals

### Minimum Stay Incentives
- Dynamic minimum stay rules
- Weekend minimum stay
- Peak season requirements
- Incentive discounts (book 3 nights, get 10% off)
- Flexible override with premium pricing
- Blackout date management

---

## 20. Chain Hotel Capabilities

**Backend Models:**
- `Organization` (core.prisma) - Chain/brand management
- `Property` (core.prisma) - Multiple properties under one organization
- `Contact` (contacts.prisma) - Global guest profile across all properties
- `Reservation` (reservation.prisma) - Property-scoped bookings linked to global Contact

**Current Multi-Property Support:**
- ✅ Unified customer profile (Contact model is global)
- ✅ Cross-property booking (guest can book at any property with same account)
- ✅ Unified booking history (view all bookings from all properties in My Account)
- ✅ Property identification (each booking shows property name and location)
- ✅ Organization grouping (bookings grouped by hotel chain)
- ✅ Sequential booking (book Property A today, Property B tomorrow)

**Future Multi-Property Features:**
- ⏳ Simultaneous multi-property booking (book multiple properties in one transaction)
- ⏳ Multi-property search (search across all properties in organization)
- ⏳ Unified loyalty program (points accumulate across all properties in organization)
- ⏳ Shared guest wallet (credits usable at any property in organization)
- ⏳ Cross-property promotions (discounts valid across multiple properties)
- ⏳ Chain-wide packages (packages spanning multiple properties)
- ⏳ Property comparison (compare rooms/rates across properties)
- ⏳ Transfer between properties (seamless check-out/check-in coordination)
- ⏳ Inter-property transportation (shuttle services between properties)

---

## 21. Mobile & Responsive

**Backend Models:**
- Same models as desktop (responsive frontend only)
- Mobile-specific settings in `BookingEngineSettings` (booking-engine.prisma)
- Push notification configuration (to be added)

### Mobile Optimization
- Mobile-first responsive design
- Touch-optimized interface
- Mobile-specific screens
- Mobile account management
- Mobile payment optimization
- Mobile app integration
- Progressive Web App (PWA)
- Offline functionality
- Mobile push notifications

### Device Support
- Desktop optimization
- Tablet optimization
- Mobile phone optimization
- Cross-browser compatibility
- Responsive images
- Adaptive layouts

---

## 22. Localization & Multi-Language

**Backend Models:**
- `Property` (core.prisma) - Default language and locale settings
- Translation tables (to be added to schema)
- Content localization (to be managed via CMS or i18n system)

### Language Support
- Multi-language support
- Language selector
- Locale details
- Regional settings
- RTL language support
- Translation management
- Content localization

### Regional Features
- Country-specific features
- Regional payment methods
- Local currency support
- Regional tax handling
- Local regulations compliance

---

## 23. Security & Compliance

**Backend Models:**
- `User` (auth.prisma) - Staff authentication and authorization
- Session management (JWT tokens)
- Audit logs via `ReservationActivityLog` (reservation.prisma)
- GDPR compliance settings (to be added)

### Security Features
- SSL/TLS encryption
- Secure payment processing
- PCI DSS compliance
- Data encryption
- Session security
- IP blocking
- Fraud prevention
- GDPR compliance
- Privacy policy
- Cookie consent management
- Data protection

---

## 24. Performance & Optimization

**Backend Models:**
- Caching layer (Redis/in-memory)
- CDN configuration
- Database query optimization
- No specific schema models (infrastructure level)

### Performance Features
- Fast page load times
- Image optimization
- Code splitting
- Lazy loading
- Caching strategies
- CDN integration
- Minification
- Compression
- Performance monitoring

### SEO Optimization
- SEO-friendly URLs
- Meta tags
- Schema markup
- Sitemap generation
- Robots.txt
- Canonical URLs
- Open Graph tags
- Social media cards

---

## 25. Accessibility

**Backend Models:**
- Accessibility preferences in `Contact` model (to be added)
- Frontend implementation (no specific backend models)

### Accessibility Features
- WCAG compliance
- Keyboard navigation
- Screen reader support
- ARIA labels
- High contrast mode
- Font size adjustment
- Focus indicators
- Alt text for images
- Accessible forms
- Accessible modals

---

## 26. Error Handling & Validation

**Backend Models:**
- Error logging system (to be added)
- `ReservationActivityLog` (reservation.prisma) - System events and errors
- Validation rules (application logic level)

### Error Management
- Form validation
- Real-time validation
- Error messages
- Error recovery
- Fallback mechanisms
- Graceful degradation
- Error logging
- Error reporting

---

## 27. Testing & Quality Assurance

**Backend Models:**
- Test data fixtures
- Staging environment configurations
- No specific schema models (testing infrastructure)

### Testing Features
- Visual testing
- Responsive testing
- Animation testing
- Design system verification
- Cross-browser testing
- Performance testing
- Load testing
- Security testing
- Accessibility testing
- User acceptance testing

---

**Total Feature Categories:** 27  
**Total Features:** 350+

**Document Version:** 1.0  
**Last Updated:** March 7, 2026  
**Status:** Comprehensive Feature List for New Booking Engine

**Note:** CRM, Loyalty, and Marketing features have been moved to `CRM_AND_LOYALTY_FEATURES.md` as they are managed in HotelKite-X platform.

---

## Implementation Phases

### Phase 1 (Week 1) - Core Booking Engine

**1. Core Booking Features**
- Real-time availability display
- Real-time availability check
- Multi-room booking
- Date range selection
- Room rate display
- Calendar view booking
- Room type selection
- Occupancy-based search
- Room images and gallery
- Room amenities display
- Room size and bed type information

**2. Pricing & Rate Display**
- Multiple rate plans display
- Rate plan selection
- Base room rates
- Extra adult charges
- Extra child charges
- Tax breakdown display
- Total price calculation
- Price per night display
- Total stay cost
- Multi-currency support
- Currency selector

**3. Meal Plans**
- Room Only (EP)
- Breakfast included (CP)
- Half Board (MAP)
- Full Board (AP)
- Meal plan pricing
- Meal plan selection during booking

**4. User Management & Authentication**
- Guest user booking
- Email/phone identification
- OTP-based login
- OTP verification
- Returning guest recognition

**5. My Account & Booking Management**
- Account dashboard
- Upcoming bookings view
- Booking details view
- Voucher download
- Booking details card
- QR code display
- Payment summary card

**6. Hotel Information & Content**
- Hotel details display
- Hotel name and tagline
- Star rating display
- Hotel description
- Location information
- Address display
- Check-in/check-out times
- Contact information
- Hotel logo display
- Hero image/banner
- Image galleries
- Hotel amenities list
- Interactive map

**7. Search & Discovery**
- Advanced search filters
- Price range filtering
- Room type filters
- Sort options
- Search results grid/list view toggle
- Results count display

**8. Theme & Customization**
- Theme template management
- Color customization
- Logo upload
- Banner management

**9. Notifications & Communication**
- Booking confirmation notifications
- Email notifications
- SMS notifications

---

### Phase 2 (Week 2) - Advanced Features

**1. Packages & Experiences**
- Package listing
- Package details view
- Package availability check
- Package booking flow
- Experience listing
- Experience categories
- Experience details view
- Time slot booking

**2. Add-on Services**
- Add-on marketplace
- Add-on service selection
- Add-on charges calculation
- Per-person add-ons
- Per-night add-ons
- One-time add-ons

**3. Cancellation & Refund Management**
- Cancellation policy display
- Cancellation eligibility check
- Refund calculator
- Cancellation reason dropdown
- Cancellation confirmation
- Refund status tracking

**4. Coupons & Promotions**
- Coupon code validation
- Public coupons
- Discount percentage configuration
- Coupon validity period
- Coupon application at checkout
- Promotional popups
- Deals banner
- Promo code cards

**5. Reviews & Ratings**
- Overall rating display
- Review count
- Rating distribution chart
- Detailed review cards
- Review text
- Reviewer name and country
- Review date
- Verified booking badges

**6. Gift Vouchers**
- Amount selector
- Recipient form
- Personal message input
- Voucher preview
- Payment processing
- Voucher code generation

**7. Group Bookings**
- Event type selector
- Date range picker
- Room requirements input
- Guest count calculator
- Contact information form
- Submit request functionality

**8. Help & Support**
- Help search bar
- Category tabs
- FAQ accordion
- Contact support button

**9. Widgets & Embeds**
- Quick booking widget
- Widget customization
- Widget code generation
- Date range selection
- Real-time availability check

**10. Analytics & Tracking**
- Visitor tracking
- Session tracking
- Page views
- Conversion tracking
- Booking reports

**11. Integration & Plugins**
- Analytics integration
- Payment gateway plugins
- Channel manager integration

**12. Advanced Search Features**
- Meal plan filters
- Amenities filters
- Guest rating filters
- Active filter chips
- Flexible dates toggle
- Price trend chart

**13. User Profile**
- Profile editor
- Personal information update
- Contact details management
- Address management
- Document storage

**14. Guest Preferences**
- Room type preferences
- Floor preference
- Bed type preference
- Room view selection
- Dietary requirements

**15. Booking History**
- Completed bookings view
- Cancelled bookings view
- Booking status filters
- Booking search
- Date range filtering
- Invoice download
- Booking modification
- Booking cancellation

**16. Itinerary Builder**
- Dynamic itinerary planner
- Multi-day itinerary creation
- Budget tracker
- Shareable itineraries

**17. Transportation Services**
- Shuttle bus booking
- Private van rental
- Airport transfers
- Inter-property transfers

**18. Mobile & Responsive**
- Mobile-first responsive design
- Touch-optimized interface
- Mobile payment optimization

**19. Localization**
- Multi-language support
- Language selector
- Regional settings

**20. Security & Compliance**
- SSL/TLS encryption
- Secure payment processing
- Data encryption
- GDPR compliance

---

**Phase 1 Focus:** Essential booking flow, property information, basic user management  
**Phase 2 Focus:** Enhanced features, preferences, advanced booking options, integrations
