"use client";
import { useState } from "react";
import { Sliders, X } from "lucide-react";

export interface FilterState {
  priceRange: [number, number];
  roomTypes: string[];
  mealPlans: string[];
  amenities: string[];
  guestRating: number | null;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearAll: () => void;
  isMobile?: boolean;
  onClose?: () => void;
}

export default function FilterSidebar({ 
  filters, 
  onFilterChange, 
  onClearAll,
  isMobile = false,
  onClose
}: FilterSidebarProps) {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  const roomTypeOptions = [
    { id: "deluxe", label: "Deluxe" },
    { id: "suite", label: "Suite" },
    { id: "villa", label: "Villa" },
    { id: "bungalow", label: "Bungalow" },
  ];

  const mealPlanOptions = [
    { id: "ep", label: "Room Only" },
    { id: "cp", label: "Breakfast" },
    { id: "map", label: "Half Board" },
    { id: "ap", label: "Full Board" },
  ];

  const amenityOptions = [
    { id: "balcony", label: "Private Balcony" },
    { id: "pool", label: "Private Pool" },
    { id: "ocean-view", label: "Ocean View" },
    { id: "beach-access", label: "Beach Access" },
    { id: "bathtub", label: "Bathtub" },
    { id: "butler", label: "Butler Service" },
  ];

  const handlePriceChange = (index: 0 | 1, value: number) => {
    const newRange: [number, number] = [...localFilters.priceRange] as [number, number];
    newRange[index] = value;
    const updated = { ...localFilters, priceRange: newRange };
    setLocalFilters(updated);
    onFilterChange(updated);
  };

  const handleCheckboxChange = (category: keyof Pick<FilterState, "roomTypes" | "mealPlans" | "amenities">, value: string) => {
    const current = localFilters[category];
    const updated = current.includes(value)
      ? current.filter(item => item !== value)
      : [...current, value];
    
    const newFilters = { ...localFilters, [category]: updated };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRatingChange = (rating: number) => {
    const newRating = localFilters.guestRating === rating ? null : rating;
    const updated = { ...localFilters, guestRating: newRating };
    setLocalFilters(updated);
    onFilterChange(updated);
  };

  const handleClearAll = () => {
    onClearAll();
    setLocalFilters(filters);
  };

  const activeFilterCount = 
    (localFilters.roomTypes.length > 0 ? 1 : 0) +
    (localFilters.mealPlans.length > 0 ? 1 : 0) +
    (localFilters.amenities.length > 0 ? 1 : 0) +
    (localFilters.guestRating !== null ? 1 : 0) +
    (localFilters.priceRange[0] !== 0 || localFilters.priceRange[1] !== 3000 ? 1 : 0);

  return (
    <div className={`bg-white rounded-xl shadow-sm ${isMobile ? "h-full overflow-y-auto" : "sticky top-6"}`}>
      {/* Header */}
      <div className="p-6 border-b border-border-light">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-text" />
            <h3 className="font-heading text-lg font-semibold text-text">Filters</h3>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs bg-[#FFE44D] text-[#1A1A1A] font-semibold">
                {activeFilterCount}
              </span>
            )}
          </div>
          {isMobile && onClose && (
            <button onClick={onClose} className="p-1 hover:bg-bg rounded-full transition-colors">
              <X className="w-5 h-5 text-text" />
            </button>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={handleClearAll}
            className="text-sm text-[#2D6A4F] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* Price Range */}
        <div>
          <h4 className="font-semibold text-text mb-3">Price Range</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="3000"
                step="50"
                value={localFilters.priceRange[0]}
                onChange={(e) => handlePriceChange(0, parseInt(e.target.value))}
                className="flex-1 h-2 bg-border-light rounded-lg appearance-none cursor-pointer accent-[#2D6A4F]"
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="3000"
                step="50"
                value={localFilters.priceRange[1]}
                onChange={(e) => handlePriceChange(1, parseInt(e.target.value))}
                className="flex-1 h-2 bg-border-light rounded-lg appearance-none cursor-pointer accent-[#2D6A4F]"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">${localFilters.priceRange[0]}</span>
              <span className="text-muted">${localFilters.priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Room Type */}
        <div>
          <h4 className="font-semibold text-text mb-3">Room Type</h4>
          <div className="space-y-2">
            {roomTypeOptions.map((option) => (
              <label key={option.id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={localFilters.roomTypes.includes(option.id)}
                  onChange={() => handleCheckboxChange("roomTypes", option.id)}
                  className="w-4 h-4 rounded border-border-light text-[#2D6A4F] focus:ring-[#2D6A4F] cursor-pointer"
                />
                <span className="text-sm text-text group-hover:text-[#2D6A4F] transition-colors">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Meal Plan */}
        <div>
          <h4 className="font-semibold text-text mb-3">Meal Plan</h4>
          <div className="space-y-2">
            {mealPlanOptions.map((option) => (
              <label key={option.id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={localFilters.mealPlans.includes(option.id)}
                  onChange={() => handleCheckboxChange("mealPlans", option.id)}
                  className="w-4 h-4 rounded border-border-light text-[#2D6A4F] focus:ring-[#2D6A4F] cursor-pointer"
                />
                <span className="text-sm text-text group-hover:text-[#2D6A4F] transition-colors">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <h4 className="font-semibold text-text mb-3">Amenities</h4>
          <div className="space-y-2">
            {amenityOptions.map((option) => (
              <label key={option.id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={localFilters.amenities.includes(option.id)}
                  onChange={() => handleCheckboxChange("amenities", option.id)}
                  className="w-4 h-4 rounded border-border-light text-[#2D6A4F] focus:ring-[#2D6A4F] cursor-pointer"
                />
                <span className="text-sm text-text group-hover:text-[#2D6A4F] transition-colors">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Guest Rating */}
        <div>
          <h4 className="font-semibold text-text mb-3">Guest Rating</h4>
          <div className="space-y-2">
            {[5, 4, 3].map((rating) => (
              <button
                key={rating}
                onClick={() => handleRatingChange(rating)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                  localFilters.guestRating === rating
                    ? "bg-[#2D6A4F] text-white"
                    : "bg-bg text-text hover:bg-border-light"
                }`}
              >
                <span className="flex items-center gap-1">
                  {Array.from({ length: rating }).map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </span>
                <span>{rating}+ Stars</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
