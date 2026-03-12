"use client";
import { Download, Printer, Edit, X, ArrowRight } from "lucide-react";
import type { Booking } from "@/lib/mock-data";

interface ActionButtonsProps {
  booking: Booking;
}

export default function ActionButtons({ booking }: ActionButtonsProps) {
  const isUpcoming = new Date(booking.checkIn) > new Date();
  const isCancelled = booking.status === "cancelled";

  const handleDownloadPDF = () => {
    window.print();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleModify = () => {
    alert("Modify booking functionality would be implemented here");
  };

  const handleCancel = () => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      window.location.href = `/bookings/${booking.id}/cancel`;
    }
  };

  if (isCancelled) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm print:hidden">
        <p className="text-center text-muted text-sm">
          This booking has been cancelled
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm print:hidden">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Download PDF */}
        <button
          onClick={handleDownloadPDF}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-cta text-white font-semibold hover:bg-cta-hover transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download PDF Voucher</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Print */}
        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-bg text-text font-semibold hover:bg-border-light transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print</span>
        </button>
      </div>

      {/* Modify and Cancel buttons for upcoming bookings */}
      {isUpcoming && (
        <div className="flex flex-col sm:flex-row gap-3 mt-3">
          <button
            onClick={handleModify}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-text text-text font-semibold hover:bg-bg transition-colors"
          >
            <Edit className="w-4 h-4" />
            <span>Modify Booking</span>
          </button>

          <button
            onClick={handleCancel}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-error text-error font-semibold hover:bg-error/10 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Cancel Booking</span>
          </button>
        </div>
      )}
    </div>
  );
}
