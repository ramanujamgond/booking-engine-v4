"use client";
import { SearchX, RotateCcw } from "lucide-react";

interface NoResultsStateProps {
  onClearFilters: () => void;
  onEditSearch?: () => void;
}

export default function NoResultsState({ onClearFilters, onEditSearch }: NoResultsStateProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
      <div className="max-w-md mx-auto">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F5F0E8] mb-6">
          <SearchX className="w-8 h-8 text-muted" />
        </div>

        {/* Heading */}
        <h3 className="font-heading text-2xl font-semibold text-text mb-3">
          No rooms match your filters
        </h3>

        {/* Description */}
        <p className="text-muted mb-8">
          We couldn't find any rooms that match your current filter selections. Try adjusting your filters or search criteria to see more options.
        </p>

        {/* Suggestions */}
        <div className="bg-[#F5F0E8] rounded-lg p-6 mb-8 text-left">
          <p className="font-semibold text-text mb-3">Suggestions:</p>
          <ul className="space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="text-[#2D6A4F] mt-0.5">•</span>
              <span>Try expanding your price range</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2D6A4F] mt-0.5">•</span>
              <span>Remove some amenity filters</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2D6A4F] mt-0.5">•</span>
              <span>Consider different room types</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2D6A4F] mt-0.5">•</span>
              <span>Try different dates for better availability</span>
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onClearFilters}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white font-semibold hover:bg-[#1A1A1A] transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Clear All Filters
          </button>
          {onEditSearch && (
            <button
              onClick={onEditSearch}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold hover:bg-[#F5F0E8] transition-all"
            >
              Edit Search Dates
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
