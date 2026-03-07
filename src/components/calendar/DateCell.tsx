"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface DateCellProps {
  dateKey: string | null;
  rateData?: { rate: number; available: boolean; special?: string };
  isSelected?: boolean;
  onSelect?: (date: string) => void;
}

export default function DateCell({ dateKey, rateData, isSelected, onSelect }: DateCellProps) {
  if (!dateKey || !rateData) {
    return <div className="aspect-square" />;
  }

  const date = new Date(dateKey);
  const day = date.getDate();
  const isToday = new Date().toISOString().split("T")[0] === dateKey;
  const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));

  const handleClick = () => {
    if (rateData.available && !isPast && onSelect) {
      onSelect(dateKey);
    }
  };

  const getCellStyles = () => {
    if (isPast) {
      return "bg-border-light text-muted cursor-not-allowed opacity-50";
    }
    if (!rateData.available) {
      return "bg-red-50 text-red-600 cursor-not-allowed";
    }
    if (isSelected) {
      return "bg-[#2D6A4F] text-white shadow-md";
    }
    if (rateData.special) {
      return "bg-[#FFE44D] text-[#1A1A1A] hover:bg-[#FFD700] cursor-pointer";
    }
    return "bg-white border border-border-light hover:border-[#2D6A4F] hover:shadow-sm cursor-pointer";
  };

  return (
    <motion.button
      whileHover={rateData.available && !isPast ? { scale: 1.05 } : {}}
      whileTap={rateData.available && !isPast ? { scale: 0.98 } : {}}
      onClick={handleClick}
      disabled={!rateData.available || isPast}
      className={`aspect-square rounded-lg p-2 transition-all relative ${getCellStyles()}`}
      title={rateData.special || (rateData.available ? "Available" : "Sold out")}
    >
      {/* Day number */}
      <div className="text-xs font-semibold mb-1">
        {day}
        {isToday && <span className="ml-1 text-[10px]">•</span>}
      </div>

      {/* Rate */}
      {rateData.available && !isPast && (
        <div className="text-[10px] font-medium">
          ${rateData.rate}
        </div>
      )}

      {/* Sold out indicator */}
      {!rateData.available && !isPast && (
        <div className="text-[9px] font-semibold">
          Sold Out
        </div>
      )}

      {/* Special offer indicator */}
      {rateData.special && rateData.available && !isPast && (
        <Sparkles className="w-3 h-3 absolute top-1 right-1" />
      )}
    </motion.button>
  );
}
