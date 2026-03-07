# HotelKite-X CRM, Loyalty & Marketing Features

**Version:** 1.0  
**Date:** March 7, 2026  
**Purpose:** CRM, loyalty program, gamification, and marketing features that are managed in HotelKite-X platform and consumed by the booking engine.

---

## Architecture Overview

### CRM & Loyalty Role in HotelKite-X

**HotelKite-X Platform (Backend) manages:**
- Guest/Contact database (CRM)
- Loyalty program configuration
- Reward rules and tier management
- Marketing campaign management
- Conversion optimization rules
- Gamification mechanics
- Guest segmentation
- Communication preferences

**Booking Engine (Frontend) consumes:**
- Guest loyalty status and points
- Available rewards and offers
- Personalized pricing based on loyalty tier
- Marketing messages and promotions
- Gamification widgets and rewards

### Data Storage

**Contact Model (`contacts.prisma` in CRM schema):**
- Guest profile and contact information
- Booking history
- Communication logs
- Preferences

**Future CRM Extensions Needed:**
- Loyalty tier and points tracking
- Reward redemption history
- Marketing consent and preferences
- Guest segmentation tags
- Engagement scores
- Communication history

---

## 1. Marketing & Conversion Optimization

### Conversion Features
- Cart abandonment recovery
- Exit intent popups
- Automated email/SMS reminders
- Dynamic discount codes
- Price comparison vs OTA
- Real-time OTA price scraping
- Savings calculator
- Price match guarantee
- Direct booking benefits highlight
- Commission transparency display

### Urgency & Scarcity
- Urgency indicators
- Scarcity indicators
- "Only X rooms left" messages
- "X people viewing" notifications
- Real-time booking notifications
- Social proof toasts
- Countdown timers
- Limited availability warnings
- High demand indicators
- Booking pressure messages

### First-Time Visitor Incentives
- First-time visitor detection
- Welcome discount (15% off)
- First booking credit
- Free room upgrade offer
- Complimentary services
- Spin-the-wheel discount
- Scratch card rewards
- Lucky draw entry
- Gamification widgets

### Returning Guest Rewards
- Returning guest recognition
- Personalized welcome message
- Booking history display
- Preference pre-fill
- Favorite room suggestion
- Loyalty tier rewards
- Repeat booking discounts
- VIP status benefits
- Priority customer service

### Member Pricing
- Membership program
- Free member signup
- Member-exclusive rates
- Tier-based pricing (Silver, Gold, Platinum)
- Tier benefits display
- Automatic tier upgrades
- Member portal
- Points earning and redemption

---

## 2. Gamification & Loyalty

### Gamification Elements
- Spin-the-wheel discount system
- Post-booking rewards
- Guaranteed win mechanics
- Reward tiers (5%, 10%, 15%, free upgrade, free spa, free night)
- Instant reward code generation
- Scratch cards
- Mystery rewards
- Achievement badges
- Booking challenges

### Loyalty Program
- Loyalty points system
- Points earning (per dollar spent)
- Bonus points on first booking
- Points redemption
- Points balance display
- Points expiry management
- Tier progression
- Loyalty benefits
- Member dashboard
- Points history
- Referral rewards
- Booking streak rewards
- Social sharing incentives

---

## 3. Guest Segmentation & Targeting

### Segmentation Criteria
- Booking frequency (first-time, repeat, VIP)
- Booking value (budget, mid-range, luxury)
- Travel purpose (business, leisure, family)
- Booking lead time (last-minute, advance planner)
- Cancellation history
- Review ratings given
- Channel preference (direct, OTA)
- Geographic location
- Device type (mobile, desktop)
- Age group
- Family status

### Targeted Marketing
- Segment-specific offers
- Personalized email campaigns
- SMS marketing
- WhatsApp marketing
- Push notifications
- Retargeting campaigns
- Dynamic content personalization
- A/B testing campaigns
- Campaign performance tracking

---

## 4. Guest Communication & Engagement

### Communication Channels
- Email notifications
- SMS notifications
- WhatsApp notifications
- Push notifications (mobile app)
- In-app notifications

### Communication Types
- Booking confirmations
- Pre-arrival messages
- In-stay communications
- Post-stay follow-ups
- Promotional offers
- Loyalty updates
- Review requests
- Win-back campaigns
- Birthday/anniversary greetings

### Communication Preferences
- Opt-in/opt-out management
- Channel preferences
- Frequency preferences
- Content preferences
- Marketing consent
- GDPR compliance

---

## 5. Review & Reputation Management

### Review Collection
- Post-stay review requests
- Review incentives
- Multi-channel review collection
- Review reminders
- Review response management

### Review Integration
- Booking.com reviews
- Google reviews
- TripAdvisor reviews
- Review aggregation
- Review sentiment analysis
- Review response templates

### Reputation Monitoring
- Review alerts
- Negative review escalation
- Review response tracking
- Competitor review monitoring
- Review performance metrics

---

## 6. Guest Wallet & Credits

### Wallet Features
- Guest wallet balance
- Credit storage
- Refund credits
- Promotional credits
- Gift card balance
- Voucher storage
- Credit expiry management
- Credit redemption
- Credit transfer (future)

### Credit Types
- Cancellation refund credits
- Promotional credits
- Loyalty reward credits
- Referral credits
- Compensation credits
- Gift card credits

---

## 7. Referral Program

### Referral Features
- Referral code generation
- Referral link sharing
- Referral tracking
- Referral rewards (referrer)
- Referral rewards (referee)
- Referral leaderboard
- Referral analytics
- Social sharing integration

---

## 8. Analytics & Insights

### Guest Analytics
- Guest lifetime value (LTV)
- Guest acquisition cost (CAC)
- Repeat booking rate
- Average booking value
- Booking frequency
- Cancellation rate
- Review rating average
- Channel preference
- Device preference
- Geographic distribution

### Marketing Analytics
- Campaign performance
- Conversion rates
- Email open rates
- Click-through rates
- ROI tracking
- A/B test results
- Segment performance
- Channel attribution

### Loyalty Analytics
- Points earned/redeemed
- Tier distribution
- Tier upgrade rate
- Loyalty engagement rate
- Reward redemption rate
- Program ROI

---

## 9. Data Requirements for CRM Schema

### Contact Model Extensions Needed:
```
- loyaltyTier (String: SILVER, GOLD, PLATINUM)
- loyaltyPoints (Int)
- loyaltyPointsExpiry (DateTime)
- totalBookings (Int)
- totalSpent (Decimal)
- lifetimeValue (Decimal)
- lastBookingDate (DateTime)
- averageBookingValue (Decimal)
- cancellationRate (Float)
- reviewRatingAverage (Float)
- preferredChannel (String)
- preferredDevice (String)
- marketingConsent (Boolean)
- emailConsent (Boolean)
- smsConsent (Boolean)
- whatsappConsent (Boolean)
- communicationFrequency (String: DAILY, WEEKLY, MONTHLY)
- segmentTags (String[])
- engagementScore (Int)
- riskScore (Int)
- dateOfBirth (DateTime)
- nationality (String)
- languagePreference (String)
- currencyPreference (String)
- profilePhotoUrl (String)
```

### New Models Needed:
```
- LoyaltyTransaction (points earned/redeemed history)
- GuestWallet (credit balance and transactions)
- ReferralCode (referral tracking)
- MarketingCampaign (campaign management)
- CampaignRecipient (campaign targeting)
- GuestSegment (segmentation rules)
- CommunicationLog (all guest communications)
- ReviewResponse (hotel responses to reviews)
```

---

**Total Feature Categories:** 9  
**Total Features:** 150+

**Document Version:** 1.0  
**Last Updated:** March 7, 2026  
**Status:** CRM & Loyalty Features for HotelKite-X Platform

**Note:** These features are managed in HotelKite-X platform and consumed by the booking engine. The booking engine displays loyalty status, rewards, and personalized offers but does NOT manage the loyalty program or CRM data.
