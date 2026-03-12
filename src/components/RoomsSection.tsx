"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Filter, X, Grid3x3, List, SlidersHorizontal, ArrowLeftRight } from "lucide-react";
import { rooms } from "@/lib/mock-data";
import RoomCard from "./RoomCard";
import RoomListCard from "./RoomListCard";
import FilterSidebar, { FilterState } from "./search/FilterSidebar";
import SortDropdown, { SortOption } from "./search/SortDropdown";
import CompareModal from "./CompareModal";
import { useRouter } from "next/navigation";

export default function RoomsSection() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showDesktopFilters, setShowDesktopFilters] = useState(true);
  const [showCompare, setShowCompare] = useState(false);
  
  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 3000],
    roomTypes: [],
    mealPlans: [],
    amenities: [],
    guestRating: null,
  });

  // Filter and sort rooms
  const filteredAndSortedRooms = useMemo(() => {
    // Apply filters
    let filtered = rooms.filter((room) => {
      // Price range filter
      if (room.baseRate < filters.priceRange[0] || room.baseRate > filters.priceRange[1]) {
        return false;
      }

      // Room type filter
      if (filters.roomTypes.length > 0) {
        const roomTypeLower = room.name.toLowerCase();
        const hasMatchingType = filters.roomTypes.some((type) => {
          if (type === "deluxe") return roomTypeLower.includes("deluxe");
          if (type === "suite") return roomTypeLower.includes("suite");
          if (type === "villa") return roomTypeLower.includes("villa");
          if (type === "bungalow") return roomTypeLower.includes("bungalow");
          return false;
        });
        if (!hasMatchingType) return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const roomHighlights = room.highlights.map((h) => h.toLowerCase());
        const hasAllAmenities = filters.amenities.every((amenity) => {
          if (amenity === "balcony") return roomHighlights.some((h) => h.includes("balcony"));
          if (amenity === "pool") return roomHighlights.some((h) => h.includes("pool"));
          if (amenity === "ocean-view") return roomHighlights.some((h) => h.includes("ocean"));
          if (amenity === "beach-access") return roomHighlights.some((h) => h.includes("beach"));
          if (amenity === "bathtub") return roomHighlights.some((h) => h.includes("tub"));
          if (amenity === "butler") return room.inclusions?.some((i) => i.toLowerCase().includes("butler"));
          return false;
        });
        if (!hasAllAmenities) return false;
      }

      return true;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.baseRate - b.baseRate;
        case "price-high":
          return b.baseRate - a.baseRate;
        case "rating":
          return 0;
        case "size":
          return parseInt(b.size) - parseInt(a.size);
        case "popular":
        default:
          if (a.popular && !b.popular) return -1;
          if (!a.popular && b.popular) return 1;
          return 0;
      }
    });

    return filtered;
  }, [filters, sortBy]);

  const handleClearFilters = () => {
    setFilters({
      priceRange: [0, 3000],
      roomTypes: [],
      mealPlans: [],
      amenities: [],
      guestRating: null,
    });
  };

  const handleSelectRoom = (roomId: number) => {
    router.push(`/rooms/${roomId}`);
  };

  // Count active filters
  const activeFilterCount = useMemo(() => {
    return (
      (filters.roomTypes.length > 0 ? 1 : 0) +
      (filters.mealPlans.length > 0 ? 1 : 0) +
      (filters.amenities.length > 0 ? 1 : 0) +
      (filters.guestRating !== null ? 1 : 0) +
      (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 3000 ? 1 : 0)
    );
  }, [filters]);

  return (
    <section id="rooms" className="bg-bg py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Desktop Filter Sidebar - Conditional */}
          {showDesktopFilters && (
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                onClearAll={handleClearFilters}
              />
            </aside>
          )}

          {/* Results Section */}
          <main className="flex-1 min-w-0">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <h2 className="font-heading text-2xl font-semibold text-text">
                  {filteredAndSortedRooms.length} {filteredAndSortedRooms.length === 1 ? "Room" : "Rooms"} Available
                </h2>
                {activeFilterCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full text-xs bg-[#FFE44D] text-[#1A1A1A] font-semibold">
                    {activeFilterCount} {activeFilterCount === 1 ? "filter" : "filters"}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Desktop Filter Toggle */}
                <button
                  onClick={() => setShowDesktopFilters(!showDesktopFilters)}
                  className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border-light text-sm font-semibold text-text hover:border-[#2D6A4F] transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {showDesktopFilters ? "Hide" : "Show"} Filters
                </button>

                {/* Mobile Filter Button */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-sm font-semibold hover:bg-[#2D6A4F] transition-all"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs bg-[#FFE44D] text-[#1A1A1A] font-semibold">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {/* Compare Button */}
                <button
                  onClick={() => setShowCompare(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border-light text-sm font-semibold text-text hover:border-[#2D6A4F] transition-colors"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span className="hidden sm:inline">Compare</span>
                </button>

                {/* View Mode Toggle */}
                <div className="hidden md:flex items-center gap-1 bg-white rounded-lg border border-border-light p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "grid"
                        ? "bg-[#2D6A4F] text-white"
                        : "text-muted hover:text-text"
                    }`}
                    title="Grid view"
                  >
                    <Grid3x3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "list"
                        ? "bg-[#2D6A4F] text-white"
                        : "text-muted hover:text-text"
                    }`}
                    title="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <SortDropdown value={sortBy} onChange={setSortBy} />
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFilterCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                {filters.roomTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setFilters({
                        ...filters,
                        roomTypes: filters.roomTypes.filter((t) => t !== type),
                      });
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border-light text-sm text-text hover:border-[#2D6A4F] transition-colors"
                  >
                    <span className="capitalize">{type}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {filters.amenities.map((amenity) => (
                  <button
                    key={amenity}
                    onClick={() => {
                      setFilters({
                        ...filters,
                        amenities: filters.amenities.filter((a) => a !== amenity),
                      });
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border-light text-sm text-text hover:border-[#2D6A4F] transition-colors"
                  >
                    <span className="capitalize">{amenity.replace("-", " ")}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {(filters.priceRange[0] !== 0 || filters.priceRange[1] !== 3000) && (
                  <button
                    onClick={() => {
                      setFilters({
                        ...filters,
                        priceRange: [0, 3000],
                      });
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border-light text-sm text-text hover:border-[#2D6A4F] transition-colors"
                  >
                    <span>
                      ${filters.priceRange[0]} - ${filters.priceRange[1]}
                    </span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {filters.guestRating && (
                  <button
                    onClick={() => {
                      setFilters({
                        ...filters,
                        guestRating: null,
                      });
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border-light text-sm text-text hover:border-[#2D6A4F] transition-colors"
                  >
                    <span>{filters.guestRating}+ Stars</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </motion.div>
            )}

            {/* Results Grid or Empty State */}
            {filteredAndSortedRooms.length > 0 ? (
              viewMode === "list" ? (
                <div className="space-y-4">
                  {filteredAndSortedRooms.map((room, index) => (
                    <RoomListCard key={room.id} room={room} index={index} />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredAndSortedRooms.map((room, index) => (
                    <RoomCard key={room.id} room={room} index={index} />
                  ))}
                </div>
              )
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Filter className="w-8 h-8 text-muted" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-text mb-2">
                    No rooms match your filters
                  </h3>
                  <p className="text-sm text-muted mb-6">
                    Try adjusting your filters or clearing them to see more options.
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {showMobileFilters && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#1A1A1A]/50 z-50 lg:hidden"
          onClick={() => setShowMobileFilters(false)}
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute left-0 top-0 bottom-0 w-full max-w-sm bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onClearAll={handleClearFilters}
              isMobile={true}
              onClose={() => setShowMobileFilters(false)}
            />

            {/* Apply Button */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-border-light">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full px-6 py-3 rounded-full bg-[#2D6A4F] text-white font-semibold hover:bg-[#1A1A1A] transition-all"
              >
                Show {filteredAndSortedRooms.length} {filteredAndSortedRooms.length === 1 ? "Room" : "Rooms"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Compare Modal */}
      {showCompare && <CompareModal onClose={() => setShowCompare(false)} />}
    </section>
  );
}
