"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { mockBookings, calculateRefund } from "@/lib/mock-data";
import CancellationPolicyCard from "@/components/booking/CancellationPolicyCard";
import RefundCalculator from "@/components/booking/RefundCalculator";
import CancellationReasonDropdown from "@/components/booking/CancellationReasonDropdown";
import ConfirmationCheckbox from "@/components/booking/ConfirmationCheckbox";
import CancellationButtons from "@/components/booking/CancellationButtons";

export default function CancelBookingPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.bookingId as string;

  const [cancellationReason, setCancellationReason] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const booking = mockBookings.find((b) => b.id === bookingId);

  if (!booking) {
    return (
      <div className="min-h-screen bg-bg py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl p-8 shadow-sm text-center">
            <h1 className="font-heading text-2xl font-semibold text-text mb-2">
              Booking Not Found
            </h1>
            <p className="text-muted mb-6">
              We couldn't find a booking with ID: {bookingId}
            </p>
            <a
              href="/account"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cta text-white font-semibold hover:bg-cta-hover transition-colors"
            >
              View All Bookings
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Check if booking can be cancelled
  if (booking.status === "cancelled") {
    return (
      <div className="min-h-screen bg-bg py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl p-8 shadow-sm text-center">
            <h1 className="font-heading text-2xl font-semibold text-text mb-2">
              Booking Already Cancelled
            </h1>
            <p className="text-muted mb-6">
              This booking has already been cancelled.
            </p>
            <a
              href="/account"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cta text-white font-semibold hover:bg-cta-hover transition-colors"
            >
              View All Bookings
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (booking.status === "completed") {
    return (
      <div className="min-h-screen bg-bg py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl p-8 shadow-sm text-center">
            <h1 className="font-heading text-2xl font-semibold text-text mb-2">
              Cannot Cancel Completed Booking
            </h1>
            <p className="text-muted mb-6">
              This booking has already been completed and cannot be cancelled.
            </p>
            <a
              href="/account"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cta text-white font-semibold hover:bg-cta-hover transition-colors"
            >
              View All Bookings
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Calculate refund based on current date
  const currentDate = new Date();
  const refundCalculation = calculateRefund(booking, currentDate);

  const handleConfirmCancellation = async () => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In a real app, this would update the booking status via API
    // For now, we'll just redirect to the account page
    setIsLoading(false);
    router.push("/account");
  };

  const handleKeepBooking = () => {
    router.push(`/bookings/${bookingId}`);
  };

  const isConfirmDisabled = !cancellationReason || !isConfirmed;

  return (
    <div className="min-h-screen bg-bg py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-3xl mx-auto px-4"
      >
        {/* Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-muted hover:text-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Booking Details
          </button>
          <span className="text-muted">|</span>
          <button
            onClick={() => router.push("/account")}
            className="text-sm text-muted hover:text-text transition-colors"
          >
            My Bookings
          </button>
        </div>

        {/* Header with Warning */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm mb-6"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-[#FFF9E6] flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-[#D97706]" />
              </div>
            </div>
            <div className="flex-1">
              <h1 className="font-heading text-2xl font-semibold text-text mb-2">
                Cancel Booking
              </h1>
              <p className="text-sm text-muted mb-3">
                Booking Reference: <span className="font-medium text-text">{booking.referenceNumber}</span>
              </p>
              <div className="bg-bg rounded-lg p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted">Hotel:</span>
                    <span className="ml-2 text-text font-medium">{booking.hotelName}</span>
                  </div>
                  <div>
                    <span className="text-muted">Room:</span>
                    <span className="ml-2 text-text font-medium">{booking.roomType}</span>
                  </div>
                  <div>
                    <span className="text-muted">Check-in:</span>
                    <span className="ml-2 text-text font-medium">
                      {new Date(booking.checkIn).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted">Check-out:</span>
                    <span className="ml-2 text-text font-medium">
                      {new Date(booking.checkOut).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cancellation Policy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <CancellationPolicyCard
            policy={booking.cancellationPolicy}
            className="mb-6"
          />
        </motion.div>

        {/* Refund Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <RefundCalculator
            originalAmount={booking.pricing.total}
            cancellationFee={refundCalculation.cancellationFee}
            refundAmount={refundCalculation.refundAmount}
            refundTimeline="5-7 business days"
            className="mb-6"
          />
        </motion.div>

        {/* Cancellation Reason */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <CancellationReasonDropdown
            value={cancellationReason}
            onChange={setCancellationReason}
            className="mb-6"
          />
        </motion.div>

        {/* Confirmation Checkbox */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <ConfirmationCheckbox
            checked={isConfirmed}
            onChange={setIsConfirmed}
            className="mb-6"
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
        >
          <CancellationButtons
            onConfirm={handleConfirmCancellation}
            onCancel={handleKeepBooking}
            isConfirmDisabled={isConfirmDisabled}
            isLoading={isLoading}
          />
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.7 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-muted">
            Need help? Contact our support team at{" "}
            <a href="mailto:support@grandhotelparadise.com" className="text-cta hover:underline">
              support@grandhotelparadise.com
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
