"use client";
import { useState } from "react";
import { LayoutList, LayoutGrid } from "lucide-react";
import { rooms } from "@/lib/mock-data";
import RoomCard from "./RoomCard";
import RoomListCard from "./RoomListCard";

export default function RoomsSection() {
  const [view, setView] = useState<"list" | "grid">("list");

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
          <div className="hidden sm:flex items-center gap-2 text-xs mr-2">
            <span className="text-muted">Sort:</span>
            <select className="bg-white border border-border-light rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-cta/30">
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Popular</option>
            </select>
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
          {rooms.map((room, i) => (
            <RoomListCard key={room.id} room={room} index={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
