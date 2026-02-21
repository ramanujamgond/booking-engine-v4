"use client";
import { useState } from "react";
import { LayoutList, LayoutGrid, ArrowLeftRight } from "lucide-react";
import { rooms } from "@/lib/mock-data";
import RoomCard from "./RoomCard";
import RoomListCard from "./RoomListCard";
import Dropdown from "./Dropdown";
import CompareModal from "./CompareModal";

const sortOptions = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export default function RoomsSection() {
  const [view, setView] = useState<"list" | "grid">("list");
  const [sort, setSort] = useState("price-asc");
  const [showCompare, setShowCompare] = useState(false);

  const sorted = [...rooms].sort((a, b) => {
    if (sort === "price-desc") return b.baseRate - a.baseRate;
    if (sort === "popular") return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    return a.baseRate - b.baseRate;
  });

  return (
    <section id="rooms" className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading text-xl sm:text-2xl font-semibold">
            Available Rooms
          </h2>
          <p className="text-xs text-muted mt-0.5">
            {rooms.reduce((a, r) => a + r.available, 0)} rooms available · All prices include taxes
          </p>
        </div>
        <div className="flex items-center gap-2">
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

      {view === "list" ? (
        <div className="space-y-3">
          {sorted.map((room, i) => (
            <RoomListCard key={room.id} room={room} index={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sorted.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>
      )}

      {showCompare && <CompareModal onClose={() => setShowCompare(false)} />}
    </section>
  );
}
