https://hotelkite.atlassian.net/browse/HX-7964
https://hotelkite.atlassian.net/browse/HX-7965
https://hotelkite.atlassian.net/browse/HX-7966
https://hotelkite.atlassian.net/browse/HX-7967
https://hotelkite.atlassian.net/browse/HX-7968
https://hotelkite.atlassian.net/browse/HX-7969
https://hotelkite.atlassian.net/browse/HX-7970
https://hotelkite.atlassian.net/browse/HX-7971
https://hotelkite.atlassian.net/browse/HX-7972
https://hotelkite.atlassian.net/browse/HX-7973
https://hotelkite.atlassian.net/browse/HX-7974
https://hotelkite.atlassian.net/browse/HX-7975
https://hotelkite.atlassian.net/browse/HX-7976
https://hotelkite.atlassian.net/browse/HX-7977
https://hotelkite.atlassian.net/browse/HX-7978
https://hotelkite.atlassian.net/browse/HX-7979
https://hotelkite.atlassian.net/browse/HX-8064
https://hotelkite.atlassian.net/browse/HX-7980
https://hotelkite.atlassian.net/browse/HX-7981
https://hotelkite.atlassian.net/browse/HX-8072
https://hotelkite.atlassian.net/browse/HX-8079
https://hotelkite.atlassian.net/browse/HX-8086
https://hotelkite.atlassian.net/browse/HX-8087
https://hotelkite.atlassian.net/browse/HX-8088
https://hotelkite.atlassian.net/browse/HX-8089
https://hotelkite.atlassian.net/browse/HX-8090
https://hotelkite.atlassian.net/browse/HX-8091
https://hotelkite.atlassian.net/browse/HX-8129
https://hotelkite.atlassian.net/browse/HX-8130
https://hotelkite.atlassian.net/browse/HX-8131
https://hotelkite.atlassian.net/browse/HX-8132
https://hotelkite.atlassian.net/browse/HX-8133
https://hotelkite.atlassian.net/browse/HX-8134
https://hotelkite.atlassian.net/browse/HX-8174
https://hotelkite.atlassian.net/browse/HX-8175
https://hotelkite.atlassian.net/browse/HX-8176
https://hotelkite.atlassian.net/browse/HX-8177
https://hotelkite.atlassian.net/browse/HX-8178
https://hotelkite.atlassian.net/browse/HX-8179
https://hotelkite.atlassian.net/browse/HX-8180
https://hotelkite.atlassian.net/browse/HX-8224
https://hotelkite.atlassian.net/browse/HX-8225
https://hotelkite.atlassian.net/browse/HX-8226
https://hotelkite.atlassian.net/browse/HX-8227
https://hotelkite.atlassian.net/browse/HX-8254
https://hotelkite.atlassian.net/browse/HX-8255
https://hotelkite.atlassian.net/browse/HX-8256
https://hotelkite.atlassian.net/browse/HX-8257
https://hotelkite.atlassian.net/browse/HX-8304
https://hotelkite.atlassian.net/browse/HX-8305
https://hotelkite.atlassian.net/browse/HX-8315
https://hotelkite.atlassian.net/browse/HX-8320
https://hotelkite.atlassian.net/browse/HX-8326
https://hotelkite.atlassian.net/browse/HX-8331
https://hotelkite.atlassian.net/browse/HX-8337
https://hotelkite.atlassian.net/browse/HX-8341
https://hotelkite.atlassian.net/browse/HX-8347
https://hotelkite.atlassian.net/browse/HX-8351
https://hotelkite.atlassian.net/browse/HX-8356
https://hotelkite.atlassian.net/browse/HX-8360
https://hotelkite.atlassian.net/browse/HX-8366
https://hotelkite.atlassian.net/browse/HX-8371
https://hotelkite.atlassian.net/browse/HX-8377


Based on my analysis of all 63 Jira stories, here's the complete feature list with functionality details:

---

## BOOKING ENGINE - ALL 63 FEATURES

### ADMIN PANEL CONFIGURATION FEATURES (19 Stories)

**1. HX-7964 - Operational Rules Configuration**
- Configure booking engine behavior and business rules
- Sub-features:
  - Set advance booking days (how far guests can book ahead)
  - Enable/disable same-day booking cut-off time
  - Customize menu names (e.g., "Rooms" → "Accommodations")
  - Control booking availability windows

**2. HX-7965 - Coupon Management**
- Create and manage promotional discount coupons
- Sub-features:
  - Create percentage discount coupons (e.g., 20% off)
  - Create fixed amount discount coupons (e.g., $50 off)
  - Set validity periods (start/end dates)
  - Set usage limits (max uses, one-time-per-user)
  - Track coupon usage and redemptions
  - Enable/disable coupons

**3. HX-7966 - Banner Management**
- Create and manage promotional banners on booking engine homepage
- Sub-features:
  - Upload banner images (JPG/PNG/WebP, max 5MB)
  - Drag-and-drop reorder banners
  - Enable/disable banners
  - Set banner display order
  - Maximum 10 banners per property

**4. HX-7967 - Notification Popup Management**
- Create and schedule notification popups for announcements
- Sub-features:
  - Create popup with title and message
  - Set display frequency (once per session, once per day, always)
  - Enable/disable popups
  - Maximum 500 character message
  - Display on booking engine homepage

**5. HX-7968 - Additional Charges Configuration**
- Configure taxes, fees, and deposits added to bookings
- Sub-features:
  - Add tax charges (percentage-based)
  - Add fixed fees (cleaning fee, service fee)
  - Add deposits
  - Enable/disable charges
  - Charge types: tax, service fee, cleaning fee, deposit
  - Calculation: percentage (0-100%) or fixed amount

**6. HX-7969 - Instant Booking Widget Configuration**
- Customize and generate embeddable booking widgets
- Sub-features:
  - Customize widget colors, size, and fields
  - Generate HTML/JavaScript embed code
  - Widget sizes: small (300x400), medium (400x600), large (600x800)
  - Real-time preview
  - Test widget functionality
  - Embed methods: iframe or JavaScript snippet

**7. HX-7970 - Plugin Integrations Management**
- Configure third-party plugins (analytics, chat, payment gateways)
- Sub-features:
  - Add Google Analytics tracking
  - Configure chat widgets
  - Enable/disable plugins
  - Supported plugins: Google Analytics, Facebook Pixel, chat widgets, payment gateways
  - Maximum 10 plugins per property

**8. HX-7971 - Refund Rules Configuration**
- Define cancellation and refund policies
- Sub-features:
  - Create flexible refund rules (100% refund if cancelled X days before)
  - Create moderate refund rules (50% refund)
  - Set no-show policy (0% refund)
  - Cancellation deadline in days before check-in
  - Policy types: flexible, moderate, strict, non-refundable

**9. HX-7972 - Room Package Management**
- Create room packages bundling accommodations with extras
- Sub-features:
  - Create breakfast packages
  - Create spa packages
  - Create activity packages
  - Enable/disable packages
  - Package types: breakfast, spa, activities, all-inclusive
  - Pricing: fixed surcharge or percentage markup

**10. HX-7973 - General Settings Configuration**
- Configure basic booking engine settings
- Sub-features:
  - Set default language (English, Spanish, French, German, Italian)
  - Set default currency (USD, EUR, GBP, JPY, AUD, CAD)
  - Add contact information (phone, email, address)
  - Configure policy links

**11. HX-7974 - Nearby Places Management (Backend)**
- Manage nearby attractions, restaurants, landmarks
- Sub-features:
  - Add places with name, type, distance, coordinates
  - Update place information
  - Delete places
  - Place types: restaurant, attraction, landmark, shopping, transport
  - Uses core.Place model (not booking-engine schema)

**12. HX-7975 - Nearby Places Management (Frontend UI)**
- Admin UI for managing nearby places
- Sub-features:
  - Add place via form
  - Edit existing places
  - Delete places with confirmation
  - View places list
  - Coordinate validation and preview

**13. HX-7976 - Property Location Management (Backend)**
- Manage property location and map settings
- Sub-features:
  - Set property coordinates (latitude/longitude)
  - Update address and location details
  - Configure map zoom level (1-20)
  - Set map type (roadmap, satellite, hybrid, terrain)

**14. HX-7977 - Property Location Management (Frontend UI)**
- Admin UI for location configuration
- Sub-features:
  - Enter address and coordinates
  - Configure map display settings
  - Preview location on map
  - Set zoom level and map type

**15. HX-7978 - Website Widget Management**
- Configure embeddable website widgets
- Sub-features:
  - Select widget layout (6 types: HORIZONTAL, STACKED, FLOATING, LARGE_BUTTON, SMALL_BUTTON, OVERLAY)
  - Customize theme color and tagline
  - Generate embed code (HTML/JavaScript)
  - Widget preview
  - Open in new window option

**16. HX-7979 - Website Widget E2E Tests**
- Automated testing for website widget
- Sub-features:
  - Test widget configuration
  - Test code generation
  - Test widget rendering
  - Validate configured appearance

**17. HX-7980 - Theme Template Management**
- Create and manage custom theme templates
- Sub-features:
  - Create custom theme templates
  - Apply template to property
  - Edit existing templates
  - Delete templates
  - 10 predefined templates available
  - Save templates with preview images

**18. HX-7981 - Places, Locations, Widget E2E Tests**
- Comprehensive E2E tests for three features
- Sub-features:
  - Test Places CRUD operations
  - Test Locations CRUD and filtering
  - Test Widget configuration and rendering
  - Validate all operations end-to-end

**19. HX-8064 - Theme Template Color Schemes**
- Define color schemes for predefined templates
- Sub-features:
  - Define color palettes for 10 templates
  - Map template names to color schemes
  - API returns default colors for templates
  - Templates: Modern Luxury, Classic Elegance, Ocean Breeze, Urban Chic, Nature Retreat, Sunset Romance, Minimalist White, Royal Purple, Mountain Lodge, Tropical Paradise

---

### GUEST BOOKING FLOW & SEARCH FEATURES (8 Stories)

**20. HX-8072 - Advanced Search & Discovery** ✅ IMPLEMENTED (Home Page)
- Powerful search interface with filters for finding rooms
- **Implementation Note:** Integrated into home page RoomsSection instead of separate search page for simplified user flow
- Sub-features:
  - ✅ Date range picker with calendar (in BookingWidget)
  - ✅ Guest count selector (adults, children, infants) (in BookingWidget)
  - ✅ Price range slider filter
  - ✅ Room type filter (checkboxes)
  - ✅ Meal plan filter (EP, CP, MAP, AP)
  - ✅ Amenities filter
  - ✅ Guest rating filter
  - ✅ Sort options (price, rating, size, popularity)
  - ✅ Active filter chips with remove option
  - ✅ Grid/list view toggle
  - ✅ No results state with suggestions
  - ✅ Real-time search results update
- **Status:** Fully implemented on home page. Dedicated `/search` page removed.

**21. HX-8079 - Room Booking Flow & Availability**
- Complete booking process from room selection to confirmation
- Sub-features:
  - Room details page with image gallery
  - Room information (size, bed type, occupancy, amenities)
  - Room view type selection (ocean, city, garden, pool)
  - Floor preference options
  - Real-time availability status
  - Price breakdown (base rate, taxes, total)
  - Guest information form
  - Payment options
  - Terms and conditions checkbox
  - Booking confirmation with reference number
  - QR code generation
  - Voucher download
  - Confirmation email

**22. HX-8086 - Dynamic Pricing Display**
- Transparent pricing with tax breakdown
- Sub-features:
  - Base room rate per night display
  - Number of nights calculation
  - Subtotal calculation
  - Tax breakdown (GST, service charge, tourism tax)
  - Discount amount display (if coupon applied)
  - Total amount in bold
  - Currency selector dropdown
  - Real-time price updates on date/guest changes
  - Coupon application with visual feedback
  - Original price strikethrough for discounts

**23. HX-8087 - Search Backend API**
- Robust search API for complex queries
- Sub-features:
  - Parse and validate filter parameters
  - Query inventory for availability
  - Apply booking restrictions (MIN_LOS, MAX_LOS, STOP_SELL)
  - Filter by price, room type, meal plan, amenities
  - Calculate total price with taxes
  - Sort results by criteria
  - Paginated results
  - Response time < 2 seconds
  - Support 1000+ concurrent requests

**24. HX-8088 - Multi-Currency Support**
- Display prices in multiple currencies
- Sub-features:
  - Currency selection by guest
  - Real-time currency conversion using exchange rates
  - Display currency symbol and code
  - Currency-specific rounding rules
  - Cache exchange rates for 1 hour
  - Daily exchange rate updates
  - Store original and converted amounts
  - Support 50+ currencies

**25. HX-8089 - Search & Booking E2E Tests**
- Comprehensive automated testing
- Sub-features:
  - Test basic search flow
  - Test advanced filters
  - Test sort and pagination
  - Test room details view
  - Test availability check
  - Test complete booking flow
  - Test payment processing
  - Test confirmation and email
  - Test error scenarios
  - Test mobile viewport
  - Cross-browser testing

**26. HX-8090 - Reservation Creation Backend API**
- Atomic reservation creation
- Sub-features:
  - Validate all required fields
  - Real-time availability check
  - Create/update Contact record
  - Create Reservation record
  - Create Payment record
  - Reduce inventory count
  - Generate booking reference number
  - Create voucher document
  - Send confirmation email
  - Transaction rollback on conflicts
  - Idempotency for retries
  - Response time < 3 seconds

**27. HX-8091 - Availability Check Backend API**
- Real-time availability checking
- Sub-features:
  - Query inventory for date range
  - Check MIN_LOS, MAX_LOS restrictions
  - Verify STOP_SELL rules
  - Calculate available room count
  - Return availability status (Available, Limited, Sold Out)
  - Include next available dates if sold out
  - Response time < 1 second
  - Handle concurrent checks with database locks
  - Prevent double bookings

---

### USER ACCOUNT & PROFILE MANAGEMENT FEATURES (6 Stories)

**28. HX-8129 - Guest Profile Management Dashboard**
- Manage guest profile information
- Sub-features:
  - Profile photo upload/change (max 5MB, JPG/PNG/WebP)
  - Personal information (name, email, phone, DOB, gender, nationality)
  - Contact preferences (email, SMS, WhatsApp notifications)
  - Language and currency preferences
  - Saved addresses (home, work, billing)
  - Emergency contact information
  - Profile completion percentage indicator
  - Form validation (email format, phone format)
  - Image crop/resize to 200x200px
  - Cloud storage upload (S3/Cloudinary)

**29. HX-8130 - Guest Preferences & Personalization**
- Save booking preferences for faster future bookings
- Sub-features:
  - Pre-select preferred room type
  - Pre-select preferred floor level
  - Pre-select preferred bed type
  - Pre-select preferred view type
  - Pre-fill dietary restrictions
  - Pre-fill accessibility requirements
  - Pre-fill special requests
  - Analyze booking history for preferences
  - Calculate preference confidence scores
  - Apply preferences to search results
  - Explicit vs. inferred preferences

**30. HX-8131 - Booking History & Voucher Access**
- View booking history and download vouchers
- Sub-features:
  - List all bookings (upcoming, past, cancelled)
  - Filter tabs (All, Upcoming, Past, Cancelled)
  - Booking cards with property, dates, room, status
  - View complete booking details
  - Guest and room details
  - Price breakdown and payment history
  - Cancellation policy display
  - Modification history
  - QR code for check-in
  - Download PDF voucher
  - Voucher includes booking details, QR code, property contact
  - Track voucher downloads

**31. HX-8132 - Social Login Integration**
- Login using Google/Facebook accounts
- Sub-features:
  - "Continue with Google" button
  - "Continue with Facebook" button
  - OAuth provider redirect
  - Request email, name, profile photo permissions
  - Create/update Contact record
  - Store OAuth provider ID
  - Store encrypted OAuth tokens
  - Link multiple social accounts
  - Update profile photo from social account
  - Generate JWT tokens
  - Create session

**32. HX-8133 - Guest Account Security & Privacy**
- Manage account security and privacy settings
- Sub-features:
  - View active sessions (device, location, last active)
  - Log out all devices
  - Connected social accounts list
  - Disconnect social accounts
  - Account deletion option
  - Data export (GDPR compliance)
  - Privacy settings (data sharing, marketing consent)
  - Invalidate JWT tokens
  - Generate JSON export of all data
  - Soft delete with data anonymization
  - Security alert emails

**33. HX-8134 - OTP-Based Guest Authentication**
- Secure login using OTP (email/SMS)
- Sub-features:
  - Enter email or phone number
  - Generate 6-digit OTP code
  - Send OTP via email or SMS
  - 10-minute OTP expiry
  - Rate limiting (3 OTP requests per 15 minutes)
  - OTP verification
  - Mark OTP as used (prevent reuse)
  - Generate JWT access token (24 hour expiry)
  - Generate JWT refresh token (30 day expiry)
  - Create session record
  - Account locking after 3 failed attempts
  - Security alert on failures

---

### PACKAGES, EXPERIENCES & ADD-ONS FEATURES (7 Stories)

**34. HX-8174 - Package Listing & Discovery**
- Browse and discover curated packages
- Sub-features:
  - List packages with images
  - Package name, description, highlights
  - Price per person/package
  - Inclusions list (rooms, meals, activities)
  - Duration and validity
  - "View Details" and "Book Now" buttons
  - Filter by category (Romantic, Adventure, Wellness, Family)
  - Sort by price, popularity, rating
  - Full package details page
  - Image gallery
  - Terms and conditions
  - Guest reviews and ratings
  - Similar packages section

**35. HX-8175 - Experience Booking System**
- Book experiences and activities
- Sub-features:
  - Select experience date and time slot
  - Specify number of participants
  - Add special requirements
  - Check availability and capacity
  - Create ExperienceBooking record
  - Send confirmation email
  - Generate booking voucher
  - Update inventory
  - Notify experience provider
  - Modify experience booking
  - Calculate price differences

**36. HX-8176 - Add-on Services Marketplace**
- Browse and purchase add-on services
- Sub-features:
  - Service categories (Dining, Spa, Transportation, Activities)
  - Service details (name, description, image, price, duration)
  - Availability status
  - "Add to Cart" button
  - Popular services section
  - Choose service date/time
  - Specify quantity
  - Add special requests
  - Shopping cart with total
  - Checkout process
  - Create AddOnServiceBooking records
  - Update service inventory
  - Notify service provider

**37. HX-8177 - Guest Itinerary Builder**
- Build and manage stay itinerary
- Sub-features:
  - Calendar view of stay dates
  - Booked services timeline
  - Available time slots
  - Drag-and-drop interface
  - "Add Activity" button
  - Daily schedule view
  - Avoid scheduling conflicts
  - View total cost
  - Save itinerary draft
  - Share with travel companions
  - Finalize and create all bookings
  - Process payments
  - Generate itinerary PDF
  - Sync with calendar apps

**38. HX-8178 - Transportation Services Booking**
- Book airport transfers and local travel
- Sub-features:
  - Service types (Airport Transfer, Local Travel, Car Rental)
  - Vehicle options (Sedan, SUV, Luxury)
  - Pricing per vehicle type
  - Capacity and luggage space
  - Pickup/drop-off location
  - Date and time selection
  - Flight details
  - Number of passengers
  - Luggage count
  - Special requests
  - Create TransportationBooking record
  - Assign vehicle and driver
  - Send confirmation with driver details
  - Send reminder 24 hours before

**39. HX-8179 - Package & Experience E2E Tests**
- Comprehensive E2E tests
- Sub-features:
  - Test package listing display
  - Test package filtering and sorting
  - Test package booking flow
  - Test payment processing
  - Test experience availability check
  - Test time slot selection
  - Test participant count validation
  - Test add-on cart functionality
  - Test checkout process
  - Test confirmation emails

**40. HX-8180 - Package & Add-on Analytics**
- Analytics for packages and add-ons
- Sub-features:
  - Package booking rate
  - Revenue by package
  - Popular packages ranking
  - Package conversion funnel
  - Average package value
  - Booking trends over time
  - Add-on attachment rate
  - Revenue by service category
  - Popular add-ons ranking
  - Add-on conversion rate
  - Average add-on value per booking
  - Service utilization rate
  - Track package/add-on views and bookings
  - Cart abandonment rate

---

### REVIEWS, SUPPORT & HELP CENTER FEATURES (4 Stories)

**41. HX-8224 - Help Center & FAQ System**
- Self-service help center with FAQs
- Sub-features:
  - Search bar for questions
  - FAQ categories (Booking, Payment, Cancellation, Check-in, Amenities)
  - Popular questions section
  - Contact support button
  - Live chat widget integration
  - Search with term highlighting
  - "Was this helpful?" feedback
  - Suggest related articles
  - "Contact Support" if no results
  - Full answer with formatting
  - Last updated date
  - Support 200+ FAQ articles

**42. HX-8225 - Group Booking Request System**
- Request group bookings (10+ rooms)
- Sub-features:
  - Event type selection (Wedding, Conference, Reunion, Corporate)
  - Number of rooms needed
  - Check-in and check-out dates
  - Expected guest count
  - Room type preferences
  - Meal plan requirements
  - Special requests (meeting rooms, catering)
  - Contact information
  - Budget range
  - Create GroupBlock record
  - Assign unique request ID
  - Send confirmation email
  - Notify sales team
  - Create sales follow-up task
  - Show estimated pricing

**43. HX-8226 - Gift Voucher Purchase & Redemption**
- Purchase and redeem gift vouchers
- Sub-features:
  - Voucher amount options (₹5000, ₹10000, ₹25000, Custom)
  - Voucher design templates
  - Recipient information (name, email)
  - Personal message field
  - Delivery date selector
  - Payment options
  - Generate unique voucher code
  - Create GiftVoucher record
  - Send voucher via email
  - Include voucher PDF with QR code
  - Set expiry date (1 year)
  - Validate voucher code
  - Check expiry and usage status
  - Apply voucher amount to booking
  - Show remaining balance (partial use)
  - Create VoucherRedemption record

**44. HX-8227 - Guest Reviews & Ratings System**
- Read and submit reviews
- Sub-features:
  - Overall rating (1-5 stars)
  - Rating breakdown by category (Cleanliness, Service, Location, Value)
  - Total review count
  - Individual reviews (guest name, date, rating, text)
  - Review photos (max 5)
  - Filter by rating, date, verified stays
  - Sort by most recent, highest rated, most helpful
  - "Write a Review" button
  - Rate overall experience
  - Rate individual categories
  - Write review text (min 50 characters)
  - Upload photos (max 5, 5MB each)
  - Submit anonymously or with name
  - Verify completed stay
  - Create GuestFeedback record
  - Moderation queue
  - Display after approval

---

### ANALYTICS, INTEGRATIONS & ADVANCED FEATURES (4 Stories)

**45. HX-8254 - Booking Analytics & Tracking**
- Track booking funnel analytics
- Sub-features:
  - Track page views (search, room details, booking form)
  - Track search queries and filters used
  - Track room type views and selections
  - Track add-to-cart events
  - Track booking form starts and completions
  - Track payment attempts and successes
  - Track booking abandonment points
  - Track time spent on each step
  - Track device and browser information
  - Conversion funnel visualization
  - Drop-off rates at each step
  - Average time to book
  - Popular search filters
  - Top performing room types
  - Revenue by source
  - Booking trends over time
  - Support 100,000+ events per day

**46. HX-8255 - Third-Party Integrations**
- Integrate third-party services
- Sub-features:
  - Google Maps integration (interactive map, nearby attractions, directions, street view)
  - Payment gateway integration (Stripe, Razorpay, PayPal, credit/debit cards, UPI, wallets)
  - Communication services (SendGrid for emails, Twilio for SMS, WhatsApp Business API)
  - Push notifications (future)
  - Secure credential storage
  - API rate limiting
  - Fallback mechanisms

**47. HX-8256 - Multi-Language Support (i18n)**
- Use booking engine in multiple languages
- Sub-features:
  - Language selector
  - Translate all UI text
  - Translate error messages
  - Translate email templates
  - Format dates according to locale
  - Format currency according to locale
  - Persist language preference
  - Update URL with language code
  - Supported languages: English, Hindi, Spanish, French, German, Arabic
  - RTL support for Arabic
  - Lazy load translations
  - Fallback to English

**48. HX-8257 - Advanced Search Features Backend APIs**
- Advanced search capabilities
- Sub-features:
  - Search by location/area
  - Filter by distance from landmarks
  - Search by specific amenities
  - Filter by accessibility features
  - Search by bed configuration
  - Filter by floor level
  - Search by view type
  - Natural language queries
  - Voice search (speech to text)
  - Highlight matching criteria
  - Show relevance score
  - Display "Best Match" badge
  - Sort by relevance
  - Show "Why this result?" explanation
  - Handle typos and synonyms

---

### ADVANCED BOOKING FEATURES (15 Stories)

**49. HX-8304 - Day Booking Backend APIs**
- Support day-use package bookings (no overnight stay)
- Sub-features:
  - Search day-use packages API
  - Check day-use availability
  - Create day-use booking
  - Validate facility capacity
  - Support time slots (check-in/check-out times)
  - Extend ExperienceBooking model (isDayUseOnly, checkInTime, checkOutTime)
  - Package components (pool, spa, restaurant access)
  - Real-time capacity management
  - QR code for facility access

**50. HX-8305 - Day Booking Frontend UI**
- User interface for day-use bookings
- Sub-features:
  - Search day-use packages
  - View package details (facilities, time restrictions, guest limits, photos)
  - Select time slot
  - Add optional services (spa treatment, meal upgrade, equipment rental)
  - Dynamic price updates
  - Complete booking
  - Receive confirmation with QR code
  - Mobile-responsive design

**51. HX-8315 - Room Comparison Tool**
- Side-by-side room comparison
- Sub-features:
  - Select 2-4 rooms for comparison
  - "Compare" button on room cards
  - Side-by-side comparison table
  - Compare room photos
  - Compare amenities (checkmarks vs X marks)
  - Compare size, bed type, max occupancy
  - Compare pricing across dates
  - Compare base rate, total price, price per night
  - Show savings percentage for promotions
  - Highlight unique features
  - "Book Now" from comparison view
  - Mobile vertical scroll format

**52. HX-8320 - Alternative Date Suggestions Backend APIs**
- Suggest alternative dates when unavailable
- Sub-features:
  - Track guest search sessions
  - Suggest 3-5 alternative date ranges (±7 days)
  - Prioritize dates with better rates
  - Respect minimum stay restrictions
  - Create SearchSession model
  - Analyze availability patterns
  - Calculate savings on alternative dates
  - API response time < 500ms

**53. HX-8326 - Alternative Date Suggestions Frontend UI**
- Display alternative date suggestions
- Sub-features:
  - "Alternative Dates Available" section
  - Show 3-5 suggestions
  - Display date range, price, savings
  - Select alternative date to update search
  - Show available rooms for selected date
  - Mobile-friendly card format
  - Easy tap targets

**54. HX-8331 - Social Proof & Urgency Features Backend APIs**
- Track and display social proof indicators
- Sub-features:
  - Track active viewers in real-time
  - Display "X people viewing" count
  - Track recent booking activity
  - Display "Booked 2 hours ago" messages
  - Generate urgency messages ("Only X rooms left")
  - Create ActiveViewer model (5-minute sessions)
  - Create BookingActivity model (24-hour display)
  - Real-time viewer count
  - Inventory-based urgency (threshold: 3 rooms)

**55. HX-8337 - Social Proof & Urgency Features Frontend UI**
- Display social proof and urgency indicators
- Sub-features:
  - Display active viewer count
  - Show recent booking activity
  - Display urgency messages ("Only X rooms left")
  - Show review count and rating
  - Real-time updates
  - Subtle design (not manipulative)
  - Polling optimization for performance

**56. HX-8341 - Room Upgrade Bidding Backend APIs**
- Allow guests to bid for room upgrades
- Sub-features:
  - Submit upgrade bid
  - Create RoomUpgradeBid model (PENDING, ACCEPTED, REJECTED, EXPIRED)
  - Create UpgradeRule model (minimum bid, auto-accept threshold)
  - Auto-accept bids above threshold
  - Manual bid review by staff
  - Expire unprocessed bids (24 hours)
  - Check upgrade availability
  - Process upgrade and payment
  - Only one active bid per reservation

**57. HX-8347 - Room Upgrade Bidding Frontend UI**
- User interface for upgrade bidding
- Sub-features:
  - View available upgrades
  - Display minimum bid amounts
  - Submit upgrade bid
  - View bid status (PENDING, ACCEPTED, REJECTED, EXPIRED)
  - Accept upgrade offer
  - Display updated reservation details
  - Clear instructions and tooltips

**58. HX-8351 - Last-Minute Deals Engine Backend APIs**
- Automatically offer last-minute discounts
- Sub-features:
  - Generate last-minute deals automatically
  - Apply tiered discounts (1 day = 30%, 3 days = 20%, 7 days = 10%)
  - Display deals in search results
  - "Last-Minute Deal" badge
  - Expire deals after booking or date passes
  - Daily deal generation job
  - Configurable discount tiers per property
  - Apply to base rates only

**59. HX-8356 - Last-Minute Deals Engine Frontend UI**
- Display last-minute deals
- Sub-features:
  - Display "Last-Minute Deal" badge
  - Show discount percentage
  - Display original price (strikethrough)
  - Display discounted price
  - Show savings amount

**60. HX-8360 - OTA Price Comparison Backend APIs**
- Compare direct booking rates with OTA prices
- Sub-features:
  - Fetch OTA price comparison data
  - Calculate "Best Price Guarantee"
  - Calculate percentage savings
  - Handle missing OTA rate data
  - Track price comparison snapshots (optional)
  - Use ChannelRate, BaseRate, ConnectedChannel models
  - Support multiple currencies
  - API response time < 500ms

**61. HX-8366 - OTA Price Comparison Frontend UI**
- Display OTA price comparisons
- Sub-features:
  - Display "Best Price Guarantee" badge
  - Show savings amount and percentage
  - Side-by-side comparison modal
  - Display direct rate and OTA rates
  - Show channel logos
  - Handle missing OTA data gracefully
  - Display data freshness indicators

**62. HX-8371 - Saved Searches & Wish Lists Backend APIs**
- Save searches and create wish lists
- Sub-features:
  - Save search criteria with custom name
  - Add property/room to wish list
  - Retrieve saved searches
  - Enable availability notifications
  - Delete saved items
  - Extend WaitlistEntry model or create SavedSearch model
  - Store search criteria in JSON format
  - Pagination support
  - API response time < 300ms

**63. HX-8377 - Saved Searches & Wish Lists Frontend UI**
- Manage saved searches and wish lists
- Sub-features:
  - "Save Search" button
  - Name search modal
  - Heart/bookmark icon for wish list
  - "My Searches" section
  - "My Wish List" section
  - Display search criteria and dates
  - Display current availability and pricing
  - Remove from wish list with confirmation
  - Enable/disable notifications toggle
  - Visual feedback on actions

---

## SUMMARY

**Total Features: 63**
- Admin Configuration: 19 features
- Guest Booking Flow: 8 features
- User Account: 6 features
- Packages & Experiences: 7 features
- Reviews & Support: 4 features
- Analytics & Advanced: 4 features
- Advanced Booking: 15 features

All features have complete acceptance criteria, business value, dependencies, and technical constraints defined in Jira.