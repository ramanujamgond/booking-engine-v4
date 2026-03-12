"use client";
import { X } from "lucide-react";

interface FilterChipsProps {
  filters: {
    priceRange: [number, number];
    roomTypes: string[];
    mealPlans: string[];
    amenities: string[];
    guestRating: number | null;
  };
  onRemove: (type: string, value?: string) => void;
  onClearAll: () => void;
}

export default function FilterChips({ filters, onRemove, onClearAll }: FilterChipsProps) {
  const chips: Array<{ type: string; label: string; value?: string }> = [];

  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 3000) {
    chips.push({
      type: "price",
      label: `$${filters.priceRange[0]} - $${filters.priceRange[1]}`,
    });
  }

  filters.roomTypes.forEach(type => {
    chips.push({ type: "roomType", label: type, value: type });
  });

  filters.mealPlans.forEach(plan => {
    const labels: Record<string, string> = {
      ep: "Room Only",
      cp: "Breakfast",
      map: "Half Board",
      ap: "Full Board",
    };
    chips.push({ type: "mealPlan", label: labels[plan], value: plan });
  });

  filters.amenities.forEach(amenity => {
    chips.push({ type: "amenity", label: amenity, value: amenity });
  });

  if (filters.guestRating) {
    chips.push({
      type: "rating",
      label: `${filters.guestRating}+ Stars`,
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-muted font-medium">Active Filters:</span>
      {chips.map((chip, index) => (
        <button
          key={`${chip.type}-${chip.value || index}`}
          onClick={() => onRemove(chip.type, chip.value)}
          className="flex items-center gap-1.5 bg-cta/10 text-cta px-2.5 py-1 rounded-full text-xs font-medium hover:bg-cta/20 transition-colors"
        >
          <span>{chip.label}</span>
          <X className="w-3 h-3" />
        </button>
      ))}
      <button
        onClick={onClearAll}
        className="text-xs text-muted hover:text-text font-medium underline"
      >
        Clear All
      </button>
    </div>
  );
}
