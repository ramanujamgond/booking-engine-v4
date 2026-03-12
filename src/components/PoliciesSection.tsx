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
    <section id="policies" className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <div className="mb-4">
        <div className="inline-flex items-center gap-2 bg-tag-bg text-xs font-medium px-3 py-1.5 rounded-sm mb-2">
          <div className="w-1.5 h-1.5 bg-cta rounded-sm" />
          Policies & Information
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
          <span className="highlight">Transparent</span> from the start
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {policyItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-xl p-3 shadow-sm flex gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-bg flex items-center justify-center text-cta shrink-0">
              {item.icon}
            </div>
            <div>
              <h3 className="text-xs font-semibold mb-0.5">{item.title}</h3>
              <p className="text-[11px] text-muted leading-relaxed">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
