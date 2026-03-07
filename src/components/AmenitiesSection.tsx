"use client";
import { motion } from "framer-motion";
import { Waves, Sparkles, UtensilsCrossed, Wifi, Plane, Dumbbell, Sun, Bell } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  waves: <Waves className="w-6 h-6" />,
  sparkles: <Sparkles className="w-6 h-6" />,
  utensils: <UtensilsCrossed className="w-6 h-6" />,
  wifi: <Wifi className="w-6 h-6" />,
  plane: <Plane className="w-6 h-6" />,
  dumbbell: <Dumbbell className="w-6 h-6" />,
  sun: <Sun className="w-6 h-6" />,
  bell: <Bell className="w-6 h-6" />,
};

import { hotel } from "@/lib/mock-data";

export default function AmenitiesSection() {
  return (
    <section id="gallery" className="bg-bg-dark py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-tag-bg text-xs font-medium px-3 py-1.5 rounded-sm mb-3">
            <div className="w-1.5 h-1.5 bg-cta rounded-sm" />
            Property Highlights
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl">
            Everything you <span className="highlight">need</span>
          </h2>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {hotel.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-[4/3] rounded-xl overflow-hidden"
            >
              <img src={img} alt={`Property photo ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {hotel.amenities.map((amenity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm"
            >
              <div className="w-10 h-10 rounded-lg bg-bg flex items-center justify-center text-cta shrink-0">
                {iconMap[amenity.icon]}
              </div>
              <span className="text-sm font-medium">{amenity.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
