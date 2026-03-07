"use client";
import { MapPin, Phone, Mail } from "lucide-react";
import type { Booking } from "@/lib/mock-data";

interface HotelInfoCardProps {
  booking: Booking;
}

export default function HotelInfoCard({ booking }: HotelInfoCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm mb-6 print:shadow-none">
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={booking.hotelImage}
          alt={booking.hotelName}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h2 className="font-heading text-xl font-semibold text-text mb-2">
          {booking.hotelName}
        </h2>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span>{booking.hotelLocation}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>+960 664-0000</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span>reservations@grandhotelparadise.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
