"use client";
import { use } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Download, Calendar, Mail, MapPin, Phone, User, CreditCard, Home, ArrowRight, QrCode } from "lucide-react";
import Link from "next/link";
import { hotel, mockBookings } from "@/lib/mock-data";
import { useBooking, currencyConfig, formatPrice } from "@/lib/booking-context";

export default function ConfirmationPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = use(params);
  const { currency } = useBooking();
  
  // Try to find booking from mock data, fallback to generated data
  const mockBooking = mockBookings.find(b => b.id === bookingId);
  
  const booking: any = mockBooking || {
    id: bookingId,
    reference: "BK" + bookingId.toUpperCase().slice(0, 8),
    status: "CONFIRMED",
    hotelName: hotel.name,
    hotelImage: hotel.heroImage,
    checkIn: "2026-03-15",
    checkOut: "2026-03-18",
    nights: 3,
    roomName: "Deluxe Ocean View",
    roomImage: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    guests: { adults: 2, children: 0 },
    mealPlan: "Breakfast Included",
    guestName: "John Doe",
    guestEmail: "john.doe@email.com",
    guestPhone: "+1 234 567 8900",
    totalAmount: 897,
    paymentMethod: "Visa •••• 4242",
    bookingDate: "2026-03-05",
    paymentCurrency: "USD",
    qrCode: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23000' width='200' height='200'/%3E%3Crect fill='%23fff' x='20' y='20' width='160' height='160'/%3E%3Ctext x='100' y='110' font-size='14' text-anchor='middle' fill='%23000'%3E${bookingId}%3C/text%3E%3C/svg%3E`,
  };

  const paymentCurrency = booking.paymentCurrency || "USD";
  const showDualCurrency = currency !== paymentCurrency;

  return (
    <div className="min-h-screen bg-bg">
      {/* Success Banner */}
      <div className="bg-cta text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
          >
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-3xl font-semibold mb-2"
          >
            Booking Confirmed!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/90"
          >
            Your reservation has been successfully confirmed
          </motion.p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8">
        {/* Booking Reference with QR Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl border border-border-light p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <p className="text-xs text-muted mb-1">Booking Reference</p>
              <p className="text-2xl font-heading font-semibold mb-4">{booking.reference}</p>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors">
                  <Download className="w-4 h-4" />
                  Download Voucher
                </button>
                <button className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full bg-bg hover:bg-tag-bg transition-colors">
                  <Calendar className="w-4 h-4" />
                  Add to Calendar
                </button>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white p-3 rounded-lg border-2 border-border-light">
                <img 
                  src={booking.qrCode || `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23000' width='200' height='200'/%3E%3Crect fill='%23fff' x='20' y='20' width='160' height='160'/%3E%3C/svg%3E`}
                  alt="Booking QR Code"
                  className="w-32 h-32"
                />
              </div>
              <p className="text-xs text-muted mt-2 flex items-center gap-1">
                <QrCode className="w-3 h-3" /> Scan at check-in
              </p>
            </div>
          </div>
        </motion.div>

        {/* Confirmation Email Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-accent/20 border border-accent/30 rounded-xl p-4 mb-6 flex items-start gap-3"
        >
          <Mail className="w-5 h-5 text-text shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium mb-1">Confirmation email sent</p>
            <p className="text-xs text-muted">
              We've sent a confirmation email to <span className="font-medium text-text">{booking.guestEmail}</span> with your booking details and voucher.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hotel & Room Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl border border-border-light overflow-hidden"
            >
              <img src={booking.hotelImage} alt={booking.hotelName} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="font-heading text-xl font-semibold mb-1">{booking.hotelName}</h2>
                <p className="text-sm text-muted mb-4">{hotel.location}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted mb-1">Check-in</p>
                    <p className="text-sm font-medium">{new Date(booking.checkIn).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                    <p className="text-xs text-muted">After {hotel.checkInTime}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Check-out</p>
                    <p className="text-sm font-medium">{new Date(booking.checkOut).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                    <p className="text-xs text-muted">Before {hotel.checkOutTime}</p>
                  </div>
                </div>

                <div className="border-t border-border-light pt-4">
                  <div className="flex gap-4">
                    <img src={booking.roomImage} alt={booking.roomName} className="w-20 h-20 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-medium mb-1">{booking.roomName}</p>
                      <p className="text-xs text-muted">{booking.mealPlan}</p>
                      <p className="text-xs text-muted">{booking.guests.adults} Adult{booking.guests.adults > 1 ? 's' : ''} · {booking.nights} Night{booking.nights > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Guest Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-xl border border-border-light p-6"
            >
              <h3 className="text-sm font-semibold mb-4">Guest Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-muted" />
                  <span className="text-sm">{booking.guestName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted" />
                  <span className="text-sm">{booking.guestEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted" />
                  <span className="text-sm">{booking.guestPhone}</span>
                </div>
              </div>
            </motion.div>

            {/* What's Next */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-xl border border-border-light p-6"
            >
              <h3 className="text-sm font-semibold mb-4">What's Next?</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-cta/10 flex items-center justify-center shrink-0">
                    <span className="text-sm font-semibold text-cta">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Check your email</p>
                    <p className="text-xs text-muted">Your booking confirmation and voucher have been sent to your email.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-cta/10 flex items-center justify-center shrink-0">
                    <span className="text-sm font-semibold text-cta">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Prepare for your stay</p>
                    <p className="text-xs text-muted">We'll send you pre-arrival information 7 days before check-in.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-cta/10 flex items-center justify-center shrink-0">
                    <span className="text-sm font-semibold text-cta">3</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Arrive and enjoy</p>
                    <p className="text-xs text-muted">Show your voucher at check-in and enjoy your stay!</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl border border-border-light p-6 sticky top-4"
            >
              <h3 className="text-sm font-semibold mb-4">Payment Summary</h3>
              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted">Room ({booking.nights} nights)</span>
                  <span>${booking.totalAmount - 75}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Breakfast</span>
                  <span>$75</span>
                </div>
                <div className="border-t border-border-light pt-3 flex justify-between font-semibold">
                  <span>Total Paid</span>
                  <span>${booking.totalAmount}</span>
                </div>
              </div>

              {showDualCurrency && (
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-4">
                  <p className="text-xs text-muted mb-1">Paid in {paymentCurrency}</p>
                  <p className="text-sm font-semibold mb-2">{currencyConfig[paymentCurrency as keyof typeof currencyConfig].symbol}{booking.totalAmount}</p>
                  <div className="border-t border-accent/20 pt-2 mt-2">
                    <p className="text-xs text-muted mb-1">Equivalent in {currency}</p>
                    <p className="text-sm font-medium">{formatPrice(booking.totalAmount, currency)}</p>
                    <p className="text-xs text-muted mt-1">
                      Rate: 1 {paymentCurrency} = {(currencyConfig[currency].rate / currencyConfig[paymentCurrency as keyof typeof currencyConfig].rate).toFixed(4)} {currency}
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-bg rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="w-4 h-4 text-muted" />
                  <span className="text-xs text-muted">Payment Method</span>
                </div>
                <p className="text-sm font-medium">{booking.paymentMethod}</p>
              </div>

              <Link href="/bookings" className="w-full flex items-center justify-center gap-2 text-sm font-semibold px-4 py-3 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors mb-3">
                View My Bookings
              </Link>
              
              <Link href="/account" className="w-full flex items-center justify-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full border border-border-light hover:bg-bg transition-colors">
                <Home className="w-4 h-4" />
                Go to My Account
              </Link>

              <div className="mt-4 pt-4 border-t border-border-light">
                <p className="text-xs text-muted mb-2">Need help?</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 text-cta" />
                    <span>+1-800-HOTEL-1</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3 text-cta" />
                    <span>support@hotel.com</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8 text-center"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-cta hover:underline">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
