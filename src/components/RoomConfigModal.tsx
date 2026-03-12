"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Check, Users, UtensilsCrossed, Images, Hash } from "lucide-react";
import { useBooking } from "@/lib/booking-context";
import { rooms, mealPlans } from "@/lib/mock-data";
import ImageGallery from "./ImageGallery";
import AddOnsModal from "./AddOnsModal";

interface RoomGuests {
  adults: number;
  children: number;
}

export default function RoomConfigModal() {
  const { state, closeRoomConfig, addToCartAndClose, remainingAdults, remainingChildren, nights, fp } = useBooking();
  const roomId = state.configuringRoom;
  const room = rooms.find((r) => r.id === roomId);

  const [mealPlanId, setMealPlanId] = useState("ep");
  const [quantity, setQuantity] = useState(1);
  const [perRoom, setPerRoom] = useState<RoomGuests[]>([
    { adults: Math.min(remainingAdults, room?.maxAdults ?? 1), children: 0 },
  ]);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [showAddOns, setShowAddOns] = useState(false);

  useEffect(() => {
    setPerRoom((prev) => {
      if (prev.length === quantity) return prev;
      if (prev.length < quantity) {
        return [...prev, ...Array.from({ length: quantity - prev.length }, () => ({ adults: 1, children: 0 }))];
      }
      return prev.slice(0, quantity);
    });
  }, [quantity]);

  if (!room || roomId === null) return null;

  const meal = mealPlans.find((m) => m.id === mealPlanId)!;
  const perRoomPerNight = room.baseRate + meal.pricePerNight;
  const total = perRoomPerNight * nights * quantity;
  const galleryImages = (room as any).gallery ?? [room.image];
  const maxQty = Math.min(room.available, 5);
  const totalAssignedAdults = perRoom.reduce((s, r) => s + r.adults, 0);
  const totalAssignedChildren = perRoom.reduce((s, r) => s + r.children, 0);

  const updateRoom = (idx: number, field: "adults" | "children", delta: number) => {
    setPerRoom((prev) => {
      const next = [...prev];
      const cur = next[idx][field];
      const newVal = cur + delta;
      const max = field === "adults" ? room.maxAdults : room.maxChildren;
      const min = field === "adults" ? 1 : 0;
      if (newVal < min || newVal > max) return prev;
      if (delta > 0) {
        const totalUsed = field === "adults" ? totalAssignedAdults : totalAssignedChildren;
        const totalAvailable = field === "adults" ? remainingAdults : remainingChildren;
        if (totalUsed + delta > totalAvailable) return prev;
      }
      next[idx] = { ...next[idx], [field]: newVal };
      return next;
    });
  };

  const handleAdd = () => {
    const items = perRoom.map((rg) => ({
      roomId: room.id, roomName: room.name, image: room.image,
      baseRate: room.baseRate, mealPlanId, mealPlanPrice: meal.pricePerNight,
      adults: rg.adults, children: rg.children,
    }));
    addToCartAndClose(items);
    setMealPlanId("ep");
    setQuantity(1);
    setPerRoom([{ adults: 1, children: 0 }]);
    // Show add-ons modal after adding to cart
    setShowAddOns(true);
  };

  // Stepper component
  const Stepper = ({ value, onDec, onInc, disableDec, disableInc }: {
    value: number; onDec: () => void; onInc: () => void; disableDec: boolean; disableInc: boolean;
  }) => (
    <div className="flex items-center gap-2">
      <button onClick={onDec} disabled={disableDec}
        className="w-6 h-6 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30">
        <Minus className="w-2.5 h-2.5" />
      </button>
      <span className="text-xs font-semibold w-3 text-center">{value}</span>
      <button onClick={onInc} disabled={disableInc}
        className="w-6 h-6 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30">
        <Plus className="w-2.5 h-2.5" />
      </button>
    </div>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-overlay" onClick={closeRoomConfig}
        />

        {/* Modal — bottom sheet on mobile, centered wide on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl shadow-lg max-h-[92vh] sm:max-h-[85vh] flex flex-col overflow-hidden"
        >
          {/* Header image */}
          <div className="relative h-32 sm:h-40 overflow-hidden sm:rounded-t-2xl cursor-pointer shrink-0" onClick={() => setGalleryOpen(true)}>
            <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-3 left-4 text-white">
              <h3 className="font-heading text-lg font-semibold">{room.name}</h3>
              <p className="text-xs text-white/70">{room.size} · {room.bedType}</p>
            </div>
            {galleryImages.length > 1 && (
              <div className="absolute bottom-3 right-4 flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
                <Images className="w-3 h-3" /> {galleryImages.length} photos
              </div>
            )}
            <button onClick={(e) => { e.stopPropagation(); closeRoomConfig(); }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-colors"
              aria-label="Close">
              <X className="w-4 h-4" />
            </button>
            {/* Mobile drag handle */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-white/40 sm:hidden" />
          </div>

          {/* Room quantity — full width */}
          <div className="shrink-0 px-4 pt-4 pb-2">
            <div className="flex items-center justify-between bg-bg rounded-xl p-3">
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-cta" />
                <div>
                  <p className="text-sm font-semibold">How many rooms?</p>
                  <p className="text-[10px] text-muted">{room.available} available</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}
                  className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30">
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-sm font-semibold w-4 text-center">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(maxQty, quantity + 1))} disabled={quantity >= maxQty}
                  className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30">
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* 2-column on desktop, stacked on mobile */}
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <div className="flex flex-col sm:flex-row sm:gap-5 gap-4">
              {/* Left column — Meal Plan */}
              <div className="sm:flex-1">
                <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-2">
                  <UtensilsCrossed className="w-4 h-4 text-cta" /> Meal Plan
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {mealPlans.map((mp) => (
                    <label key={mp.id}
                      className={`relative flex flex-col p-2.5 rounded-xl cursor-pointer transition-all ${
                        mealPlanId === mp.id
                          ? "bg-cta/5 border-2 border-cta"
                          : "bg-bg border border-border-light hover:border-cta/30"
                      }`}>
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          mealPlanId === mp.id ? "bg-cta border-cta text-white" : "border-border-light"
                        }`}>
                          {mealPlanId === mp.id && <Check className="w-2.5 h-2.5" />}
                        </div>
                        <span className="text-xs font-semibold">{mp.name}</span>
                      </div>
                      <p className="text-[10px] text-muted ml-6 leading-tight">{mp.description}</p>
                      <span className="text-[11px] font-semibold text-cta mt-1 ml-6">
                        {mp.pricePerNight === 0 ? "Included" : `+${fp(mp.pricePerNight)}/night`}
                      </span>
                      <input type="radio" name="mealPlan" value={mp.id}
                        checked={mealPlanId === mp.id} onChange={() => setMealPlanId(mp.id)} className="sr-only" />
                    </label>
                  ))}
                </div>
              </div>

              {/* Right column — Guest Assignment */}
              <div className="sm:flex-1">
                <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-1">
                  <Users className="w-4 h-4 text-cta" /> Guests {quantity > 1 ? "per Room" : ""}
                </h4>
                <p className="text-[10px] text-muted mb-2">
                  {remainingAdults - totalAssignedAdults} adult{(remainingAdults - totalAssignedAdults) !== 1 ? "s" : ""}, {remainingChildren - totalAssignedChildren} child{(remainingChildren - totalAssignedChildren) !== 1 ? "ren" : ""} unassigned
                </p>
                <div className="space-y-2">
                  {perRoom.map((rg, idx) => (
                    <div key={idx} className="bg-bg rounded-xl p-3">
                      {quantity > 1 && (
                        <p className="text-[11px] font-semibold text-muted mb-2">Room {idx + 1}</p>
                      )}
                      <div className="flex items-center gap-4">
                        <div className="flex-1 flex items-center justify-between">
                          <span className="text-xs font-medium">Adults</span>
                          <Stepper value={rg.adults}
                            onDec={() => updateRoom(idx, "adults", -1)}
                            onInc={() => updateRoom(idx, "adults", 1)}
                            disableDec={rg.adults <= 1}
                            disableInc={rg.adults >= room.maxAdults} />
                        </div>
                        {room.maxChildren > 0 && <div className="w-px h-6 bg-border-light" />}
                        {room.maxChildren > 0 && (
                          <div className="flex-1 flex items-center justify-between">
                            <span className="text-xs font-medium">Children</span>
                            <Stepper value={rg.children}
                              onDec={() => updateRoom(idx, "children", -1)}
                              onInc={() => updateRoom(idx, "children", 1)}
                              disableDec={rg.children <= 0}
                              disableInc={rg.children >= room.maxChildren} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky footer */}
          <div className="shrink-0 border-t border-border-light bg-white px-4 py-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-2.5">
              <div className="flex-1 bg-bg rounded-xl p-3 text-xs">
                <div className="flex justify-between text-muted mb-1">
                  <span>{fp(room.baseRate)} × {nights}n{quantity > 1 ? ` × ${quantity}` : ""}</span>
                  <span>{fp(room.baseRate * nights * quantity)}</span>
                </div>
                {meal.pricePerNight > 0 && (
                  <div className="flex justify-between text-muted mb-1">
                    <span>{meal.name} × {nights}n{quantity > 1 ? ` × ${quantity}` : ""}</span>
                    <span>+{fp(meal.pricePerNight * nights * quantity)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border-light mt-1">
                  <span>Total</span>
                  <span>{fp(total)}</span>
                </div>
              </div>
              <button onClick={handleAdd} disabled={totalAssignedAdults < quantity}
                className="sm:w-auto w-full bg-cta text-white text-sm font-semibold py-3 px-6 rounded-full hover:bg-cta-hover transition-colors disabled:opacity-50 shrink-0">
                Add {quantity > 1 ? `${quantity} Rooms` : "Room"} — {fp(total)}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {galleryOpen && (
        <ImageGallery images={galleryImages} onClose={() => setGalleryOpen(false)} />
      )}
      
      {showAddOns && <AddOnsModal onClose={() => setShowAddOns(false)} />}
    </AnimatePresence>
  );
}
