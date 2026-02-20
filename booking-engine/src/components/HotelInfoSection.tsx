"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { hotel, nearbyPlaces } from "@/lib/mock-data";
import {
  Star, MapPin, Clock, Baby, PawPrint, CigaretteOff, XCircle,
  Plane, Fish, Building, Sun, Anchor, TreePalm, Waves, Sparkles,
  Wifi, UtensilsCrossed, Dumbbell, Bell, Navigation,
} from "lucide-react";

const tabs = ["About", "Policies", "Nearby", "Map"];

const iconMap: Record<string, React.ReactNode> = {
  plane: <Plane className="w-4 h-4" />,
  fish: <Fish className="w-4 h-4" />,
  building: <Building className="w-4 h-4" />,
  sun: <Sun className="w-4 h-4" />,
  anchor: <Anchor className="w-4 h-4" />,
  palmtree: <TreePalm className="w-4 h-4" />,
};

const amenityIcons: Record<string, React.ReactNode> = {
  "Infinity Pool": <Waves className="w-4 h-4" />,
  "Spa & Wellness": <Sparkles className="w-4 h-4" />,
  "Fine Dining": <UtensilsCrossed className="w-4 h-4" />,
  "Free WiFi": <Wifi className="w-4 h-4" />,
  "Airport Transfer": <Plane className="w-4 h-4" />,
  "Fitness Center": <Dumbbell className="w-4 h-4" />,
  "Beach Access": <Sun className="w-4 h-4" />,
  "Concierge 24/7": <Bell className="w-4 h-4" />,
};

function AboutTab() {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left — Content */}
      <div className="flex-1 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: hotel.starRating }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-warning fill-warning" />
              ))}
            </div>
            <span className="text-xs text-muted">{hotel.starRating}-Star Resort</span>
          </div>
          <h3 className="font-heading text-lg font-semibold mb-1">{hotel.name}</h3>
          <p className="text-xs text-muted flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {hotel.location}
          </p>
        </div>

        <p className="text-sm text-muted leading-relaxed">{hotel.description}</p>

        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cta" /> Check-in: {hotel.checkInTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cta" /> Check-out: {hotel.checkOutTime}
          </span>
        </div>

        {/* Amenities grid */}
        <div>
          <p className="text-xs font-semibold mb-2">Amenities</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {hotel.amenities.map((a) => (
              <div key={a.name} className="flex items-center gap-2 bg-bg rounded-xl px-3 py-2.5">
                <span className="text-cta">{amenityIcons[a.name] ?? <Sparkles className="w-4 h-4" />}</span>
                <span className="text-[11px] font-medium">{a.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-3 bg-cta/5 rounded-xl p-3">
          <div className="w-10 h-10 rounded-xl bg-cta text-white flex items-center justify-center font-heading font-semibold text-sm">
            {hotel.rating}
          </div>
          <div>
            <p className="text-xs font-semibold">Exceptional</p>
            <p className="text-[10px] text-muted">{hotel.reviewCount.toLocaleString()} verified reviews</p>
          </div>
        </div>
      </div>

      {/* Right — Image grid */}
      <div className="lg:w-[380px] shrink-0">
        <div className="grid grid-cols-2 gap-2 h-full">
          <div className="col-span-2 rounded-xl overflow-hidden h-44">
            <img src={hotel.heroImage} alt={hotel.name} className="w-full h-full object-cover" />
          </div>
          {hotel.images.slice(0, 2).map((img, i) => (
            <div key={i} className="rounded-xl overflow-hidden h-28">
              <img src={img} alt={`${hotel.name} ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PoliciesTab() {
  const policies = [
    { icon: <XCircle className="w-4 h-4" />, title: "Cancellation", text: hotel.policies.cancellation },
    { icon: <Clock className="w-4 h-4" />, title: "Check-in / Check-out", text: `Check-in from ${hotel.checkInTime} · Check-out by ${hotel.checkOutTime}` },
    { icon: <Baby className="w-4 h-4" />, title: "Children", text: hotel.policies.children },
    { icon: <PawPrint className="w-4 h-4" />, title: "Pets", text: hotel.policies.pets },
    { icon: <CigaretteOff className="w-4 h-4" />, title: "Smoking", text: hotel.policies.smoking },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {policies.map((p) => (
        <div key={p.title} className="bg-bg rounded-xl p-4 flex gap-3">
          <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-cta shrink-0">
            {p.icon}
          </div>
          <div>
            <p className="text-xs font-semibold mb-0.5">{p.title}</p>
            <p className="text-[11px] text-muted leading-relaxed">{p.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function NearbyTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {nearbyPlaces.map((place) => (
        <div key={place.name} className="bg-bg rounded-xl p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-cta shrink-0">
            {iconMap[place.icon] ?? <MapPin className="w-4 h-4" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold">{place.name}</p>
            <p className="text-[10px] text-muted">{place.type} · {place.distance}</p>
          </div>
          <Navigation className="w-3.5 h-3.5 text-muted shrink-0" />
        </div>
      ))}
    </div>
  );
}

function MapTab() {
  return (
    <div className="rounded-xl overflow-hidden border border-border-light h-[350px] bg-bg relative">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255281.19891888283!2d73.2!3d3.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x24b599bfe81e7c41%3A0x2573b3e0c5765e0!2sSouth%20Male%20Atoll!5e0!3m2!1sen!2s!4v1700000000000"
        width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" title="Hotel Location"
      />
      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm">
        <p className="text-xs font-semibold">{hotel.name}</p>
        <p className="text-[10px] text-muted flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> {hotel.location}</p>
      </div>
    </div>
  );
}

const tabContent: Record<string, () => React.JSX.Element> = {
  About: AboutTab,
  Policies: PoliciesTab,
  Nearby: NearbyTab,
  Map: MapTab,
};

export default function HotelInfoSection() {
  const [active, setActive] = useState("About");
  const ActiveContent = tabContent[active];

  return (
    <section id="hotel-info" className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Section header + tabs */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 bg-tag-bg text-xs font-medium px-3 py-1.5 rounded-sm mb-3">
          <div className="w-1.5 h-1.5 bg-cta rounded-sm" />
          Know Before You Go
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
          About <span className="highlight">Grand Hotel Paradise</span>
        </h2>
      </div>

      {/* Tab buttons */}
      <div className="flex gap-1 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
              active === tab
                ? "bg-cta text-white"
                : "text-muted hover:bg-bg-dark"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ActiveContent />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
