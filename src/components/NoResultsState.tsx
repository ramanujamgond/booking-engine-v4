"use client";
import { SearchX } from "lucide-react";

interface NoResultsStateProps {
  onClearFilters: () => void;
}

export default function NoResultsState({ onClearFilters }: NoResultsStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 bg-tag-bg rounded-full flex items-center justify-center mb-4">
        <SearchX className="w-8 h-8 text-muted" />
      </div>
      <h3 className="font-heading text-xl font-semibold mb-2">No rooms found</h3>
      <p className="text-muted text-sm max-w-md mb-6">
        We couldn't find any rooms matching your filters. Try adjusting your search criteria or clearing some filters.
      </p>
      <div className="space-y-3">
        <button
          onClick={onClearFilters}
          className="bg-cta text-white px-6 py-2.5 rounded-lg font-medium hover:bg-cta/90 transition-colors"
        >
          Clear All Filters
        </button>
        <p className="text-xs text-muted">
          Suggestions: Try expanding your price range, removing room type filters, or selecting different dates
        </p>
      </div>
    </div>
  );
}
