"use client";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

interface FlexibleDatesToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export default function FlexibleDatesToggle({ enabled, onToggle }: FlexibleDatesToggleProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#FFE44D] rounded-lg">
            <Calendar className="w-5 h-5 text-[#1A1A1A]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text">
              Flexible Dates
            </h3>
            <p className="text-xs text-muted">
              See prices for nearby dates
            </p>
          </div>
        </div>

        {/* Toggle switch */}
        <button
          onClick={() => onToggle(!enabled)}
          className={`relative w-12 h-6 rounded-full transition-colors ${
            enabled ? "bg-[#2D6A4F]" : "bg-border-light"
          }`}
          aria-label="Toggle flexible dates"
        >
          <motion.div
            initial={false}
            animate={{ x: enabled ? 24 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
          />
        </button>
      </div>

      {enabled && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-4 pt-4 border-t border-border-light"
        >
          <p className="text-xs text-muted">
            With flexible dates enabled, you'll see the best rates within ±3 days of your selected dates.
            This helps you find the most affordable options for your stay.
          </p>
        </motion.div>
      )}
    </div>
  );
}
