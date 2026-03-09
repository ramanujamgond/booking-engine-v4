# Booking Engine Setup Module - Jira Stories & Subtasks

**Project:** HX (HotelKiteX)  
**Epic:** HX-6752 - Booking Engine Settings & Configuration  
**Document Version:** 1.0  
**Date:** March 9, 2026  
**Total Stories:** 19 (7 Phase 1 + 11 Phase 2 + 1 Enhancement)

---

## Epic Information

**Epic Key:** HX-6752  
**Epic Name:** Booking Engine Settings & Configuration  
**Epic Status:** To Do

**Epic Description:**
This epic encompasses the complete booking engine settings and configuration system that enables hoteliers to customize and manage their direct booking channel. The system provides comprehensive control over appearance, booking rules, promotional tools, and integration settings to maximize direct bookings and revenue.

**Business Objectives:**
- Enable hoteliers to fully customize their booking engine appearance and branding without technical knowledge
- Provide flexible promotional tools (coupons, packages, experiences) to drive direct bookings and reduce OTA dependency
- Implement comprehensive refund and cancellation management to build guest trust and reduce support overhead
- Deliver instant booking widgets and embeddable tools to increase booking conversion rates by 25%
- Ensure seamless integration with third-party analytics and marketing tools

**Success Metrics:**
- 90% of hoteliers successfully customize their booking engine within first week of onboarding
- Direct booking conversion rate increases by 20% after implementing promotional tools
- Coupon redemption rate reaches 15% of total bookings
- Instant booking widget generates 30% of total direct bookings
- Zero critical configuration errors in production for 60 days
- Average booking engine page load time under 2 seconds

---

## PHASE 1: Core Setup Features (7 Stories)


### Story 1: Manage Booking Engine Theme Settings [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 10  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to customize the visual appearance of my booking engine through the HotelKite-X admin panel so that it matches my hotel's branding and provides a consistent guest experience.

**Important Context:**
- Theme management UI is built in HotelKite-X Admin Panel (NOT in booking engine)
- Booking engine is guest-facing and only consumes theme settings via API
- Guests cannot change themes - they see the theme configured by hotel admin
- Admin can select predefined templates OR create fully custom themes

**Acceptance Criteria:**

1. Admin can select from predefined theme templates (DEFAULT, TRADITIONAL, INDIAN, CORAL, LUXURY, NORDIC)
2. Admin can create custom theme by customizing:
   - Background colors (primary, secondary)
   - Text colors (primary, muted)
   - Accent color
   - CTA (Call-to-Action) button colors (primary, hover)
   - Border colors (primary, light)
   - Card background color
   - Warning/error colors
3. Admin can customize typography:
   - Font family for body text (sans-serif options)
   - Font family for headings
   - Font size options (if applicable)
4. Admin can customize border radius levels (sm, md, lg, xl, 2xl, pill)
5. Admin can customize shadow styles (sm, md)
6. Changes are saved to `ThemeSetting` model in booking-engine.prisma
7. Preview functionality shows changes in real-time within admin panel
8. Theme settings are automatically applied to booking engine frontend via API
9. Validation ensures color codes are valid hex values (#RRGGBB format)
10. Success/error messages are displayed appropriately
11. Each property has its own theme settings (property-specific)

**Technical Notes:**

- **Backend Models:** `ThemeSetting` (booking-engine.prisma)
- **API Endpoints:** 
  - GET `/api/booking-engine/theme/settings/:propertyId` - Fetch theme for property
  - POST `/api/booking-engine/theme/settings` - Create new theme
  - PUT `/api/booking-engine/theme/settings/:id` - Update existing theme
  - GET `/api/booking-engine/theme/templates` - Get predefined templates
- **Admin Panel Components:** ThemeSettingsForm, ColorPicker, FontSelector, ThemePreview, TemplateSelector
- **Booking Engine Integration:** Booking engine fetches theme on load and applies CSS variables dynamically
- **CSS Variables:** Uses CSS custom properties for dynamic theming (--color-bg, --color-text, --color-cta, etc.)
- **Predefined Templates:** 6 templates with pre-configured color schemes and typography

**Subtasks:**

#### Subtask 1.1: Create Theme Settings Form UI in Admin Panel [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build React form component in HotelKite-X admin panel for theme customization with color pickers, font selectors, and template dropdown
- **Acceptance Criteria:**
  - Form includes all theme customization fields (10+ color variables, 2 font families, border radius, shadows)
  - Color picker component with hex input validation for each color variable
  - Font family dropdown with preview for sans-serif and heading fonts
  - Template selection dropdown with 6 predefined templates (DEFAULT, TRADITIONAL, INDIAN, CORAL, LUXURY, NORDIC)
  - "Use Template" button to load predefined template values into form
  - "Create Custom" option to start from scratch
  - Form validation for all required fields
  - Property selector to choose which property's theme to edit

#### Subtask 1.2: Implement Theme Preview Component in Admin Panel [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Create real-time preview component in admin panel showing booking engine iframe with applied theme
- **Acceptance Criteria:**
  - Preview updates in real-time as admin changes settings
  - Shows booking engine homepage in iframe with applied theme
  - Displays header, buttons, cards, text with applied colors and fonts
  - Responsive preview toggle for desktop/tablet/mobile views
  - Preview uses CSS variable injection to show changes without saving
  - "Open in New Tab" button to view full booking engine with preview theme

#### Subtask 1.3: Integrate Theme Settings API in Admin Panel [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect admin panel form to backend API endpoints for saving/loading theme settings
- **Acceptance Criteria:**
  - Load existing theme settings for selected property on page load
  - Fetch predefined templates from API
  - Save theme settings on form submission (POST for new, PUT for update)
  - Handle API errors gracefully with user-friendly messages
  - Show loading states during API calls
  - Display success/error toast notifications
  - Optimistic UI updates for better UX

#### Subtask 1.4: Add Theme Settings Validation [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Implement client-side and server-side validation for theme settings
- **Acceptance Criteria:**
  - Validate hex color codes (format: #RRGGBB or #RGB)
  - Ensure all required color fields are filled
  - Validate font family selections are from allowed list
  - Validate border radius and shadow values are valid CSS units
  - Show inline validation errors below each field
  - Prevent form submission with invalid data
  - Backend validation mirrors frontend validation for security

#### Subtask 1.5: Integrate Theme API in Booking Engine [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Update booking engine to fetch and apply theme settings from backend API on load
- **Acceptance Criteria:**
  - Fetch theme settings via GET `/api/booking-engine/theme/settings/:propertyId` on booking engine load
  - Apply theme CSS variables dynamically to document root
  - Handle API errors gracefully (fallback to default theme)
  - Cache theme settings in session/local storage for performance
  - Remove demo theme switcher component (guest-facing)
  - Theme updates automatically when property changes (multi-property support)
  - Loading state while theme is being fetched

---


### Story 2: Manage Booking Engine Banners [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 8  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to upload and manage promotional banners for my booking engine so that I can showcase special offers, events, and property highlights to potential guests.

**Acceptance Criteria:**

1. Admin can upload banner images (JPG, PNG, WebP formats)
2. Admin can set display order for multiple banners
3. Admin can schedule banners with start and end dates
4. Admin can enable/disable banners without deleting them
5. Banner list shows all banners with preview thumbnails
6. Drag-and-drop interface for reordering banners
7. Image validation (max size 5MB, min dimensions 1920x600)
8. Banners are stored in S3 and URLs saved to `Banner` model
9. Active banners are displayed on booking engine homepage

**Technical Notes:**

- **Backend Models:** `Banner` (booking-engine.prisma)
- **API Endpoints:**
  - GET `/api/booking-engine/banners/:propertyId`
  - POST `/api/booking-engine/banners`
  - PUT `/api/booking-engine/banners/:id`
  - DELETE `/api/booking-engine/banners/:id`
- **Frontend Components:** BannerManager, BannerUpload, BannerList, BannerCard
- **File Storage:** AWS S3 bucket for banner images

**Subtasks:**

#### Subtask 2.1: Create Banner Upload Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build image upload component with drag-and-drop support and preview
- **Acceptance Criteria:**
  - Drag-and-drop file upload
  - Click to browse file selection
  - Image preview before upload
  - File type validation (JPG, PNG, WebP)
  - File size validation (max 5MB)
  - Image dimension validation (min 1920x600)
  - Progress indicator during upload
  - Upload to S3 via presigned URL

#### Subtask 2.2: Build Banner Management List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Create banner list component with thumbnail previews, status indicators, and action buttons
- **Acceptance Criteria:**
  - Display all banners in a grid/list view
  - Show thumbnail preview for each banner
  - Display banner status (active/inactive)
  - Show display order number
  - Edit and delete action buttons
  - Empty state when no banners exist

#### Subtask 2.3: Implement Banner Scheduling UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add date range picker for scheduling banner display periods
- **Acceptance Criteria:**
  - Start date and end date pickers
  - Validation: end date must be after start date
  - Optional scheduling (can be always active)
  - Visual indicator for scheduled vs always-active banners
  - Timezone-aware date handling

#### Subtask 2.4: Add Drag-and-Drop Reordering [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Implement drag-and-drop functionality for reordering banners
- **Acceptance Criteria:**
  - Drag-and-drop to reorder banners
  - Visual feedback during drag operation
  - Auto-save new order on drop
  - Update displayOrder field in database
  - Optimistic UI update

---


### Story 3: Preview Booking Engine on Multiple Devices [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 5  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to preview my booking engine on different device sizes (desktop, tablet, mobile) so that I can ensure it looks good and functions properly across all devices before publishing changes.

**Acceptance Criteria:**

1. Preview panel shows booking engine in iframe
2. Device selector switches between desktop (1920px), tablet (768px), and mobile (375px) views
3. Preview updates in real-time when theme settings change
4. Preview shows actual booking engine URL with applied settings
5. Orientation toggle for tablet/mobile (portrait/landscape)
6. Preview includes navigation controls (refresh, open in new tab)
7. Loading state while preview loads
8. Error handling if preview fails to load

**Technical Notes:**

- **Frontend Components:** DevicePreview, DeviceSelector, PreviewFrame
- **Preview URL:** Booking engine URL with preview query parameter
- **Responsive Breakpoints:** Desktop (1920px), Tablet (768px), Mobile (375px)

**Subtasks:**

#### Subtask 3.1: Create Device Preview Frame Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build iframe-based preview component with responsive sizing
- **Acceptance Criteria:**
  - Iframe loads booking engine URL
  - Responsive width/height based on selected device
  - Smooth transitions between device sizes
  - Loading spinner while iframe loads
  - Error message if iframe fails to load

#### Subtask 3.2: Build Device Selector UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Create device selector with desktop, tablet, and mobile options
- **Acceptance Criteria:**
  - Button group for device selection
  - Active device highlighted
  - Device icons for visual clarity
  - Orientation toggle for tablet/mobile
  - Keyboard navigation support

#### Subtask 3.3: Implement Real-Time Preview Updates [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect preview to theme settings changes for real-time updates
- **Acceptance Criteria:**
  - Preview updates when theme settings change
  - Debounced updates to avoid excessive reloads
  - Preserve scroll position during updates
  - Show "updating" indicator during refresh
  - Handle preview errors gracefully

---


### Story 4: Configure Booking Engine General Settings [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 5  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to configure general booking engine settings such as advance booking days, cut-off time, and menu names so that I can control booking rules and customize the booking experience.

**Acceptance Criteria:**

1. Admin can set advance booking days (how far in advance guests can book)
2. Admin can enable/disable cut-off time for same-day bookings
3. Admin can set cut-off time (HH:MM format) when enabled
4. Admin can customize room booking menu name (e.g., "Rooms", "Accommodations")
5. Settings are saved to `BookingEngineSetting` model
6. Validation ensures advance booking days is a positive integer
7. Validation ensures cut-off time is valid time format (HH:MM)
8. Settings are applied to booking engine frontend
9. Success/error messages displayed appropriately

**Technical Notes:**

- **Backend Models:** `BookingEngineSetting` (booking-engine.prisma)
- **API Endpoints:**
  - GET `/api/booking-engine/settings/:propertyId`
  - POST `/api/booking-engine/settings`
  - PUT `/api/booking-engine/settings/:id`
- **Frontend Components:** GeneralSettingsForm, TimePickerInput

**Subtasks:**

#### Subtask 4.1: Create General Settings Form UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build form component for general booking engine settings
- **Acceptance Criteria:**
  - Number input for advance booking days
  - Toggle switch for cut-off time enable/disable
  - Time picker for cut-off time (shown when enabled)
  - Text input for room booking menu name
  - Form validation for all fields
  - Help text explaining each setting

#### Subtask 4.2: Implement Time Picker Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Create reusable time picker component for cut-off time selection
- **Acceptance Criteria:**
  - 24-hour time format (HH:MM)
  - Dropdown or input-based selection
  - Validation for valid time format
  - Clear button to reset time
  - Keyboard navigation support

#### Subtask 4.3: Integrate General Settings API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect form to backend API for saving/loading general settings
- **Acceptance Criteria:**
  - Load existing settings on page load
  - Save settings on form submission
  - Handle API errors gracefully
  - Show loading states during API calls
  - Display success/error toast notifications
  - Optimistic UI updates

---


### Story 5: Configure Booking Engine URL Settings [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 8  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to configure custom URLs for my booking engine so that guests can access my booking engine through a branded domain and see a custom thank you page after booking.

**Acceptance Criteria:**

1. Admin can set custom booking engine URL (e.g., book.myhotel.com)
2. Admin can enable/disable custom thank you page
3. Admin can set custom thank you page URL when enabled
4. URL validation ensures proper format (domain or subdomain)
5. System supports both scenarios:
   - Unique URL per property (e.g., hotel1.com, hotel2.com)
   - Shared URL with property switcher (e.g., hotels.example.com?propertyId=123)
6. Settings are saved to `BookingEngineUrlSetting` model
7. URL uniqueness validation (no duplicate URLs)
8. DNS configuration instructions displayed to admin
9. Success/error messages displayed appropriately

**Technical Notes:**

- **Backend Models:** `BookingEngineUrlSetting` (booking-engine.prisma)
- **API Endpoints:**
  - GET `/api/booking-engine/url-settings/:propertyId`
  - POST `/api/booking-engine/url-settings`
  - PUT `/api/booking-engine/url-settings/:id`
- **Frontend Components:** UrlSettingsForm, UrlValidator, DnsInstructions

**Subtasks:**

#### Subtask 5.1: Create URL Settings Form UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build form component for booking engine URL configuration
- **Acceptance Criteria:**
  - Text input for custom booking engine URL
  - URL format validation (domain/subdomain)
  - Toggle switch for custom thank you page
  - Text input for thank you page URL (shown when enabled)
  - URL preview showing final booking engine URL
  - Help text with URL format examples

#### Subtask 5.2: Implement URL Validation Logic [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add client-side and server-side URL validation
- **Acceptance Criteria:**
  - Validate URL format (domain or subdomain)
  - Check URL uniqueness across properties
  - Validate thank you page URL format
  - Show inline validation errors
  - Prevent form submission with invalid URLs
  - Real-time validation as user types

#### Subtask 5.3: Add DNS Configuration Instructions [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Display DNS configuration instructions for custom domain setup
- **Acceptance Criteria:**
  - Show DNS records needed (CNAME or A record)
  - Copy-to-clipboard functionality for DNS values
  - Step-by-step setup instructions
  - Link to detailed documentation
  - Verification status indicator (pending/verified)

#### Subtask 5.4: Integrate URL Settings API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect form to backend API for saving/loading URL settings
- **Acceptance Criteria:**
  - Load existing URL settings on page load
  - Save URL settings on form submission
  - Handle API errors (duplicate URL, invalid format)
  - Show loading states during API calls
  - Display success/error toast notifications
  - Optimistic UI updates

---


### Story 6: Manage Additional Charges and Fees [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 5  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to configure additional charges and fees (such as service charges) that are automatically applied to bookings so that I can ensure all applicable fees are included in the final booking price.

**Acceptance Criteria:**

1. Admin can create new additional charges
2. Admin can set charge name (e.g., "Service Charge", "Tourism Tax")
3. Admin can set charge percentage (e.g., 10%)
4. Admin can set tax percentage on the charge (e.g., 18% GST on service charge)
5. Admin can enable/disable charges without deleting them
6. Charge list shows all configured charges with status
7. Admin can edit existing charges
8. Admin can delete charges (with confirmation)
9. Charges are saved to `AdditionalCharge` model
10. Active charges are automatically applied to bookings

**Technical Notes:**

- **Backend Models:** `AdditionalCharge` (booking-engine.prisma)
- **API Endpoints:**
  - GET `/api/booking-engine/additional-charges`
  - POST `/api/booking-engine/additional-charges`
  - PUT `/api/booking-engine/additional-charges/:id`
  - DELETE `/api/booking-engine/additional-charges/:id`
- **Frontend Components:** AdditionalChargesManager, ChargeForm, ChargeList

**Subtasks:**

#### Subtask 6.1: Create Additional Charges List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build list component showing all additional charges with status and actions
- **Acceptance Criteria:**
  - Display all charges in a table/list view
  - Show charge name, percentage, tax percentage, status
  - Enable/disable toggle for each charge
  - Edit and delete action buttons
  - Empty state when no charges exist
  - Confirmation dialog for delete action

#### Subtask 6.2: Build Charge Form Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Create form component for adding/editing additional charges
- **Acceptance Criteria:**
  - Text input for charge name
  - Number input for charge percentage (0-100)
  - Number input for tax percentage (0-100)
  - Toggle switch for active/inactive status
  - Form validation for all fields
  - Modal or drawer UI for form
  - Support both create and edit modes

#### Subtask 6.3: Integrate Additional Charges API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Connect UI to backend API for CRUD operations
- **Acceptance Criteria:**
  - Load all charges on page load
  - Create new charge via API
  - Update existing charge via API
  - Delete charge via API
  - Handle API errors gracefully
  - Show loading states during API calls
  - Display success/error toast notifications

---


### Story 7: Configure Meal Plans for Booking Engine Display [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 5  
**Sprint:** Phase 1 - Week 1

**Story Description:**

As a hotel administrator, I want to enable or disable specific meal plans (rate plans) for display on my booking engine so that I can control which rate plans are available for direct bookings without affecting other channels.

**Acceptance Criteria:**

1. Admin sees list of all property rate plans (EP, CP, MAP, AP, OTHER)
2. Each rate plan has a toggle switch for booking engine visibility
3. Toggle updates `isActiveInBookingEngine` flag in `RoomTypeRatePlan` model
4. Only enabled rate plans are shown on booking engine
5. Changes are saved immediately (auto-save)
6. Visual indicator shows which rate plans are currently active
7. Rate plan details displayed (name, type, description)
8. Bulk enable/disable option for all rate plans
9. Success/error messages displayed appropriately

**Important Note:** This feature does NOT create or manage rate plans. Rate plans are created in the Property Setup module. This feature only controls their visibility on the booking engine.

**Technical Notes:**

- **Backend Models:** `RatePlan`, `RoomTypeRatePlan` (core.prisma)
- **API Endpoints:**
  - GET `/api/rate-plans/:propertyId`
  - PUT `/api/rate-plans/:id/booking-engine-visibility`
  - PUT `/api/rate-plans/bulk-visibility`
- **Frontend Components:** MealPlansList, MealPlanToggle, BulkActions

**Subtasks:**

#### Subtask 7.1: Create Meal Plans List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build list component showing all rate plans with booking engine visibility toggles
- **Acceptance Criteria:**
  - Display all property rate plans in a list/table
  - Show rate plan name, type (EP/CP/MAP/AP), description
  - Toggle switch for each rate plan
  - Visual indicator for active/inactive status
  - Bulk enable/disable all button
  - Empty state if no rate plans exist
  - Help text explaining this only controls booking engine visibility

#### Subtask 7.2: Implement Auto-Save Toggle Logic [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add auto-save functionality when toggling rate plan visibility
- **Acceptance Criteria:**
  - Toggle switch updates immediately
  - API call triggered on toggle change
  - Optimistic UI update (instant feedback)
  - Revert on API error
  - Show saving indicator during API call
  - Display success/error toast notifications

#### Subtask 7.3: Add Bulk Enable/Disable Functionality [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Implement bulk actions to enable/disable all rate plans at once
- **Acceptance Criteria:**
  - "Enable All" button
  - "Disable All" button
  - Confirmation dialog for bulk actions
  - Bulk API call to update all rate plans
  - Loading state during bulk operation
  - Success/error toast notifications

---

## PHASE 2: Already Implemented Features (11 Stories)

**Note:** These features already have complete backend implementation. Frontend UI may need to be created or enhanced.


### Story 8: Manage Booking Engine Coupons [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 2

**Story Description:**

As a hotel administrator, I want to create and manage discount coupons for my booking engine so that I can offer promotional discounts to guests and drive direct bookings.

**Backend Status:** ✅ Fully implemented - `BookingEngineCoupon`, `BookingEngineCouponRoomType`, `BookingEngineCouponBlackoutDate`, `BookingEngineCouponUsage` models exist

**Acceptance Criteria:**

1. Admin can create new coupons with unique codes
2. Admin can set discount type (PERCENTAGE or FIXED_AMOUNT)
3. Admin can set discount value
4. Admin can set maximum usage limit
5. Admin can set validity period (start date, end date)
6. Admin can set applicable days (ALL_DAYS, WEEKDAYS, WEEKENDS, CUSTOM)
7. Admin can select applicable room types
8. Admin can add blackout dates
9. Admin can enable/disable coupons
10. Coupon list shows all coupons with status and usage stats
11. Admin can edit existing coupons
12. Admin can delete coupons (with confirmation)

**Technical Notes:**

- **Backend Models:** `BookingEngineCoupon`, `BookingEngineCouponRoomType`, `BookingEngineCouponBlackoutDate`, `BookingEngineCouponUsage` (booking-engine.prisma)
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** CouponManager, CouponForm, CouponList, BlackoutDatePicker

**Subtasks:**

#### Subtask 8.1: Create Coupon List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build list component showing all coupons with status, usage, and actions

#### Subtask 8.2: Build Coupon Form Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 5
- **Description:** Create comprehensive form for adding/editing coupons with all fields

#### Subtask 8.3: Implement Room Type Selection [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add multi-select component for choosing applicable room types

#### Subtask 8.4: Add Blackout Date Management [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Implement date picker for adding/removing blackout dates

#### Subtask 8.5: Integrate Coupon API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Connect UI to backend API for CRUD operations

---

### Story 9: View Coupon Analytics and Usage Reports [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 8  
**Sprint:** Phase 2 - Week 2

**Story Description:**

As a hotel administrator, I want to view analytics and usage reports for my booking engine coupons so that I can measure the effectiveness of promotional campaigns and make data-driven decisions.

**Backend Status:** ✅ Partially implemented - `BookingEngineCouponUsage` model tracks usage

**Acceptance Criteria:**

1. Dashboard shows coupon usage statistics
2. Metrics include: total redemptions, revenue generated, conversion rate
3. Filter by date range, coupon code, status
4. Chart showing usage trends over time
5. Top performing coupons list
6. Export reports to CSV/Excel
7. Real-time usage updates

**Technical Notes:**

- **Backend Models:** `BookingEngineCouponUsage` (booking-engine.prisma)
- **API Endpoints:** Need analytics endpoints
- **Frontend Components:** CouponAnalyticsDashboard, UsageChart, MetricsCards

**Subtasks:**

#### Subtask 9.1: Create Analytics Dashboard UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build dashboard with key metrics and charts

#### Subtask 9.2: Implement Usage Trend Chart [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add line/bar chart showing coupon usage over time

#### Subtask 9.3: Add Filtering and Export [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Implement date range filters and CSV export functionality

#### Subtask 9.4: Build Analytics API Endpoints [IMPL-B]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Create backend endpoints for coupon analytics data

---


### Story 10: Manage Promotional Notification Popups [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 8  
**Sprint:** Phase 2 - Week 2

**Story Description:**

As a hotel administrator, I want to create and manage promotional notification popups for my booking engine so that I can highlight special offers, announcements, and important information to guests.

**Backend Status:** ✅ Fully implemented - `NotificationPopup` model exists

**Acceptance Criteria:**

1. Admin can create new notification popups
2. Admin can set popup title and message
3. Admin can set popup type (INFO, WARNING, SUCCESS, PROMO)
4. Admin can schedule popups (start date, end date)
5. Admin can enable/disable popups
6. Popup list shows all popups with status
7. Admin can edit existing popups
8. Admin can delete popups (with confirmation)
9. Active popups are displayed on booking engine

**Technical Notes:**

- **Backend Models:** `NotificationPopup` (booking-engine.prisma)
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** PopupManager, PopupForm, PopupList, PopupPreview

**Subtasks:**

#### Subtask 10.1: Create Popup List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build list component showing all notification popups

#### Subtask 10.2: Build Popup Form Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create form for adding/editing notification popups

#### Subtask 10.3: Add Popup Preview [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Implement preview component showing how popup will appear

#### Subtask 10.4: Integrate Popup API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Connect UI to backend API for CRUD operations

---

### Story 11: Manage Refund Rules and Cancellation Policies [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 2

**Story Description:**

As a hotel administrator, I want to create and manage refund rules and cancellation policies for my booking engine so that guests understand the cancellation terms and refund amounts based on when they cancel.

**Backend Status:** ✅ Fully implemented - `RefundRule` model exists

**Acceptance Criteria:**

1. Admin can create multiple refund rules
2. Admin can set rule name (e.g., "Summer Policy", "Winter Policy")
3. Admin can set seasonal date ranges (from date, to date)
4. Admin can add blackout dates
5. Admin can set days before check-in threshold
6. Admin can set refund percentage (0-100%)
7. Admin can set display order for rules
8. Admin can enable/disable rules
9. Rule list shows all rules grouped by policy name
10. Admin can edit existing rules
11. Admin can delete rules (with confirmation)
12. Refund calculator preview shows refund amount based on rules

**Technical Notes:**

- **Backend Models:** `RefundRule` (booking-engine.prisma)
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** RefundRuleManager, RefundRuleForm, RefundRuleList, RefundCalculator

**Subtasks:**

#### Subtask 11.1: Create Refund Rule List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build list component showing all refund rules grouped by policy

#### Subtask 11.2: Build Refund Rule Form Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 5
- **Description:** Create comprehensive form for adding/editing refund rules

#### Subtask 11.3: Implement Blackout Date Management [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add date picker for managing blackout dates

#### Subtask 11.4: Add Refund Calculator Preview [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Build calculator showing refund amount based on rules

#### Subtask 11.5: Integrate Refund Rule API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Connect UI to backend API for CRUD operations

---


### Story 12: Manage Plugin Integrations [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 3

**Story Description:**

As a hotel administrator, I want to configure third-party plugin integrations (Google Analytics, Facebook Pixel, etc.) for my booking engine so that I can track visitor behavior, conversions, and marketing campaign performance.

**Backend Status:** ✅ Fully implemented - `PluginIntegration` model exists

**Acceptance Criteria:**

1. Admin can enable/disable plugin integrations
2. Supported plugins: Google Tag Manager, Google Analytics, Facebook Pixel, Interakt, WhatsApp, Clarity
3. Admin can configure plugin-specific settings (tracking IDs, API keys)
4. Plugin list shows all available plugins with status
5. Configuration form validates required fields per plugin type
6. Admin can test plugin integration
7. Integration status indicator (active/inactive/error)
8. Help documentation for each plugin setup

**Technical Notes:**

- **Backend Models:** `PluginIntegration` (booking-engine.prisma)
- **Plugin Types:** GOOGLE_TAG_MANAGER, GOOGLE_ANALYTICS, FACEBOOK_PIXEL, INTERAKT, WHATSAPP, CLARITY
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** PluginManager, PluginCard, PluginConfigForm

**Subtasks:**

#### Subtask 12.1: Create Plugin List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build list/grid showing all available plugins with status

#### Subtask 12.2: Build Plugin Configuration Forms [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 5
- **Description:** Create plugin-specific configuration forms with validation

#### Subtask 12.3: Add Plugin Testing Functionality [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Implement test button to verify plugin integration

#### Subtask 12.4: Create Plugin Documentation [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Add help documentation for each plugin setup

#### Subtask 12.5: Integrate Plugin API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Connect UI to backend API for CRUD operations

---

### Story 13: Configure Instant Booking Widget [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 3

**Story Description:**

As a hotel administrator, I want to configure and generate an instant booking widget that can be embedded on my hotel website so that guests can check availability and make bookings without leaving my website.

**Backend Status:** ✅ Fully implemented - `InstantBookingWidgetSettings` model exists

**Acceptance Criteria:**

1. Admin can customize widget color (hex color picker)
2. Admin can select widget position (BOTTOM_LEFT, BOTTOM_RIGHT)
3. Admin can select widget design template (TEMPLATE_1 through TEMPLATE_7)
4. Admin can enable/disable widget
5. System generates embed code (JavaScript snippet)
6. Admin can copy embed code to clipboard
7. Widget preview shows how it will appear on website
8. Widget settings are saved to `InstantBookingWidgetSettings` model
9. Generated snippet code includes property-specific configuration

**Technical Notes:**

- **Backend Models:** `InstantBookingWidgetSettings` (booking-engine.prisma)
- **Widget Positions:** BOTTOM_LEFT, BOTTOM_RIGHT
- **Widget Designs:** TEMPLATE_1 to TEMPLATE_7
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** WidgetConfigurator, WidgetPreview, CodeSnippet

**Subtasks:**

#### Subtask 13.1: Create Widget Configuration Form [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build form for customizing widget appearance and behavior

#### Subtask 13.2: Implement Widget Preview [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create real-time preview showing widget on sample website

#### Subtask 13.3: Build Code Snippet Generator [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Generate JavaScript embed code with copy-to-clipboard

#### Subtask 13.4: Add Template Selector [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create template selector with visual previews of all 7 designs

#### Subtask 13.5: Integrate Widget API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect UI to backend API for saving/loading widget settings

---


### Story 14: View Booking Engine Visitor Analytics [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 3

**Story Description:**

As a hotel administrator, I want to view visitor analytics for my booking engine so that I can understand guest behavior, track conversion rates, and optimize my booking engine performance.

**Backend Status:** ✅ Fully implemented - `VisitorDetails` model exists

**Acceptance Criteria:**

1. Dashboard shows key metrics: total visitors, unique visitors, page views, conversion rate
2. Chart showing visitor trends over time
3. Device type breakdown (desktop, tablet, mobile)
4. Traffic source analysis (direct, referral, search)
5. Top visited pages
6. Filter by date range
7. Export analytics data to CSV/Excel
8. Real-time visitor count

**Technical Notes:**

- **Backend Models:** `VisitorDetails` (booking-engine.prisma)
- **API Endpoints:** Need analytics aggregation endpoints
- **Frontend Components:** AnalyticsDashboard, VisitorChart, MetricsCards, DeviceBreakdown

**Subtasks:**

#### Subtask 14.1: Create Analytics Dashboard UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 5
- **Description:** Build dashboard with key metrics and visualizations

#### Subtask 14.2: Implement Visitor Trend Chart [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Add chart showing visitor trends over time

#### Subtask 14.3: Add Device and Source Breakdown [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create pie/donut charts for device types and traffic sources

#### Subtask 14.4: Build Analytics API Endpoints [IMPL-B]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Create backend endpoints for analytics aggregation

---

### Story 15: Manage Packages [IMPL-B]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 21  
**Sprint:** Phase 2 - Week 4

**Story Description:**

As a hotel administrator, I want to create and manage packages (room + add-ons bundles) for my booking engine so that I can offer attractive deals and increase average booking value.

**Backend Status:** ✅ Fully implemented - `Package` model exists in core.prisma

**Acceptance Criteria:**

1. Admin can create new packages
2. Admin can set package name and description
3. Admin can define package components (room nights, meals, activities)
4. Admin can set pricing rules (fixed price, discount on components)
5. Admin can set validity period (valid from, valid to)
6. Admin can link package to specific rate plan
7. Admin can enable/disable packages
8. Package list shows all packages with status
9. Admin can edit existing packages
10. Admin can delete packages (with confirmation)

**Technical Notes:**

- **Backend Models:** `Package` (core.prisma)
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** PackageManager, PackageForm, PackageList, ComponentBuilder

**Subtasks:**

#### Subtask 15.1: Create Package List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build list component showing all packages

#### Subtask 15.2: Build Package Form Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 8
- **Description:** Create comprehensive form for adding/editing packages

#### Subtask 15.3: Implement Component Builder [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 5
- **Description:** Build UI for defining package components (room, meals, activities)

#### Subtask 15.4: Add Pricing Rule Configuration [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create pricing rule builder with multiple pricing strategies

#### Subtask 15.5: Integrate Package API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect UI to backend API for CRUD operations

---

### Story 16: Manage Packages UI [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 4

**Story Description:**

As a hotel administrator, I want a user-friendly interface to manage packages on my booking engine so that I can easily create, edit, and organize package offerings without technical knowledge.

**Backend Status:** ✅ Backend fully implemented - Frontend UI needs to be created

**Acceptance Criteria:**

1. Package dashboard shows all packages in grid/list view
2. Visual package cards with thumbnail images
3. Quick actions: enable/disable, edit, delete, duplicate
4. Drag-and-drop to reorder packages
5. Bulk actions: enable/disable multiple packages
6. Search and filter packages by status, validity, price range
7. Package preview modal showing guest-facing view
8. Package performance metrics (views, bookings, revenue)
9. Sort options (name, price, popularity, date created)
10. Empty state with "Create Package" CTA

**Technical Notes:**

- **Backend Models:** `Package` (core.prisma) - Already implemented
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** PackageDashboard, PackageCard, PackagePreview, BulkActions, PackageMetrics

**Subtasks:**

#### Subtask 16.1: Create Package Dashboard UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build main dashboard with grid/list view toggle and package cards
- **Acceptance Criteria:**
  - Grid and list view options
  - Package cards with thumbnail, name, price, status
  - Quick action buttons on each card
  - Responsive layout for all screen sizes
  - Loading states and empty state

#### Subtask 16.2: Implement Package Search and Filters [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add search bar and filter options for packages
- **Acceptance Criteria:**
  - Search by package name
  - Filter by status (active/inactive)
  - Filter by validity period
  - Filter by price range
  - Clear all filters button
  - Active filter chips display

#### Subtask 16.3: Add Drag-and-Drop Reordering [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Implement drag-and-drop functionality for package ordering
- **Acceptance Criteria:**
  - Drag-and-drop to reorder packages
  - Visual feedback during drag
  - Auto-save new order
  - Optimistic UI update

#### Subtask 16.4: Build Package Preview Modal [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create modal showing guest-facing package preview
- **Acceptance Criteria:**
  - Shows package as guests will see it
  - Displays all package components
  - Shows pricing breakdown
  - Responsive preview for different devices

#### Subtask 16.5: Add Package Metrics Dashboard [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Display package performance metrics
- **Acceptance Criteria:**
  - Show views, bookings, revenue per package
  - Conversion rate calculation
  - Date range filter for metrics
  - Export metrics to CSV

#### Subtask 16.6: Implement Bulk Actions [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Add bulk enable/disable and delete functionality
- **Acceptance Criteria:**
  - Multi-select checkboxes
  - Bulk enable/disable button
  - Bulk delete with confirmation
  - Select all/deselect all option

---


### Story 17: Manage Experiences [IMPL-B]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 21  
**Sprint:** Phase 2 - Week 5

**Story Description:**

As a hotel administrator, I want to create and manage experience bookings (spa, dining, activities) for my booking engine so that guests can book experiences along with their room reservations and I can generate additional revenue.

**Backend Status:** ✅ Fully implemented - `ExperienceBooking`, `ExperienceSpecialPrice` models exist in reservation.prisma

**Acceptance Criteria:**

1. Admin can create new experiences
2. Admin can set experience name, description, and category
3. Admin can upload experience images
4. Admin can set pricing (per person, per couple, per group)
5. Admin can define time slots and duration
6. Admin can set capacity limits per time slot
7. Admin can add special pricing for specific dates
8. Admin can add blackout dates
9. Admin can enable/disable experiences
10. Experience list shows all experiences with status
11. Admin can edit existing experiences
12. Admin can delete experiences (with confirmation)

**Technical Notes:**

- **Backend Models:** `ExperienceBooking`, `ExperienceSpecialPrice` (reservation.prisma)
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** ExperienceManager, ExperienceForm, ExperienceList, TimeSlotBuilder

**Subtasks:**

#### Subtask 17.1: Create Experience List UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build list component showing all experiences with status and actions
- **Acceptance Criteria:**
  - Display all experiences in grid/list view
  - Show experience name, category, price, status
  - Enable/disable toggle for each experience
  - Edit and delete action buttons
  - Empty state when no experiences exist

#### Subtask 17.2: Build Experience Form Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 8
- **Description:** Create comprehensive form for adding/editing experiences
- **Acceptance Criteria:**
  - Text inputs for name and description
  - Category selector (Wellness, Adventure, Dining, Cultural)
  - Image upload with preview
  - Pricing inputs (per person, per couple, per group)
  - Duration input (hours/minutes)
  - Capacity limit input
  - Form validation for all fields

#### Subtask 17.3: Implement Time Slot Builder [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 5
- **Description:** Build UI for defining available time slots
- **Acceptance Criteria:**
  - Add multiple time slots per day
  - Set start and end time for each slot
  - Set capacity per slot
  - Recurring time slots (daily, weekdays, weekends)
  - Visual timeline view of slots

#### Subtask 17.4: Add Special Pricing and Blackout Dates [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Implement special pricing and blackout date management
- **Acceptance Criteria:**
  - Date picker for special pricing dates
  - Custom price input for special dates
  - Date picker for blackout dates
  - Visual calendar showing special pricing and blackouts

#### Subtask 17.5: Integrate Experience API [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Connect UI to backend API for CRUD operations
- **Acceptance Criteria:**
  - Load all experiences on page load
  - Create new experience via API
  - Update existing experience via API
  - Delete experience via API
  - Handle API errors gracefully

---


### Story 18: Manage Experiences UI [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** High  
**Story Points:** 13  
**Sprint:** Phase 2 - Week 5

**Story Description:**

As a hotel administrator, I want a user-friendly interface to manage experiences on my booking engine so that I can easily organize, monitor, and optimize experience offerings.

**Backend Status:** ✅ Backend fully implemented - Frontend UI needs to be created

**Acceptance Criteria:**

1. Experience dashboard shows all experiences in grid/list view
2. Visual experience cards with images and key details
3. Quick actions: enable/disable, edit, delete, duplicate
4. Filter by category, status, price range
5. Search experiences by name
6. Experience booking calendar showing availability
7. Experience performance metrics (bookings, revenue, occupancy rate)
8. Drag-and-drop to reorder experiences
9. Bulk actions: enable/disable multiple experiences
10. Experience preview modal showing guest-facing view

**Technical Notes:**

- **Backend Models:** `ExperienceBooking`, `ExperienceSpecialPrice` (reservation.prisma) - Already implemented
- **API Endpoints:** Already implemented in backend
- **Frontend Components:** ExperienceDashboard, ExperienceCard, ExperienceCalendar, ExperienceMetrics, ExperiencePreview

**Subtasks:**

#### Subtask 18.1: Create Experience Dashboard UI [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build main dashboard with grid/list view and experience cards
- **Acceptance Criteria:**
  - Grid and list view options
  - Experience cards with image, name, category, price, status
  - Quick action buttons on each card
  - Responsive layout
  - Loading states and empty state

#### Subtask 18.2: Implement Experience Search and Filters [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Add search bar and filter options
- **Acceptance Criteria:**
  - Search by experience name
  - Filter by category (Wellness, Adventure, Dining, Cultural)
  - Filter by status (active/inactive)
  - Filter by price range
  - Clear all filters button

#### Subtask 18.3: Build Experience Booking Calendar [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create calendar view showing experience availability and bookings
- **Acceptance Criteria:**
  - Monthly calendar view
  - Show time slots per day
  - Display booked vs available capacity
  - Color-coded availability status
  - Click to view bookings for specific slot

#### Subtask 18.4: Add Experience Metrics Dashboard [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Display experience performance metrics
- **Acceptance Criteria:**
  - Show total bookings, revenue, occupancy rate
  - Chart showing booking trends
  - Top performing experiences
  - Date range filter
  - Export metrics to CSV

#### Subtask 18.5: Build Experience Preview Modal [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Create modal showing guest-facing experience preview
- **Acceptance Criteria:**
  - Shows experience as guests will see it
  - Displays images, description, pricing
  - Shows available time slots
  - Responsive preview

#### Subtask 18.6: Implement Bulk Actions [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Add bulk enable/disable and delete functionality
- **Acceptance Criteria:**
  - Multi-select checkboxes
  - Bulk enable/disable button
  - Bulk delete with confirmation
  - Select all/deselect all option

---

## ENHANCEMENT FEATURES (1 Story)


### Story 19: Implement Property Switcher for Multi-Property Booking Engine [IMPL-F]

**Story Key:** HX-XXXX  
**Story Type:** Story  
**Epic Link:** HX-6752  
**Priority:** Medium  
**Story Points:** 13  
**Sprint:** Enhancement - Week 6

**Story Description:**

As a hotel chain administrator, I want to implement a property switcher on my booking engine so that guests can easily switch between different properties in my chain while using a shared booking engine URL.

**Backend Status:** ✅ Backend supports multi-property via `BookingEngineUrlSetting` model

**Acceptance Criteria:**

1. Property switcher dropdown in booking engine header
2. Dropdown shows all properties in the chain with logos
3. Selecting a property switches the booking engine context
4. URL updates with property parameter (e.g., ?propertyId=123)
5. All booking engine data (theme, banners, settings) updates for selected property
6. Property switcher persists selection in session
7. Property switcher is only visible for shared URL scenarios
8. Property switcher is hidden for unique URL per property scenarios
9. Smooth transition animation when switching properties
10. Property switcher works on all pages (search, checkout, account)

**Technical Notes:**

- **Backend Models:** `BookingEngineUrlSetting` (booking-engine.prisma) - Already supports multi-property
- **API Endpoints:** Need endpoint to fetch all properties in chain
- **Frontend Components:** PropertySwitcher, PropertyDropdown, PropertyLogo
- **State Management:** Global property context with React Context or Redux

**Subtasks:**

#### Subtask 19.1: Create Property Switcher Component [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Build dropdown component for property selection
- **Acceptance Criteria:**
  - Dropdown in booking engine header
  - Shows property name and logo
  - Search/filter properties by name
  - Current property highlighted
  - Keyboard navigation support

#### Subtask 19.2: Implement Property Context Management [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 3
- **Description:** Create global property context for managing selected property
- **Acceptance Criteria:**
  - React Context or Redux store for property state
  - Property selection updates all components
  - Persist selection in session storage
  - URL parameter sync with property selection

#### Subtask 19.3: Add Property Data Fetching Logic [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Implement logic to fetch property-specific data on switch
- **Acceptance Criteria:**
  - Fetch theme settings for selected property
  - Fetch banners for selected property
  - Fetch booking engine settings for selected property
  - Loading state during data fetch
  - Error handling for failed fetches

#### Subtask 19.4: Build Property List API Endpoint [IMPL-B]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Create backend endpoint to fetch all properties in chain
- **Acceptance Criteria:**
  - GET `/api/booking-engine/properties/:organizationId`
  - Returns array of properties with id, name, logo
  - Filter by active properties only
  - Sort by property name

#### Subtask 19.5: Add Conditional Rendering Logic [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 2
- **Description:** Implement logic to show/hide property switcher based on URL scenario
- **Acceptance Criteria:**
  - Show switcher for shared URL scenario
  - Hide switcher for unique URL per property
  - Detect scenario from `BookingEngineUrlSetting`
  - Graceful fallback if detection fails

#### Subtask 19.6: Add Transition Animations [IMPL-F]
- **Type:** Sub-task
- **Story Points:** 1
- **Description:** Implement smooth animations when switching properties
- **Acceptance Criteria:**
  - Fade-out/fade-in animation for content
  - Loading spinner during property switch
  - Smooth dropdown open/close animation
  - No layout shift during transition

---

## Summary

### Story Points Breakdown

**Phase 1: Core Setup Features (7 Stories)**
- Story 1: Manage Booking Engine Theme Settings - 10 points
- Story 2: Manage Booking Engine Banners - 8 points
- Story 3: Preview Booking Engine on Multiple Devices - 5 points
- Story 4: Configure Booking Engine General Settings - 5 points
- Story 5: Configure Booking Engine URL Settings - 8 points
- Story 6: Manage Additional Charges and Fees - 5 points
- Story 7: Configure Meal Plans for Booking Engine Display - 5 points

**Phase 1 Total: 46 story points**

**Phase 2: Already Implemented Features (11 Stories)**
- Story 8: Manage Booking Engine Coupons - 13 points
- Story 9: View Coupon Analytics and Usage Reports - 8 points
- Story 10: Manage Promotional Notification Popups - 8 points
- Story 11: Manage Refund Rules and Cancellation Policies - 13 points
- Story 12: Manage Plugin Integrations - 13 points
- Story 13: Configure Instant Booking Widget - 13 points
- Story 14: View Booking Engine Visitor Analytics - 13 points
- Story 15: Manage Packages - 21 points
- Story 16: Manage Packages UI - 13 points
- Story 17: Manage Experiences - 21 points
- Story 18: Manage Experiences UI - 13 points

**Phase 2 Total: 149 story points**

**Enhancement Features (1 Story)**
- Story 19: Implement Property Switcher for Multi-Property Booking Engine - 13 points

**Enhancement Total: 13 story points**

**Grand Total: 208 story points**

---

## Implementation Notes

### Phase 1 Priority
Phase 1 stories (46 points) are the core setup features that must be implemented first. These provide the foundation for booking engine customization and configuration.

### Phase 2 Approach
Phase 2 stories (149 points) leverage existing backend implementations. The focus is on creating user-friendly frontend interfaces to manage these features.

### Enhancement Consideration
Story 19 (Property Switcher) is an enhancement for multi-property hotel chains. It can be implemented after Phase 1 and Phase 2 are complete, or prioritized earlier if multi-property support is critical.

### Dependencies
- All Phase 1 stories can be developed in parallel (no dependencies)
- Phase 2 stories depend on Phase 1 completion for consistent UI/UX
- Story 19 (Property Switcher) depends on Story 5 (URL Settings) completion

### Technical Stack Recommendations
- **Frontend Framework:** React with Next.js (already in use)
- **State Management:** React Context API or Redux for global state
- **UI Components:** Tailwind CSS with custom components
- **Form Management:** React Hook Form with Zod validation
- **API Integration:** Axios or Fetch API with React Query for caching
- **File Upload:** AWS S3 with presigned URLs
- **Charts:** Recharts or Chart.js for analytics visualizations

---

## Definition of Done

For each story to be considered complete, the following criteria must be met:

1. **Functionality:**
   - All acceptance criteria are met
   - All subtasks are completed
   - Feature works as expected on all supported browsers (Chrome, Firefox, Safari, Edge)
   - Feature is responsive and works on desktop, tablet, and mobile devices

2. **Code Quality:**
   - Code follows project coding standards and conventions
   - Code is properly commented and documented
   - No console errors or warnings
   - ESLint and Prettier checks pass
   - TypeScript types are properly defined (no `any` types)

3. **Testing:**
   - Unit tests written for all business logic
   - Integration tests for API endpoints
   - Manual testing completed and documented
   - Edge cases and error scenarios tested

4. **API Integration:**
   - Frontend successfully integrates with backend APIs
   - Error handling implemented for all API calls
   - Loading states implemented for async operations
   - Success/error notifications displayed to users

5. **UI/UX:**
   - Design matches approved mockups/wireframes
   - Accessibility standards met (WCAG 2.1 Level AA)
   - Loading states and empty states implemented
   - Error messages are clear and actionable
   - Smooth animations and transitions

6. **Documentation:**
   - User documentation updated (if applicable)
   - Technical documentation updated
   - API documentation updated (if new endpoints)
   - README updated with setup instructions

7. **Review & Approval:**
   - Code review completed by at least one team member
   - Product owner approval obtained
   - QA testing completed and signed off
   - No critical or high-priority bugs remaining

8. **Deployment:**
   - Feature deployed to staging environment
   - Smoke testing completed on staging
   - Feature flag implemented (if applicable)
   - Rollback plan documented

---

## Epic Completion Criteria

The entire Epic HX-6752 "Booking Engine Settings & Configuration" will be considered complete when:

1. All 19 stories are completed and meet the Definition of Done
2. End-to-end testing of the entire booking engine setup flow is successful
3. Performance benchmarks are met (page load time < 2 seconds)
4. Security audit completed with no critical vulnerabilities
5. User acceptance testing (UAT) completed with hotel administrators
6. Training materials and documentation delivered
7. Feature successfully deployed to production
8. Post-deployment monitoring shows no critical issues for 7 days
9. Success metrics baseline established for future measurement

---

**Document End**
