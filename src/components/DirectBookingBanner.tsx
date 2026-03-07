"use client";
import { Shield, Gift, Clock, CreditCard } from "lucide-react";

const perks = [
  { icon: <Shield className="w-4 h-4" />, text: "Best Rate Guarantee" },
  { icon: <Gift className="w-4 h-4" />, text: "Free upgrade + welcome drink" },
  { icon: <Clock className="w-4 h-4" />, text: "Flexible cancellation" },
  { icon: <CreditCard className="w-4 h-4" />, text: "No hidden fees" },
];

export default function DirectBookingBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
      <div className="bg-cta/5 border border-cta/20 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-cta">Why book direct?</p>
          <div className="flex flex-wrap gap-3 mt-1.5">
            {perks.map((perk, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-muted">
                <span className="text-cta">{perk.icon}</span> {perk.text}
              </span>
            ))}
          </div>
        </div>
        <span className="text-xs text-cta font-semibold bg-cta/10 px-3 py-1.5 rounded-full whitespace-nowrap self-start sm:self-center">
          Save up to 25%
        </span>
      </div>
    </section>
  );
}
