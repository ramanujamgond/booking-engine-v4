"use client";
import { ArrowUpRight } from "lucide-react";

interface SelectRoomButtonProps {
  roomId: number;
  roomName: string;
  available: number;
  onSelect: (roomId: number) => void;
}

export default function SelectRoomButton({ roomId, roomName, available, onSelect }: SelectRoomButtonProps) {
  const isAvailable = available > 0;

  return (
    <button
      onClick={() => isAvailable && onSelect(roomId)}
      disabled={!isAvailable}
      className={`w-full px-6 py-3 rounded-full font-medium text-sm transition-all flex items-center justify-center gap-2 ${
        isAvailable
          ? "bg-[#2D6A4F] text-white hover:bg-[#245A42] hover:scale-[1.02]"
          : "bg-[#E8E3DA] text-muted cursor-not-allowed"
      }`}
    >
      {isAvailable ? (
        <>
          Select Room
          <ArrowUpRight className="w-4 h-4" />
        </>
      ) : (
        "Sold Out"
      )}
    </button>
  );
}
