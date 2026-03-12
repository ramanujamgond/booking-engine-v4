"use client";
import { useState } from "react";
import { X, ChevronDown, ChevronUp } from "lucide-react";

interface FilterState {
  priceRange: [number, number];
  roomTypes: string[];
  mealPlans: string[];
  amenities: string[];
  guestRating: number | null;
}

interface SearchFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
}

const roomTypeOptions = ["Deluxe", "Suite", "Villa", "Bungalow", "Presidential"];
const mealPlanOptions = [
  { id: "ep", label: "Room Only (EP)" },
  { id: "cp", label: "Breakfast (CP)" },
  { id: "map", label: "Half Board (MAP)" },
  { id: "ap", label: "Full Board (AP)" },
];
const amenityOptions = ["WiFi", "Mini Bar", "Spa Credit", "Butler Service", "Airport Transfer", "Late Checkout"];
const ratingOptions = [
  { value: 4, label: "4+ Stars" },
  { value: 4.5, label: "4.5+ Stars" },
  { value: 5, label: "5 Stars" },
];

export default function SearchFilters({ filters, onChange, onClear }: SearchFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    price: true,
    roomType: true,
    mealPlan: false,
    amenities: false,
    rating: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handlePriceChange = (index: 0 | 1, value: number) => {
    const newRange: [number, number] = [...filters.priceRange];
    newRange[index] = value;
    onChange({ ...filters, priceRange: newRange });
  };

  const toggleRoomType = (type: string) => {
    const newTypes = filters.roomTypes.includes(type)
      ? filters.roomTypes.filter(t => t !== type)
      : [...filters.roomTypes, type];
    onChange({ ...filters, roomTypes: newTypes });
  };

  const toggleMealPlan = (plan: string) => {
    const newPlans = filters.mealPlans.includes(plan)
      ? filters.mealPlans.filter(p => p !== plan)
      : [...filters.mealPlans, plan];
    onChange({ ...filters, mealPlans: newPlans });
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    onChange({ ...filters, amenities: newAmenities });
  };

  const hasActiveFilters = 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < 3000 ||
    filters.roomTypes.length > 0 ||
    filters.mealPlans.length > 0 ||
    filters.amenities.length > 0 ||
    filters.guestRating !== null;

  return (
    <div className="bg-white rounded-lg border border-border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="text-xs text-cta hover:text-cta/80 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>Price Range</span>
          {expandedSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.price && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <input
                type="number"
                value={filters.priceRange[0]}
                onChange={(e) => handlePriceChange(0, Number(e.target.value))}
                className="w-20 px-2 py-1 border border-border rounded text-center"
                min="0"
                max={filters.priceRange[1]}
              />
              <span className="text-muted">to</span>
              <input
                type="number"
                value={filters.priceRange[1]}
                onChange={(e) => handlePriceChange(1, Number(e.target.value))}
                className="w-20 px-2 py-1 border border-border rounded text-center"
                min={filters.priceRange[0]}
                max="3000"
              />
            </div>
            <input
              type="range"
              min="0"
              max="3000"
              step="50"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(1, Number(e.target.value))}
              className="w-full"
            />
          </div>
        )}
      </div>

      {/* Room Type */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("roomType")}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>Room Type</span>
          {expandedSections.roomType ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.roomType && (
          <div className="space-y-2">
            {roomTypeOptions.map(type => (
              <label key={type} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.roomTypes.includes(type)}
                  onChange={() => toggleRoomType(type)}
                  className="rounded border-border text-cta focus:ring-cta"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Meal Plan */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("mealPlan")}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>Meal Plan</span>
          {expandedSections.mealPlan ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.mealPlan && (
          <div className="space-y-2">
            {mealPlanOptions.map(plan => (
              <label key={plan.id} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.mealPlans.includes(plan.id)}
                  onChange={() => toggleMealPlan(plan.id)}
                  className="rounded border-border text-cta focus:ring-cta"
                />
                <span>{plan.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Amenities */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("amenities")}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>Amenities</span>
          {expandedSections.amenities ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.amenities && (
          <div className="space-y-2">
            {amenityOptions.map(amenity => (
              <label key={amenity} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => toggleAmenity(amenity)}
                  className="rounded border-border text-cta focus:ring-cta"
                />
                <span>{amenity}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Guest Rating */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("rating")}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>Guest Rating</span>
          {expandedSections.rating ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.rating && (
          <div className="space-y-2">
            {ratingOptions.map(option => (
              <label key={option.value} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.guestRating === option.value}
                  onChange={() => onChange({ ...filters, guestRating: option.value })}
                  className="border-border text-cta focus:ring-cta"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
