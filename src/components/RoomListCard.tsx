"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Users, Maximize2, Bed, Check, TrendingDown, Flame, ArrowRight, Eye, Images, Sparkles, Heart } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import ImageGallery from "./ImageGallery";
import Link from "next/link";

interface Room {
  id: number;
  name: string;
  description: string;
  size: string;
  maxGuests: number;
  bedType: string;
  image: string;
  gallery?: string[];
  highlights?: string[];
  bestFor?: string;
  baseRate: number;
  originalRate: number;
  currency: string;
  inclusions: string[];
  available: number;
  nextAvailableDates?: string[];
  popular: boolean;
  otaRates: Record<string, number>;
}

export default function RoomListCard({ room, index }: { room: Room; index: number }) {
  const { openRoomConfig, state, fp } = useBooking();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const inCart = state.cart.some((c) => c.roomId === room.id);
  const bestOtaRate = Math.min(...Object.values(room.otaRates));
  const savings = bestOtaRate - room.baseRate;
  const savingsPercent = Math.round((savings / bestOtaRate) * 100);
  const galleryImages = room.gallery ?? [room.image];
  const soldOut = room.available === 0;

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className={`bg-white rounded-xl overflow-hidden shadow-sm transition-all flex flex-col sm:flex-row ${soldOut ? "opacity-60 grayscale" : "hover:shadow-md"} ${inCart ? "ring-2 ring-cta" : ""}`}
    >
      {/* Image */}
      <div className="relative w-full sm:w-56 md:w-64 shrink-0 cursor-pointer" onClick={() => setGalleryOpen(true)}>
        <div className="aspect-[4/3] sm:aspect-auto sm:h-full">
          <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        {galleryImages.length > 1 && (
          <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded-full">
            <Images className="w-2.5 h-2.5" /> {galleryImages.length}
          </div>
        )}
        {room.popular && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-warning text-text text-[10px] font-semibold px-2 py-0.5 rounded-full">
            <Flame className="w-2.5 h-2.5" /> Popular
          </div>
        )}
        {room.available <= 3 && room.available > 0 && (
          <div className="absolute top-2 right-2 bg-error/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
            {room.available} left
          </div>
        )}
        {soldOut && (
          <div className="absolute top-2 right-2 bg-text/80 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
            Sold Out
          </div>
        )}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded-full">
          <Eye className="w-2.5 h-2.5" /> 12 viewing
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
        <div>
          {/* Top row: name left, highlights + bestFor right */}
          <div className="flex items-start justify-between gap-3 mb-1">
            <h3 className="font-heading text-base font-semibold">{room.name}</h3>
            <div className="flex flex-col items-end gap-1 shrink-0">
              {room.bestFor && (
                <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-cta/8 text-cta px-2 py-0.5 rounded-full">
                  <Heart className="w-2.5 h-2.5" /> Best for {room.bestFor}
                </span>
              )}
              {room.highlights && room.highlights.length > 0 && (
                <div className="flex items-center gap-1 text-[10px] text-text/50">
                  <Sparkles className="w-2.5 h-2.5 text-warning shrink-0" />
                  <span>{room.highlights.join(" · ")}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 text-[11px] text-muted mb-2">
            <span className="flex items-center gap-1"><Maximize2 className="w-3 h-3" /> {room.size}</span>
            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Up to {room.maxGuests}</span>
            <span className="flex items-center gap-1"><Bed className="w-3 h-3" /> {room.bedType}</span>
          </div>
          <div className="flex flex-wrap gap-1 mb-2">
            {room.inclusions.slice(0, 4).map((inc) => (
              <span key={inc} className="inline-flex items-center gap-0.5 text-[10px] bg-bg px-1.5 py-0.5 rounded-full text-cta font-medium">
                <Check className="w-2.5 h-2.5" /> {inc}
              </span>
            ))}
            {room.inclusions.length > 4 && (
              <span className="text-[10px] text-muted px-1.5 py-0.5">+{room.inclusions.length - 4} more</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-[10px] text-muted">
            <TrendingDown className="w-3 h-3 text-cta shrink-0" />
            <span>
              Save <span className="text-cta font-semibold">{fp(savings)}/night</span> vs OTAs
              <span className="hidden md:inline"> — Booking.com {fp(room.otaRates["Booking.com"])}, Expedia {fp(room.otaRates["Expedia"])}</span>
            </span>
          </div>
        </div>

        <div className="flex items-end justify-between mt-3 pt-3 border-t border-border-light">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-semibold">{fp(room.baseRate)}</span>
              <span className="text-xs text-muted line-through">{fp(room.originalRate)}</span>
              <span className="text-[10px] text-cta font-semibold bg-cta/10 px-1.5 py-0.5 rounded-full">{savingsPercent}% off</span>
            </div>
            <p className="text-[10px] text-muted">per night · taxes included</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {soldOut && room.nextAvailableDates && (
              <div className="flex items-center gap-1.5 mr-1">
                <span className="text-[10px] text-muted">Next:</span>
                {room.nextAvailableDates.map((d) => (
                  <span key={d} className="text-[10px] font-medium bg-bg px-2 py-0.5 rounded-full text-text/70">{d}</span>
                ))}
              </div>
            )}
            <Link
              href={`/rooms/${room.id}`}
              className="flex items-center gap-1 text-xs font-medium text-cta px-3 py-2 rounded-full border border-cta/20 hover:bg-cta/5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" /> Details
            </Link>
            <button
              onClick={() => !soldOut && openRoomConfig(room.id)}
              disabled={soldOut}
              className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full transition-colors shrink-0 ${
                soldOut
                  ? "bg-muted/20 text-muted cursor-not-allowed"
                  : inCart
                    ? "bg-cta/10 text-cta border border-cta"
                    : "bg-cta text-white hover:bg-cta-hover"
              }`}
            >
              {soldOut ? "Sold Out" : inCart ? "Added ✓" : <>Select <ArrowRight className="w-3.5 h-3.5" /></>}
            </button>
          </div>
        </div>
      </div>
    </motion.div>

    <AnimatePresence>
      {galleryOpen && (
        <ImageGallery images={galleryImages} onClose={() => setGalleryOpen(false)} />
      )}
    </AnimatePresence>
    </>
  );
}
