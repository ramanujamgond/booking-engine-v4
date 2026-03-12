"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Minus, Users, Maximize2, Bed, Star, ArrowRight } from "lucide-react";
import { rooms, mealPlans } from "@/lib/mock-data";
import { useBooking } from "@/lib/booking-context";
import { useState } from "react";

const availableRooms = rooms.filter((r) => r.available > 0);

export default function CompareModal({ onClose }: { onClose: () => void }) {
  const { openRoomConfig, fp } = useBooking();
  const [tab, setTab] = useState<"rooms" | "meals">("rooms");

  const handleSelect = (id: number) => { onClose(); openRoomConfig(id); };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center sm:p-4">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-overlay" onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative bg-white w-full h-full sm:h-auto sm:max-w-5xl sm:rounded-2xl shadow-lg sm:max-h-[90vh] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="shrink-0 px-4 sm:px-5 pt-4 pb-3 border-b border-border-light">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-heading text-lg font-semibold">Compare</h2>
                <p className="text-[11px] text-muted hidden sm:block">Side-by-side comparison to find your perfect match</p>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-bg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex bg-bg rounded-full p-0.5 w-fit">
              <button
                onClick={() => setTab("rooms")}
                className={`text-xs font-medium px-4 py-1.5 rounded-full transition-colors ${
                  tab === "rooms" ? "bg-cta text-white" : "text-muted"
                }`}
              >
                Room Types
              </button>
              <button
                onClick={() => setTab("meals")}
                className={`text-xs font-medium px-4 py-1.5 rounded-full transition-colors ${
                  tab === "meals" ? "bg-cta text-white" : "text-muted"
                }`}
              >
                Meal Plans
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            <AnimatePresence mode="wait">
              {tab === "rooms" ? (
                <motion.div
                  key="rooms"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.15 }}
                >
                  <RoomsCompare fp={fp} />
                </motion.div>
              ) : (
                <motion.div
                  key="meals"
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                >
                  <MealsCompare fp={fp} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky footer — Select buttons (rooms tab only) */}
          {tab === "rooms" && (
            <div className="shrink-0 border-t border-border-light bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <tbody>
                    <tr>
                      <td className="p-3 sticky left-0 bg-white min-w-[140px]">
                        <span className="text-xs font-semibold text-muted">Quick select</span>
                      </td>
                      {rooms.map((r) => (
                        <td key={r.id} className="p-3 text-center min-w-[150px]">
                          <button
                            onClick={() => r.available > 0 && handleSelect(r.id)}
                            disabled={r.available === 0}
                            className={`inline-flex items-center gap-1 text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
                              r.available === 0
                                ? "bg-muted/20 text-muted cursor-not-allowed"
                                : "bg-cta text-white hover:bg-cta-hover"
                            }`}
                          >
                            {r.available === 0 ? "Sold Out" : <>Select <ArrowRight className="w-3 h-3" /></>}
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

/* ─── Room Types Comparison Table ─── */
function RoomsCompare({ fp }: { fp: (n: number) => string }) {
  // All unique inclusions across rooms
  const allInclusions = [...new Set(rooms.flatMap((r) => r.inclusions))];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border-light">
            <th className="text-left p-3 font-semibold text-muted sticky left-0 bg-white min-w-[140px]">Feature</th>
            {rooms.map((room) => (
              <th key={room.id} className="p-3 text-center min-w-[150px]">
                <img src={room.image} alt={room.name} className="w-full h-20 object-cover rounded-lg mb-2" />
                <p className="font-heading font-semibold text-sm">{room.name}</p>
                {room.bestFor && (
                  <span className="inline-block text-[9px] bg-cta/10 text-cta px-2 py-0.5 rounded-full mt-1">
                    Best for {room.bestFor}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Price */}
          <tr className="border-b border-border-light bg-cta/3">
            <td className="p-3 font-semibold sticky left-0 bg-cta/5">Price / night</td>
            {rooms.map((r) => (
              <td key={r.id} className="p-3 text-center">
                <span className="text-base font-semibold">{fp(r.baseRate)}</span>
                <span className="text-muted line-through ml-1 text-[10px]">{fp(r.originalRate)}</span>
              </td>
            ))}
          </tr>
          {/* Size */}
          <tr className="border-b border-border-light">
            <td className="p-3 font-semibold sticky left-0 bg-white flex items-center gap-1.5"><Maximize2 className="w-3 h-3 text-cta" /> Size</td>
            {rooms.map((r) => <td key={r.id} className="p-3 text-center">{r.size}</td>)}
          </tr>
          {/* Guests */}
          <tr className="border-b border-border-light">
            <td className="p-3 font-semibold sticky left-0 bg-white flex items-center gap-1.5"><Users className="w-3 h-3 text-cta" /> Max Guests</td>
            {rooms.map((r) => <td key={r.id} className="p-3 text-center">{r.maxAdults}A + {r.maxChildren}C</td>)}
          </tr>
          {/* Bed */}
          <tr className="border-b border-border-light">
            <td className="p-3 font-semibold sticky left-0 bg-white flex items-center gap-1.5"><Bed className="w-3 h-3 text-cta" /> Bed Type</td>
            {rooms.map((r) => <td key={r.id} className="p-3 text-center">{r.bedType}</td>)}
          </tr>
          {/* Availability */}
          <tr className="border-b border-border-light">
            <td className="p-3 font-semibold sticky left-0 bg-white flex items-center gap-1.5"><Star className="w-3 h-3 text-cta" /> Availability</td>
            {rooms.map((r) => (
              <td key={r.id} className="p-3 text-center">
                {r.available === 0 ? (
                  <span className="text-error font-medium">Sold Out</span>
                ) : r.available <= 3 ? (
                  <span className="text-warning font-medium">{r.available} left</span>
                ) : (
                  <span className="text-cta font-medium">Available</span>
                )}
              </td>
            ))}
          </tr>
          {/* Inclusions */}
          {allInclusions.map((inc) => (
            <tr key={inc} className="border-b border-border-light">
              <td className="p-3 font-medium sticky left-0 bg-white">{inc}</td>
              {rooms.map((r) => (
                <td key={r.id} className="p-3 text-center">
                  {r.inclusions.includes(inc) ? (
                    <Check className="w-4 h-4 text-cta mx-auto" />
                  ) : (
                    <Minus className="w-4 h-4 text-border-light mx-auto" />
                  )}
                </td>
              ))}
            </tr>
          ))}
          {/* OTA comparison */}
          <tr className="border-b border-border-light bg-cta/3">
            <td className="p-3 font-semibold sticky left-0 bg-cta/5">Booking.com</td>
            {rooms.map((r) => (
              <td key={r.id} className="p-3 text-center text-muted line-through">{fp(r.otaRates["Booking.com"])}</td>
            ))}
          </tr>
          <tr className="border-b border-border-light bg-cta/3">
            <td className="p-3 font-semibold sticky left-0 bg-cta/5">Expedia</td>
            {rooms.map((r) => (
              <td key={r.id} className="p-3 text-center text-muted line-through">{fp(r.otaRates["Expedia"])}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ─── Meal Plans Comparison Table ─── */
function MealsCompare({ fp }: { fp: (n: number) => string }) {
  const features = [
    { label: "Breakfast", plans: { ep: false, cp: true, map: true, ap: true } },
    { label: "Lunch", plans: { ep: false, cp: false, map: false, ap: true } },
    { label: "Dinner", plans: { ep: false, cp: false, map: true, ap: true } },
    { label: "Snacks & Beverages", plans: { ep: false, cp: false, map: false, ap: true } },
    { label: "Room Service", plans: { ep: false, cp: false, map: false, ap: true } },
    { label: "Mini Bar", plans: { ep: false, cp: false, map: false, ap: false } },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border-light">
            <th className="text-left p-4 font-semibold text-muted sticky left-0 bg-white min-w-[160px]">What&apos;s included</th>
            {mealPlans.map((mp) => (
              <th key={mp.id} className="p-4 text-center min-w-[140px]">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cta/10 text-cta font-heading font-semibold text-sm mb-2">
                  {mp.shortCode}
                </div>
                <p className="font-heading font-semibold text-sm">{mp.name}</p>
                <p className="text-[10px] text-muted mt-0.5">{mp.description}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Price row */}
          <tr className="border-b border-border-light bg-cta/3">
            <td className="p-4 font-semibold sticky left-0 bg-cta/5">Price / night</td>
            {mealPlans.map((mp) => (
              <td key={mp.id} className="p-4 text-center">
                <span className="text-base font-semibold">
                  {mp.pricePerNight === 0 ? "Free" : `+${fp(mp.pricePerNight)}`}
                </span>
                <p className="text-[10px] text-muted mt-0.5">per person</p>
              </td>
            ))}
          </tr>
          {/* Feature rows */}
          {features.map((feat) => (
            <tr key={feat.label} className="border-b border-border-light">
              <td className="p-4 font-medium sticky left-0 bg-white">{feat.label}</td>
              {mealPlans.map((mp) => (
                <td key={mp.id} className="p-4 text-center">
                  {feat.plans[mp.id as keyof typeof feat.plans] ? (
                    <Check className="w-4 h-4 text-cta mx-auto" />
                  ) : (
                    <Minus className="w-4 h-4 text-border-light mx-auto" />
                  )}
                </td>
              ))}
            </tr>
          ))}
          {/* Value indicator */}
          <tr className="border-b border-border-light">
            <td className="p-4 font-semibold sticky left-0 bg-white">Value Rating</td>
            {mealPlans.map((mp, i) => {
              const stars = [1, 2, 3, 4][i];
              return (
                <td key={mp.id} className="p-4 text-center">
                  <div className="flex items-center justify-center gap-0.5">
                    {Array.from({ length: stars }).map((_, j) => (
                      <Star key={j} className="w-3 h-3 text-warning fill-warning" />
                    ))}
                    {Array.from({ length: 4 - stars }).map((_, j) => (
                      <Star key={j} className="w-3 h-3 text-border-light" />
                    ))}
                  </div>
                </td>
              );
            })}
          </tr>
          {/* Savings row for AP */}
          <tr>
            <td className="p-4 font-semibold sticky left-0 bg-white">Savings vs à la carte</td>
            <td className="p-4 text-center text-muted">—</td>
            <td className="p-4 text-center text-muted">~15%</td>
            <td className="p-4 text-center">
              <span className="text-cta font-semibold">~25%</span>
            </td>
            <td className="p-4 text-center">
              <span className="inline-block bg-cta/10 text-cta font-semibold px-2 py-0.5 rounded-full">~40% best value</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
