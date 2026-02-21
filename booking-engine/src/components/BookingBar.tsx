"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useBooking } from "@/lib/booking-context";
import { mealPlans } from "@/lib/mock-data";
import { X, Shield, Lock, ShoppingBag } from "lucide-react";
import AddOnsModal from "./AddOnsModal";

export default function BookingBar() {
  const { state, removeFromCart, nights, cartTotal, fp } = useBooking();
  const [showAddOns, setShowAddOns] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleRemove = (index: number) => {
    const name = state.cart[index]?.roomName ?? "Room";
    removeFromCart(index);
    setToast(`${name} removed from booking`);
    setTimeout(() => setToast(null), 2500);
  };

  if (state.cart.length === 0 && !toast) return null;

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border-light shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
            {/* Left — Cart summary */}
            <div className="flex items-center gap-3 min-w-0 overflow-x-auto hide-scrollbar">
              <div className="flex items-center gap-1.5 shrink-0">
                <ShoppingBag className="w-4 h-4 text-cta" />
                <span className="text-xs font-semibold">{state.cart.length} room{state.cart.length > 1 ? "s" : ""}</span>
              </div>
              <div className="h-4 w-px bg-border-light shrink-0" />
              {state.cart.map((item, i) => {
                const meal = mealPlans.find((m) => m.id === item.mealPlanId);
                return (
                  <div key={i} className="flex items-center gap-2 bg-bg rounded-lg px-2 py-1 shrink-0">
                    <img src={item.image} alt={item.roomName} className="w-6 h-6 rounded object-cover" />
                    <div className="text-[10px]">
                      <span className="font-medium">{item.roomName}</span>
                      <span className="text-muted"> · {meal?.shortCode} · {item.adults}A{item.children > 0 ? `+${item.children}C` : ""}</span>
                    </div>
                    <button onClick={() => handleRemove(i)} className="text-muted hover:text-error" aria-label="Remove">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Center — Trust */}
            <div className="hidden lg:flex items-center gap-3 text-[10px] text-muted shrink-0">
              <span className="flex items-center gap-1"><Shield className="w-3 h-3 text-cta" /> Best Rate</span>
              <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-cta" /> Secure</span>
            </div>

            {/* Right — Price + CTA */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-lg font-semibold">{fp(cartTotal)}</p>
                <p className="text-[10px] text-muted">{nights} night{nights > 1 ? "s" : ""} · taxes incl.</p>
              </div>
              <button
                onClick={() => setShowAddOns(true)}
                className="bg-cta text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-cta-hover transition-colors whitespace-nowrap"
              >
                Checkout
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Remove toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-text text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-float flex items-center gap-2"
          >
            <X className="w-3 h-3 text-error" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {showAddOns && <AddOnsModal onClose={() => setShowAddOns(false)} />}
    </>
  );
}
