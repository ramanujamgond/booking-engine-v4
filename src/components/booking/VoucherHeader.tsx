"use client";
import Badge from "@/components/shared/Badge";
import type { Booking } from "@/lib/mock-data";

interface VoucherHeaderProps {
  booking: Booking;
}

export default function VoucherHeader({ booking }: VoucherHeaderProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mb-6 print:shadow-none">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-heading text-2xl font-semibold text-text">
              Booking Confirmation
            </h1>
            <Badge variant={booking.status}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
          </div>
          <p className="text-sm text-muted">
            Thank you for booking with {booking.hotelName}
          </p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-xs text-muted mb-1">Booking Reference</p>
          <p className="font-heading text-xl font-semibold text-text">
            {booking.referenceNumber}
          </p>
          <p className="text-xs text-muted mt-1">
            Booked on {new Date(booking.bookedDate).toLocaleDateString("en-US", { 
              month: "long", 
              day: "numeric", 
              year: "numeric" 
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
