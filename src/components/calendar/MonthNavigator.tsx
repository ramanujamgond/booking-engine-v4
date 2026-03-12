"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MonthNavigatorProps {
  year: number;
  month: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function MonthNavigator({ year, month, onPrevious, onNext }: MonthNavigatorProps) {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentDate = new Date();
  const displayDate = new Date(year, month);
  const isPastMonth = displayDate < new Date(currentDate.getFullYear(), currentDate.getMonth());

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-text">
          {monthNames[month]} {year}
        </h2>
        <p className="text-sm text-muted mt-1">
          Select your preferred dates
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onPrevious}
          disabled={isPastMonth}
          className={`p-2 rounded-full transition-all ${
            isPastMonth
              ? "bg-border-light text-muted cursor-not-allowed"
              : "bg-white border border-border-light hover:border-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white"
          }`}
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={onNext}
          className="p-2 rounded-full bg-white border border-border-light hover:border-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white transition-all"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
