"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Maximize2, Bed, ArrowRight, Star } from "lucide-react";
import Badge from "@/components/shared/Badge";

interface Room {
  id: number;
  name: string;
  description: string;
  size: string;
  maxGuests: number;
  bedType: string;
  image: string;
  baseRate: number;
  originalRate?: number;
  currency: string;
  highlights: string[];
  bestFor: string;
  available: number;
  popular?: boolean;
}

interface ResultsGridProps {
  rooms: Room[];
  onSelectRoom: (roomId: number) => void;
  viewMode?: "grid" | "list";
}

export default function ResultsGrid({ rooms, onSelectRoom, viewMode = "grid" }: ResultsGridProps) {
  return (
    <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "space-y-4"}>
      {rooms.map((room, index) => (
        <motion.div
          key={room.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden group ${
            viewMode === "list" ? "flex flex-col md:flex-row" : ""
          }`}
        >
          {/* Image */}
          <div className={`relative overflow-hidden ${
            viewMode === "list" ? "md:w-80 h-64 md:h-auto flex-shrink-0" : "h-64"
          }`}>
            <Image
              src={room.image}
              alt={room.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {room.popular && (
              <div className="absolute top-4 left-4">
                <Badge variant="confirmed">
                  <Star className="w-3 h-3 mr-1 inline" />
                  Popular
                </Badge>
              </div>
            )}
            {room.originalRate && (
              <div className="absolute top-4 right-4 bg-[#FFE44D] text-[#1A1A1A] px-3 py-1 rounded-full text-xs font-semibold">
                Save {Math.round(((room.originalRate - room.baseRate) / room.originalRate) * 100)}%
              </div>
            )}
            {room.available <= 2 && room.available > 0 && (
              <div className="absolute bottom-4 left-4 bg-[#1A1A1A]/80 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Only {room.available} left
              </div>
            )}
          </div>

          {/* Content */}
          <div className={`p-6 ${viewMode === "list" ? "flex-1 flex flex-col" : ""}`}>
            {/* Header */}
            <div className="mb-3">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-heading text-xl font-semibold text-text">
                  {room.name}
                </h3>
                <Badge variant="default">{room.bestFor}</Badge>
              </div>
              <p className={`text-sm text-muted ${viewMode === "grid" ? "line-clamp-2" : "line-clamp-3"}`}>
                {room.description}
              </p>
            </div>

            {/* Room Details */}
            <div className="flex items-center gap-4 mb-4 text-sm text-muted">
              <div className="flex items-center gap-1">
                <Maximize2 className="w-4 h-4" />
                <span>{room.size}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>Up to {room.maxGuests}</span>
              </div>
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{room.bedType}</span>
              </div>
            </div>

            {/* Highlights */}
            <div className={`flex flex-wrap gap-2 mb-4 ${viewMode === "list" ? "flex-1" : ""}`}>
              {room.highlights.slice(0, viewMode === "list" ? 4 : 3).map((highlight, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded bg-[#E8E3DA] px-2 py-1 text-xs text-[#1A1A1A]"
                >
                  {highlight}
                </span>
              ))}
            </div>

            {/* Price and CTA */}
            <div className={`flex items-end justify-between pt-4 border-t border-border-light ${
              viewMode === "list" ? "mt-auto" : ""
            }`}>
              <div>
                {room.originalRate && (
                  <p className="text-xs text-muted line-through mb-1">
                    ${room.originalRate}
                  </p>
                )}
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-2xl font-bold text-text">
                    ${room.baseRate}
                  </span>
                  <span className="text-sm text-muted">/ night</span>
                </div>
              </div>
              <button
                onClick={() => onSelectRoom(room.id)}
                disabled={room.available === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  room.available === 0
                    ? "bg-border-light text-muted cursor-not-allowed"
                    : "bg-[#2D6A4F] text-white hover:bg-[#1A1A1A]"
                }`}
              >
                {room.available === 0 ? "Sold Out" : "Select"}
                {room.available > 0 && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
