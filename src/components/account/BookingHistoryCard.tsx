"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Users, Download, Edit, X, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import Badge from "@/components/shared/Badge";
import type { Booking } from "@/lib/mock-data";

interface BookingHistoryCardProps {
  booking: Booking;
  index: number;
}

export default function BookingHistoryCard({ booking, index }: BookingHistoryCardProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const checkInDate = new Date(booking.checkIn);
  const checkOutDate = new Date(booking.checkOut);
  const isUpcoming = checkInDate > new Date();
  const isCancelled = booking.status === "cancelled";

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const handleDownloadVoucher = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDownloading(true);
    
    // Mock PDF generation delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsDownloading(false);
    setShowToast(true);
    
    // Hide toast after 3 seconds
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-4 left-1/2 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            <span className="text-sm font-medium">Voucher downloaded successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.3 }}
        className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all ${isCancelled ? "opacity-60" : ""}`}
      >
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative w-full md:w-48 h-48 md:h-auto overflow-hidden">
          <img
            src={booking.roomImage}
            alt={booking.roomType}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2">
            <Badge variant={booking.status}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 md:p-5">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
            <div>
              <h3 className="font-heading text-lg font-semibold text-text mb-1">
                {booking.roomType}
              </h3>
              <p className="text-sm text-muted flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {booking.hotelLocation}
              </p>
            </div>
            <div className="mt-2 md:mt-0 text-right">
              <p className="text-xs text-muted">Booking Reference</p>
              <p className="text-sm font-semibold text-text">{booking.referenceNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-muted" />
              <div>
                <p className="text-xs text-muted">Check-in</p>
                <p className="font-medium text-text">{formatDate(checkInDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-muted" />
              <div>
                <p className="text-xs text-muted">Check-out</p>
                <p className="font-medium text-text">{formatDate(checkOutDate)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-muted" />
              <div>
                <p className="text-xs text-muted">Guests</p>
                <p className="font-medium text-text">
                  {booking.guests.adults} Adult{booking.guests.adults > 1 ? "s" : ""}
                  {booking.guests.children > 0 && `, ${booking.guests.children} Child${booking.guests.children > 1 ? "ren" : ""}`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border-light">
            <div>
              <p className="text-xs text-muted">Total Amount</p>
              <p className="text-xl font-semibold text-text">
                ${booking.pricing.total.toFixed(2)}
              </p>
            </div>

            {/* Action Buttons */}
            {!isCancelled && isUpcoming && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleDownloadVoucher}
                  disabled={isDownloading}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-3.5 h-3.5" />
                  {isDownloading ? "Downloading..." : "Download Voucher"}
                </button>
                <Link
                  href={`/bookings/${booking.id}`}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-bg text-text hover:bg-border-light transition-colors"
                >
                  View Details
                </Link>
                <button className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-bg text-text hover:bg-border-light transition-colors">
                  <Edit className="w-3.5 h-3.5" />
                  Modify
                </button>
                <button className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-error/10 text-error hover:bg-error/20 transition-colors">
                  <X className="w-3.5 h-3.5" />
                  Cancel
                </button>
              </div>
            )}

            {!isCancelled && !isUpcoming && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleDownloadVoucher}
                  disabled={isDownloading}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-bg text-text hover:bg-border-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-3.5 h-3.5" />
                  {isDownloading ? "Downloading..." : "Voucher"}
                </button>
                <Link
                  href={`/bookings/${booking.id}`}
                  className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {isCancelled && (
              <p className="text-xs text-muted">Cancelled on {formatDate(new Date(booking.bookedDate))}</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
    </>
  );
}
