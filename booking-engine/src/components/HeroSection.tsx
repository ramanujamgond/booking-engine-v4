"use client";
import { Star, MapPin, Shield, Clock } from "lucide-react";
import { hotel } from "@/lib/mock-data";

export default function HeroSection() {
  return (
    <section className="bg-cta text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Left — Hotel identity (compact) */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={hotel.heroImage}
              alt={hotel.name}
              className="w-12 h-12 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-heading text-base sm:text-lg font-semibold truncate">
                {hotel.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {hotel.location}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-accent fill-accent" /> {hotel.rating} ({hotel.reviewCount.toLocaleString()})
                </span>
              </div>
            </div>
          </div>

          {/* Right — Trust signals */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs text-white/80 shrink-0">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Best Rate Guarantee
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Free cancellation 48h
            </span>
            <span className="flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-full font-medium">
              No hidden fees
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
