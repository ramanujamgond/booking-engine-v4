"use client";
import { X } from "lucide-react";

interface ComparisonHeaderProps {
  roomCount: number;
  onClearAll: () => void;
}

export default function ComparisonHeader({ roomCount, onClearAll }: ComparisonHeaderProps) {
  return (
    <div className="bg-white border-b border-border-light sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-semibold text-text">
              Compare Rooms
            </h1>
            <p className="text-sm text-muted mt-1">
              Comparing {roomCount} room{roomCount !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClearAll}
            className="flex items-center gap-2 px-4 py-2 text-sm text-muted hover:text-text transition-colors"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}
