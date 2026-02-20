"use client";
import { motion } from "framer-motion";
import { X, Check, Flame, ArrowRight } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { addOns } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

export default function AddOnsModal({ onClose }: { onClose: () => void }) {
  const { state, toggleAddOn } = useBooking();
  const router = useRouter();

  const goToCheckout = () => {
    onClose();
    router.push("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-overlay"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white rounded-2xl shadow-lg w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border-light shrink-0">
          <div>
            <h2 className="font-heading text-lg font-semibold">Enhance Your Stay</h2>
            <p className="text-xs text-muted">Add experiences and services to your booking</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-tag-bg flex items-center justify-center hover:bg-border-light transition-colors" aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Add-ons grid */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {addOns.map((addon) => {
              const selected = state.selectedAddOns.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  onClick={() => toggleAddOn(addon.id)}
                  className={`text-left rounded-xl overflow-hidden transition-all ${
                    selected ? "ring-2 ring-cta" : "border border-border-light hover:border-cta/30"
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-32 overflow-hidden">
                    <img src={addon.image} alt={addon.name} className="w-full h-full object-cover" />
                    {addon.popular && (
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-warning text-text text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        <Flame className="w-2.5 h-2.5" /> Popular
                      </div>
                    )}
                    {/* Selection indicator */}
                    <div className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                      selected ? "bg-cta text-white" : "bg-black/30 backdrop-blur-sm text-white/70"
                    }`}>
                      {selected ? <Check className="w-3.5 h-3.5" /> : <span className="w-3 h-3 rounded-full border-2 border-white/70" />}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-3">
                    <h3 className="text-sm font-semibold mb-0.5">{addon.name}</h3>
                    <p className="text-[11px] text-muted line-clamp-2 mb-2">{addon.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">${addon.price}</span>
                      <span className="text-[10px] text-muted">per {addon.per}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border-light shrink-0 flex items-center justify-between">
          <button
            onClick={goToCheckout}
            className="text-xs text-muted hover:text-text transition-colors"
          >
            Skip, go to checkout →
          </button>
          <button
            onClick={goToCheckout}
            className="flex items-center gap-1.5 bg-cta text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-cta-hover transition-colors"
          >
            {state.selectedAddOns.length > 0
              ? `Continue with ${state.selectedAddOns.length} add-on${state.selectedAddOns.length > 1 ? "s" : ""} · +$${state.selectedAddOns.reduce((s, id) => s + (addOns.find((a) => a.id === id)?.price ?? 0), 0)}`
              : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
