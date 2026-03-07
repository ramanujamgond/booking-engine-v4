"use client";
import { motion } from "framer-motion";
import { Bed, Plus, Minus } from "lucide-react";

interface RoomRequirement {
  type: string;
  count: number;
}

interface RoomRequirementsInputProps {
  requirements: RoomRequirement[];
  onRequirementsChange: (requirements: RoomRequirement[]) => void;
}

const roomTypes = [
  { id: "deluxe", label: "Deluxe Room", icon: "🛏️" },
  { id: "suite", label: "Suite", icon: "🏨" },
  { id: "villa", label: "Villa", icon: "🏡" },
  { id: "penthouse", label: "Penthouse", icon: "🌟" },
];

export default function RoomRequirementsInput({
  requirements,
  onRequirementsChange,
}: RoomRequirementsInputProps) {
  const updateCount = (type: string, delta: number) => {
    const existing = requirements.find((r) => r.type === type);
    const currentCount = existing?.count || 0;
    const newCount = Math.max(0, currentCount + delta);

    if (newCount === 0) {
      // Remove if count is 0
      onRequirementsChange(requirements.filter((r) => r.type !== type));
    } else if (existing) {
      // Update existing
      onRequirementsChange(
        requirements.map((r) =>
          r.type === type ? { ...r, count: newCount } : r
        )
      );
    } else {
      // Add new
      onRequirementsChange([...requirements, { type, count: newCount }]);
    }
  };

  const getCount = (type: string) => {
    return requirements.find((r) => r.type === type)?.count || 0;
  };

  const totalRooms = requirements.reduce((sum, r) => sum + r.count, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-text">
          <Bed className="w-4 h-4" />
          Room Requirements
        </label>
        {totalRooms > 0 && (
          <span className="text-sm font-medium text-cta">
            {totalRooms} {totalRooms === 1 ? "room" : "rooms"} selected
          </span>
        )}
      </div>

      <div className="space-y-3">
        {roomTypes.map((roomType, index) => {
          const count = getCount(roomType.id);

          return (
            <motion.div
              key={roomType.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-4 bg-white border border-border-light rounded-lg hover:border-[#FFE44D] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{roomType.icon}</span>
                <div>
                  <p className="text-sm font-medium text-text">
                    {roomType.label}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateCount(roomType.id, -1)}
                  disabled={count === 0}
                  className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold text-text">
                  {count}
                </span>
                <button
                  onClick={() => updateCount(roomType.id, 1)}
                  className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {totalRooms === 0 && (
        <p className="text-xs text-muted text-center py-2">
          Select the types and quantities of rooms you need
        </p>
      )}
    </div>
  );
}
