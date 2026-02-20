"use client";
import { motion } from "framer-motion";
import { Shield, Clock, Baby, PawPrint, Ban, Info } from "lucide-react";
import { hotel } from "@/lib/mock-data";

const policyItems = [
  { icon: <Shield className="w-5 h-5" />, title: "Cancellation", text: hotel.policies.cancellation },
  { icon: <Clock className="w-5 h-5" />, title: "Check-in / Check-out", text: `Check-in from ${hotel.checkInTime} · Check-out by ${hotel.checkOutTime}` },
  { icon: <Baby className="w-5 h-5" />, title: "Children", text: hotel.policies.children },
  { icon: <PawPrint className="w-5 h-5" />, title: "Pets", text: hotel.policies.pets },
  { icon: <Ban className="w-5 h-5" />, title: "Smoking", text: hotel.policies.smoking },
];

export default function PoliciesSection() {
  return (
    <section id="policies" className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-tag-bg text-xs font-medium px-3 py-1.5 rounded-sm mb-3">
          <div className="w-1.5 h-1.5 bg-cta rounded-sm" />
          Policies & Information
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold mb-1">
          <span className="highlight">Transparent</span> from the start
        </h2>
        <p className="text-xs text-muted flex items-center justify-center gap-1">
          <Info className="w-3.5 h-3.5" /> No fine print. No surprises.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
        {policyItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-xl p-4 shadow-sm"
          >
            <div className="w-9 h-9 rounded-lg bg-bg flex items-center justify-center text-cta mb-2">
              {item.icon}
            </div>
            <h3 className="text-sm font-semibold mb-0.5">{item.title}</h3>
            <p className="text-xs text-muted leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
