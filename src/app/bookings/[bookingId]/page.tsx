"use client";
import { useParams, useRouter } from "next/navigation";
import { mockBookings } from "@/lib/mock-data";
import VoucherHeader from "@/components/booking/VoucherHeader";
import HotelInfoCard from "@/components/booking/HotelInfoCard";
import BookingDetailsCard from "@/components/booking/BookingDetailsCard";
import QRCodeDisplay from "@/components/booking/QRCodeDisplay";
import PaymentSummaryCard from "@/components/booking/PaymentSummaryCard";
import ActionButtons from "@/components/booking/ActionButtons";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.bookingId as string;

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

  return (
    <div className="min-h-screen bg-bg py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-4xl mx-auto px-4"
      >
        {/* Back Button */}
        <button
          onClick={() => router.push("/account")}
          className="flex items-center gap-2 text-sm font-medium text-text hover:text-cta transition-colors mb-6 print:hidden"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Bookings
        </button>

        {/* Voucher Header */}
        <VoucherHeader booking={booking} />

        {/* Two-column layout on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column - Main booking details */}
          <div className="md:col-span-2 space-y-6">
            <HotelInfoCard booking={booking} />
            <BookingDetailsCard booking={booking} />
          </div>

          {/* Right column - QR code and payment summary */}
          <div className="md:col-span-1 space-y-6">
            <QRCodeDisplay booking={booking} />
            <PaymentSummaryCard booking={booking} />
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6">
          <ActionButtons booking={booking} />
        </div>
      </motion.div>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          
          .print\\:hidden {
            display: none !important;
          }
          
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          
          /* Hide navigation and footer when printing */
          nav,
          footer,
          header {
            display: none !important;
          }
          
          /* Ensure proper page breaks */
          .print\\:break-inside-avoid {
            break-inside: avoid;
          }
          
          /* Optimize for print */
          * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
