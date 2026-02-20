"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Check, Users, UtensilsCrossed, Images } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { rooms, mealPlans } from "@/lib/mock-data";
import ImageGallery from "./ImageGallery";

export default function RoomConfigModal() {
  const { state, closeRoomConfig, addToCart, remainingAdults, remainingChildren, nights } = useBooking();
  const roomId = state.configuringRoom;
  const room = rooms.find((r) => r.id === roomId);

  const [mealPlanId, setMealPlanId] = useState("ep");
  const [adults, setAdults] = useState(Math.min(remainingAdults, room?.maxAdults ?? 1));
  const [children, setChildren] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  if (!room || roomId === null) return null;

  const meal = mealPlans.find((m) => m.id === mealPlanId)!;
  const perNight = room.baseRate + meal.pricePerNight;
  const total = perNight * nights;
  const galleryImages = (room as any).gallery ?? [room.image];

  const handleAdd = () => {
    addToCart({
      roomId: room.id,
      roomName: room.name,
      image: room.image,
      baseRate: room.baseRate,
      mealPlanId,
      mealPlanPrice: meal.pricePerNight,
      adults,
      children,
    });
    setMealPlanId("ep");
    setAdults(1);
    setChildren(0);
  };

  const maxAdults = Math.min(room.maxAdults, remainingAdults);
  const maxChildren = Math.min(room.maxChildren, remainingChildren);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-overlay"
          onClick={closeRoomConfig}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl shadow-lg w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden"
        >
          {/* Header with room image */}
          <div className="relative h-36 overflow-hidden rounded-t-2xl cursor-pointer" onClick={() => setGalleryOpen(true)}>
            <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-3 left-4 text-white">
              <h3 className="font-heading text-lg font-semibold">{room.name}</h3>
              <p className="text-xs text-white/70">{room.size} · {room.bedType}</p>
            </div>
            {galleryImages.length > 1 && (
              <div className="absolute bottom-3 right-4 flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
                <Images className="w-3 h-3" /> View {galleryImages.length} photos
              </div>
            )}
            <button
              onClick={closeRoomConfig}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Meal Plan Selection */}
            <div>
              <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-3">
                <UtensilsCrossed className="w-4 h-4 text-cta" /> Choose Meal Plan
              </h4>
              <div className="space-y-2">
                {mealPlans.map((mp) => (
                  <label
                    key={mp.id}
                    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                      mealPlanId === mp.id
                        ? "bg-cta/5 border-2 border-cta"
                        : "bg-bg border border-border-light hover:border-cta/30"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      mealPlanId === mp.id ? "bg-cta border-cta text-white" : "border-border-light"
                    }`}>
                      {mealPlanId === mp.id && <Check className="w-3 h-3" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{mp.name} <span className="text-[10px] text-muted">({mp.shortCode})</span></p>
                      <p className="text-[11px] text-muted">{mp.description}</p>
                    </div>
                    <span className="text-sm font-semibold shrink-0">
                      {mp.pricePerNight === 0 ? "Included" : `+$${mp.pricePerNight}`}
                    </span>
                    <input
                      type="radio"
                      name="mealPlan"
                      value={mp.id}
                      checked={mealPlanId === mp.id}
                      onChange={() => setMealPlanId(mp.id)}
                      className="sr-only"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Guest Assignment */}
            <div>
              <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-1">
                <Users className="w-4 h-4 text-cta" /> Assign Guests
              </h4>
              <p className="text-[11px] text-muted mb-3">
                {remainingAdults} adult{remainingAdults !== 1 ? "s" : ""} and {remainingChildren} child{remainingChildren !== 1 ? "ren" : ""} remaining to assign
              </p>

              <div className="bg-bg rounded-xl p-3 space-y-3">
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Adults</p>
                    <p className="text-[10px] text-muted">Max {room.maxAdults} for this room</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      disabled={adults <= 1}
                      className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">{adults}</span>
                    <button
                      onClick={() => setAdults(Math.min(maxAdults, adults + 1))}
                      disabled={adults >= maxAdults}
                      className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Children */}
                {room.maxChildren > 0 && (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Children</p>
                      <p className="text-[10px] text-muted">Max {room.maxChildren} for this room</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        disabled={children <= 0}
                        className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{children}</span>
                      <button
                        onClick={() => setChildren(Math.min(maxChildren, children + 1))}
                        disabled={children >= maxChildren}
                        className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sticky footer — price + add button */}
          <div className="shrink-0 border-t border-border-light bg-white px-5 py-4 space-y-3">
            <div className="bg-bg rounded-xl p-3">
              <div className="flex justify-between text-xs text-muted mb-1">
                <span>Room ({nights} night{nights > 1 ? "s" : ""})</span>
                <span>${room.baseRate * nights}</span>
              </div>
              {meal.pricePerNight > 0 && (
                <div className="flex justify-between text-xs text-muted mb-1">
                  <span>{meal.name} × {nights} nights</span>
                  <span>+${meal.pricePerNight * nights}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border-light mt-2">
                <span>Total</span>
                <span>${total}</span>
              </div>
              <p className="text-[10px] text-muted mt-1">Taxes included · per room</p>
            </div>

            <button
              onClick={handleAdd}
              disabled={adults < 1}
              className="w-full bg-cta text-white text-sm font-semibold py-3 rounded-full hover:bg-cta-hover transition-colors disabled:opacity-50"
            >
              Add Room to Booking — ${total}
            </button>
          </div>
        </motion.div>
      </div>

      {galleryOpen && (
        <ImageGallery images={galleryImages} onClose={() => setGalleryOpen(false)} />
      )}
    </AnimatePresence>
  );
}
