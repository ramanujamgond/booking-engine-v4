"use client";
import { motion } from "framer-motion";
import { Heart, Ship, Sparkles, Fish, Plane, Camera, Plus, Flame } from "lucide-react";
import { addOns } from "@/lib/mock-data";

const iconMap: Record<string, React.ReactNode> = {
  heart: <Heart className="w-5 h-5" />,
  ship: <Ship className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  fish: <Fish className="w-5 h-5" />,
  plane: <Plane className="w-5 h-5" />,
  camera: <Camera className="w-5 h-5" />,
};

export default function AddOnsSection() {
  return (
    <section id="experiences" className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      <div className="mb-5">
        <h2 className="font-heading text-xl sm:text-2xl font-semibold">
          Enhance Your Stay
        </h2>
        <p className="text-xs text-muted mt-0.5">Add experiences and services to your booking</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {addOns.map((addon, i) => (
          <motion.div
            key={addon.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-start gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-bg flex items-center justify-center text-cta shrink-0 group-hover:bg-cta group-hover:text-white transition-colors">
              {iconMap[addon.icon]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-medium truncate">{addon.name}</h3>
                {addon.popular && <Flame className="w-3 h-3 text-warning shrink-0" />}
              </div>
              <p className="text-xs text-muted">${addon.price} / {addon.per}</p>
            </div>
            <button className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center shrink-0 hover:bg-cta hover:text-white hover:border-cta transition-colors">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
