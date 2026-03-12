"use client";
import { motion } from "framer-motion";

interface DealsFilterProps {
  activeFilter: "all" | "active" | "upcoming" | "expired";
  onFilterChange: (filter: "all" | "active" | "upcoming" | "expired") => void;
  counts: {
    all: number;
    active: number;
    upcoming: number;
    expired: number;
  };
}

export default function DealsFilter({ activeFilter, onFilterChange, counts }: DealsFilterProps) {
  const filters = [
    { id: "all" as const, label: "All Deals", count: counts.all },
    { id: "active" as const, label: "Active", count: counts.active },
    { id: "upcoming" as const, label: "Upcoming", count: counts.upcoming },
    { id: "expired" as const, label: "Expired", count: counts.expired },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        
        return (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              isActive
                ? "bg-[#1A1A1A] text-white"
                : "bg-bg text-text hover:bg-border-light"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-[#1A1A1A] rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {filter.label}
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#1A1A1A]/10 text-muted"
                }`}
              >
                {filter.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
