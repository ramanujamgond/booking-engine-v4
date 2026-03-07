"use client";
import { motion } from "framer-motion";
import DateCell from "./DateCell";

interface CalendarGridProps {
  year: number;
  month: number;
  rates: Record<string, { rate: number; available: boolean; special?: string }>;
  selectedDate?: string;
  onDateSelect?: (date: string) => void;
}

export default function CalendarGrid({ year, month, rates, selectedDate, onDateSelect }: CalendarGridProps) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const dates: (string | null)[] = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    dates.push(null);
  }
  
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateKey = date.toISOString().split("T")[0];
    dates.push(dateKey);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl p-6 shadow-sm"
    >
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-muted py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-2">
        {dates.map((dateKey, index) => (
          <DateCell
            key={index}
            dateKey={dateKey}
            rateData={dateKey ? rates[dateKey] : undefined}
            isSelected={dateKey === selectedDate}
            onSelect={onDateSelect}
          />
        ))}
      </div>
    </motion.div>
  );
}
