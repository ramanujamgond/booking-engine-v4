"use client";
import { motion } from "framer-motion";
import { CreditCard, Calendar, XCircle, LogIn } from "lucide-react";
import type { FAQ } from "@/lib/mock-data";

type Category = FAQ["category"];

interface CategoryTabsProps {
  activeCategory: Category | "all";
  onCategoryChange: (category: Category | "all") => void;
  counts?: Record<Category, number>;
}

const categoryConfig = {
  all: {
    label: "All Questions",
    icon: null,
  },
  booking: {
    label: "Booking",
    icon: Calendar,
  },
  payment: {
    label: "Payment",
    icon: CreditCard,
  },
  cancellation: {
    label: "Cancellation",
    icon: XCircle,
  },
  checkin: {
    label: "Check-in",
    icon: LogIn,
  },
} as const;

export default function CategoryTabs({ 
  activeCategory, 
  onCategoryChange,
  counts 
}: CategoryTabsProps) {
  const categories = Object.keys(categoryConfig) as Array<Category | "all">;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => {
        const config = categoryConfig[category];
        const Icon = config.icon;
        const isActive = activeCategory === category;
        const count = category !== "all" && counts ? counts[category as Category] : null;

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              isActive
                ? "bg-[#2D6A4F] text-white shadow-md"
                : "bg-white text-text hover:bg-bg border border-border-light"
            }`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            <span>{config.label}</span>
            {count !== null && count > 0 && (
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-semibold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#FFE44D] text-[#1A1A1A]"
                }`}
              >
                {count}
              </span>
            )}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-[#2D6A4F] rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
