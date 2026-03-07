"use client";
import { Calendar, Users, Edit2 } from "lucide-react";

interface SearchHeaderProps {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  onEdit?: () => void;
}

export default function SearchHeader({ checkIn, checkOut, adults, children, onEdit }: SearchHeaderProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const totalGuests = adults + children;
  const guestText = `${adults} Adult${adults !== 1 ? "s" : ""}${children > 0 ? `, ${children} Child${children !== 1 ? "ren" : ""}` : ""}`;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-6 flex-wrap">
          {/* Dates */}
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-muted" />
            <div>
              <p className="text-xs text-muted">Check-in - Check-out</p>
              <p className="text-sm font-semibold text-text">
                {formatDate(checkIn)} - {formatDate(checkOut)}
              </p>
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-muted" />
            <div>
              <p className="text-xs text-muted">Guests</p>
              <p className="text-sm font-semibold text-text">{guestText}</p>
            </div>
          </div>
        </div>

        {/* Edit Button */}
        {onEdit && (
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-sm font-semibold hover:bg-[#2D6A4F] transition-all"
          >
            <Edit2 className="w-4 h-4" />
            Edit Search
          </button>
        )}
      </div>
    </div>
  );
}
