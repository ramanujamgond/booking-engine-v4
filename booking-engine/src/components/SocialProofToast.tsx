"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { socialProofEvents } from "@/lib/mock-data";

export default function SocialProofBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % socialProofEvents.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const event = socialProofEvents[index];

  return (
    <div className="bg-text text-white/70 text-[11px] h-7 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cta animate-pulse" />
          {event.name} {event.action} — {event.time}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
