"use client";
import { useState } from "react";
import { LayoutList, LayoutGrid, ArrowLeftRight, SlidersHorizontal } from "lucide-react";
import { rooms, hotel } from "@/lib/mock-data";
import RoomCard from "./RoomCard";
import RoomListCard from "./RoomListCard";
import Dropdown from "./Dropdown";
import CompareModal from "./CompareModal";
import SearchFilters from "./SearchFilters";
import FilterChips from "./FilterChips";
import NoResultsState from "./NoResultsState";

const sortOptions = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Guest Rating" },
  { value: "size", label: "Room Size" },
];

interface FilterState {
  priceRange: [number, number];
  roomTypes: string[];
  mealPlans: string[];
  amenities: string[];
  guestRating: number | null;
}

const initialFilters: FilterState = {
  priceRange: [0, 3000],
  roomTypes: [],
  mealPlans: [],
  amenities: [],
  guestRating: null,
};

export default function RoomsSection() {
  const [view, setView] = useState<"list" | "grid">("list");
  const [sort, setSort] = useState("price-asc");
  const [showCompare, setShowCompare] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showDesktopFilters, setShowDesktopFilters] = useState(true);
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const clearFilters = () => setFilters(initialFilters);

  const removeFilter = (type: string, value?: string) => {
    switch (type) {
      case "price":
        setFilters({ ...filters, priceRange: [0, 3000] });
        break;
      case "roomType":
        setFilters({ ...filters, roomTypes: filters.roomTypes.filter(t => t !== value) });
        break;
      case "mealPlan":
        setFilters({ ...filters, mealPlans: filters.mealPlans.filter(p => p !== value) });
        break;
      case "amenity":
        setFilters({ ...filters, amenities: filters.amenities.filter(a => a !== value) });
        break;
      case "rating":
        setFilters({ ...filters, guestRating: null });
        break;
    }
  };

  const filtered = rooms.filter(room => {
    if (room.baseRate < filters.priceRange[0] || room.baseRate > filters.priceRange[1]) return false;
    
    if (filters.roomTypes.length > 0) {
      const hasMatchingType = filters.roomTypes.some(type => 
        room.name.toLowerCase().includes(type.toLowerCase())
      );
      if (!hasMatchingType) return false;
    }

    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity =>
        room.inclusions.some(inc => inc.toLowerCase().includes(amenity.toLowerCase()))
      );
      if (!hasAllAmenities) return false;
    }

    if (filters.guestRating && hotel.rating < filters.guestRating) return false;

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-desc") return b.baseRate - a.baseRate;
    if (sort === "popular") return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    if (sort === "rating") return hotel.rating - hotel.rating;
    if (sort === "size") return parseInt(b.size) - parseInt(a.size);
    return a.baseRate - b.baseRate;
  });

  const totalAvailable = rooms.reduce((a, r) => a + r.available, 0);

  return (
    <section id="rooms" className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
      <div className="flex items-start gap-6">
        {/* Filters Sidebar - Desktop */}
        {showDesktopFilters && (
          <div className="hidden lg:block w-64 flex-shrink-0">
            <SearchFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold">
                Available Rooms
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Showing {sorted.length} of {rooms.length} rooms · {totalAvailable} available · All prices include taxes
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowDesktopFilters(!showDesktopFilters)}
                className="hidden lg:flex items-center gap-1.5 text-xs font-medium bg-cta/10 text-cta px-3 py-1.5 rounded-full hover:bg-cta/20 transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> {showDesktopFilters ? "Hide" : "Show"} Filters
              </button>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-1.5 text-xs font-medium bg-cta/10 text-cta px-3 py-1.5 rounded-full hover:bg-cta/20 transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
              </button>
              <button
                onClick={() => setShowCompare(true)}
                className="flex items-center gap-1.5 text-xs font-medium bg-cta/10 text-cta px-3 py-1.5 rounded-full hover:bg-cta/20 transition-colors"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" /> Compare
              </button>
              <div className="hidden sm:flex items-center gap-2 text-xs mr-2">
                <span className="text-muted">Sort:</span>
                <Dropdown options={sortOptions} value={sort} onChange={setSort} className="w-44" />
              </div>
              <div className="flex bg-tag-bg rounded-lg p-0.5">
                <button
                  onClick={() => setView("list")}
                  className={`p-1.5 rounded-md transition-colors ${view === "list" ? "bg-white shadow-sm text-cta" : "text-muted hover:text-text"}`}
                  aria-label="List view"
                >
                  <LayoutList className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setView("grid")}
                  className={`p-1.5 rounded-md transition-colors ${view === "grid" ? "bg-white shadow-sm text-cta" : "text-muted hover:text-text"}`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden mb-4">
              <SearchFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
            </div>
          )}

          {/* Filter Chips */}
          <div className="mb-4">
            <FilterChips filters={filters} onRemove={removeFilter} onClearAll={clearFilters} />
          </div>

          {/* Results */}
          {sorted.length === 0 ? (
            <NoResultsState onClearFilters={clearFilters} />
          ) : view === "list" ? (
            <div className="space-y-3">
              {sorted.map((room, i) => (
                <RoomListCard key={room.id} room={room} index={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3">
              {sorted.map((room, i) => (
                <RoomCard key={room.id} room={room} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {showCompare && <CompareModal onClose={() => setShowCompare(false)} />}
    </section>
  );
}
