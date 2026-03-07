"use client";
import { Smartphone } from "lucide-react";
import type { Booking } from "@/lib/mock-data";

interface QRCodeDisplayProps {
  booking: Booking;
}

export default function QRCodeDisplay({ booking }: QRCodeDisplayProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mb-6 print:shadow-none">
      <div className="flex flex-col items-center text-center">
        <div className="w-32 h-32 mb-4 bg-white p-2 rounded-lg border-2 border-border-light">
          <img
            src={booking.qrCode}
            alt="Check-in QR Code"
            className="w-full h-full"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted mb-1">
          <Smartphone className="w-4 h-4" />
          <span className="font-medium">Mobile Check-in</span>
        </div>
        <p className="text-xs text-muted max-w-xs">
          Scan this QR code at the hotel reception for express check-in
        </p>
      </div>
    </div>
  );
}
