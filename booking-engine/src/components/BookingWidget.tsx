"use client";
import { motion } from "framer-motion";
import { CalendarDays, Users, Search, Minus, Plus, Sparkles, Bot } from "lucide-react";
import { useState } from "react";
import { useBooking } from "@/lib/booking-context";

export default function BookingWidget() {
  const { state, setSearch, nights } = useBooking();
  const { checkIn, checkOut, totalAdults, totalChildren } = state.search;
  const [showGuests, setShowGuests] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [showAi, setShowAi] = useState(false);

  const update = (partial: Partial<typeof state.search>) =>
    setSearch({ ...state.search, ...partial });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-xl shadow-sm border border-border-light p-4 sm:p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setShowAi(false)} className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${!showAi ? "bg-cta text-white" : "bg-tag-bg text-text"}`}>
            Search by Date
          </button>
          <button onClick={() => setShowAi(true)} className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 ${showAi ? "bg-cta text-white" : "bg-tag-bg text-text"}`}>
            <Bot className="w-3 h-3" /> AI Assistant
          </button>
        </div>

        {showAi ? (
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Bot className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cta" />
              <input type="text" value={aiQuery} onChange={(e) => setAiQuery(e.target.value)}
                placeholder='Try: "Ocean view room for 2 adults, March 15-18, with breakfast"'
                className="w-full pl-10 pr-4 py-3 bg-bg rounded-xl text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
            </div>
            <button className="flex items-center justify-center gap-2 bg-cta text-white font-semibold px-6 py-3 rounded-full hover:bg-cta-hover transition-colors text-sm whitespace-nowrap">
              <Sparkles className="w-4 h-4" /> Find My Room
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="text-xs text-muted font-medium mb-1 block">Check-in</label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input type="date" value={checkIn} onChange={(e) => update({ checkIn: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 bg-bg rounded-xl text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted font-medium mb-1 block">Check-out</label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input type="date" value={checkOut} onChange={(e) => update({ checkOut: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 bg-bg rounded-xl text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
              </div>
            </div>
            <div className="relative">
              <label className="text-xs text-muted font-medium mb-1 block">Guests</label>
              <button onClick={() => setShowGuests(!showGuests)}
                className="w-full flex items-center gap-2 pl-10 pr-3 py-2.5 bg-bg rounded-xl text-sm border border-border-light text-left relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                {totalAdults} Adult{totalAdults > 1 ? "s" : ""}{totalChildren > 0 ? `, ${totalChildren} Child${totalChildren > 1 ? "ren" : ""}` : ""}
              </button>
              {showGuests && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg p-4 z-20 border border-border-light">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm">Adults</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => update({ totalAdults: Math.max(1, totalAdults - 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-medium w-4 text-center">{totalAdults}</span>
                      <button onClick={() => update({ totalAdults: Math.min(10, totalAdults + 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Children</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => update({ totalChildren: Math.max(0, totalChildren - 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-medium w-4 text-center">{totalChildren}</span>
                      <button onClick={() => update({ totalChildren: Math.min(8, totalChildren + 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <button onClick={() => setShowGuests(false)} className="w-full mt-3 text-xs font-medium text-cta">Done</button>
                </div>
              )}
            </div>
            <div>
              <label className="text-xs text-muted font-medium mb-1 block">Duration</label>
              <div className="flex items-center h-[42px] px-3 bg-bg rounded-xl text-sm border border-border-light">
                {nights} Night{nights > 1 ? "s" : ""}
              </div>
            </div>
            <div className="flex items-end">
              <button className="w-full flex items-center justify-center gap-2 bg-cta text-white font-semibold px-4 py-2.5 rounded-full hover:bg-cta-hover transition-colors text-sm">
                <Search className="w-4 h-4" /> Search
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
