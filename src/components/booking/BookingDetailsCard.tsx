"use client";
import { Calendar, Clock, Users, Bed, User, Mail, Phone } from "lucide-react";
import type { Booking } from "@/lib/mock-data";

interface BookingDetailsCardProps {
  booking: Booking;
}

export default function BookingDetailsCard({ booking }: BookingDetailsCardProps) {
  const checkInDate = new Date(booking.checkIn);
  const checkOutDate = new Date(booking.checkOut);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { 
      weekday: "long",
      month: "long", 
      day: "numeric", 
      year: "numeric" 
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mb-6 print:shadow-none">
      <h2 className="font-heading text-lg font-semibold text-text mb-4">
        Booking Details
      </h2>

      {/* Check-in/Check-out */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 pb-6 border-b border-border-light">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted mb-1">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">Check-in</span>
          </div>
          <p className="text-text font-medium ml-6">{formatDate(checkInDate)}</p>
          <div className="flex items-center gap-2 text-sm text-muted ml-6 mt-1">
            <Clock className="w-3.5 h-3.5" />
            <span>From 3:00 PM</span>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-sm text-muted mb-1">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">Check-out</span>
          </div>
          <p className="text-text font-medium ml-6">{formatDate(checkOutDate)}</p>
          <div className="flex items-center gap-2 text-sm text-muted ml-6 mt-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Until 11:00 AM</span>
          </div>
        </div>
      </div>

      {/* Room Details */}
      <div className="mb-6 pb-6 border-b border-border-light">
        <h3 className="font-medium text-text mb-3">Room Details</h3>
        <div className="flex gap-4">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={booking.roomImage}
              alt={booking.roomType}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="font-medium text-text mb-2">{booking.roomType}</p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Bed className="w-4 h-4" />
                <span>{booking.bedType}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Users className="w-4 h-4" />
                <span>
                  {booking.guests.adults} Adult{booking.guests.adults > 1 ? "s" : ""}
                  {booking.guests.children > 0 && `, ${booking.guests.children} Child${booking.guests.children > 1 ? "ren" : ""}`}
                </span>
              </div>
              <div className="text-sm text-muted">
                {booking.nights} Night{booking.nights > 1 ? "s" : ""}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guest Information */}
      <div>
        <h3 className="font-medium text-text mb-3">Guest Information</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <User className="w-4 h-4 text-muted" />
            <span className="text-text">{booking.guestInfo.name}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-muted" />
            <span className="text-text">{booking.guestInfo.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-muted" />
            <span className="text-text">{booking.guestInfo.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
