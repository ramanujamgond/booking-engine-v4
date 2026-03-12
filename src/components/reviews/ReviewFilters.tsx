"use client";
import { Filter } from "lucide-react";

export interface ReviewFilterState {
  rating: number | null;
  sortBy: 'recent' | 'highest' | 'lowest';
  travelerType: string | null;
}

interface ReviewFiltersProps {
  filters: ReviewFilterState;
  onFilterChange: (filters: ReviewFilterState) => void;
  className?: string;
}

export default function ReviewFilters({ filters, onFilterChange, className = '' }: ReviewFiltersProps) {
  const ratingOptions = [
    { value: null, label: 'All Ratings' },
    { value: 5, label: '5 Stars' },
    { value: 4, label: '4+ Stars' },
    { value: 3, label: '3+ Stars' },
  ];

  const sortOptions = [
    { value: 'recent' as const, label: 'Most Recent' },
    { value: 'highest' as const, label: 'Highest Rated' },
    { value: 'lowest' as const, label: 'Lowest Rated' },
  ];

  const travelerTypeOptions = [
    { value: null, label: 'All Travelers' },
    { value: 'couple', label: 'Couples' },
    { value: 'family', label: 'Families' },
    { value: 'solo', label: 'Solo Travelers' },
    { value: 'business', label: 'Business' },
  ];

  const handleRatingChange = (rating: number | null) => {
    onFilterChange({ ...filters, rating });
  };

  const handleSortChange = (sortBy: 'recent' | 'highest' | 'lowest') => {
    onFilterChange({ ...filters, sortBy });
  };

  const handleTravelerTypeChange = (travelerType: string | null) => {
    onFilterChange({ ...filters, travelerType });
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-text" />
        <h3 className="font-heading text-lg font-semibold text-text">Filter Reviews</h3>
      </div>

      <div className="space-y-4">
        {/* Rating Filter */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">Rating</label>
          <div className="flex flex-wrap gap-2">
            {ratingOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleRatingChange(option.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filters.rating === option.value
                    ? 'bg-[#2D6A4F] text-white'
                    : 'bg-[#E8E3DA] text-text hover:bg-[#d8d3ca]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">Sort By</label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleSortChange(e.target.value as 'recent' | 'highest' | 'lowest')}
            className="w-full px-3 py-2 border border-border-light rounded-lg text-sm text-text bg-white focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Traveler Type */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">Traveler Type</label>
          <div className="flex flex-wrap gap-2">
            {travelerTypeOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleTravelerTypeChange(option.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filters.travelerType === option.value
                    ? 'bg-[#2D6A4F] text-white'
                    : 'bg-[#E8E3DA] text-text hover:bg-[#d8d3ca]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
