"use client";
import { Receipt } from "lucide-react";
import type { Booking } from "@/lib/mock-data";

interface PaymentSummaryCardProps {
  booking: Booking;
}

export default function PaymentSummaryCard({ booking }: PaymentSummaryCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mb-6 print:shadow-none">
      <div className="flex items-center gap-2 mb-4">
        <Receipt className="w-5 h-5 text-text" />
        <h2 className="font-heading text-lg font-semibold text-text">
          Payment Summary
        </h2>
      </div>

      <div className="space-y-3">
        {/* Room Total */}
        <div className="flex justify-between text-sm">
          <span className="text-muted">
            Room ({booking.nights} night{booking.nights > 1 ? "s" : ""})
          </span>
          <span className="text-text font-medium">
            ${booking.pricing.roomTotal.toFixed(2)}
          </span>
        </div>

        {/* Add-ons */}
        {booking.addOns.length > 0 && (
          <div className="space-y-2">
            {booking.addOns.map((addOn, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-muted">{addOn.name}</span>
                <span className="text-text font-medium">
                  ${addOn.price.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Taxes */}
        <div className="flex justify-between text-sm pt-3 border-t border-border-light">
          <span className="text-muted">Taxes & Fees</span>
          <span className="text-text font-medium">
            ${booking.pricing.taxes.toFixed(2)}
          </span>
        </div>

        {/* Total */}
        <div className="flex justify-between pt-3 border-t-2 border-text">
          <span className="font-heading text-lg font-semibold text-text">
            Total Amount
          </span>
          <span className="font-heading text-xl font-semibold text-text">
            ${booking.pricing.total.toFixed(2)}
          </span>
        </div>

        {/* Payment Status */}
        <div className="mt-4 pt-4 border-t border-border-light">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Payment Status</span>
            <span className="text-[#2D6A4F] font-medium">Paid in Full</span>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="mt-4 pt-4 border-t border-border-light">
          <p className="text-xs text-muted mb-1 font-medium">Cancellation Policy</p>
          <p className="text-xs text-muted">{booking.cancellationPolicy}</p>
        </div>
      </div>
    </div>
  );
}
