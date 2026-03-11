"use client";
import { motion } from "framer-motion";
import { Users, Search, Minus, Plus, Sparkles, Bot } from "lucide-react";
import { useState } from "react";
import { useBooking } from "@/lib/booking-context";
import DateRangePicker from "./DateRangePicker";
import { useRouter } from "next/navigation";

export default function BookingWidget() {
  const router = useRouter();
  const { state, setSearch, nights } = useBooking();
  const { checkIn, checkOut, totalAdults, totalChildren } = state.search;
  const [showGuests, setShowGuests] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [showAi, setShowAi] = useState(false);

  const update = (partial: Partial<typeof state.search>) =>
    setSearch({ ...state.search, ...partial });

  const handleSearch = () => {
    router.push("/search");
  };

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
            <button 
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 bg-cta text-white font-semibold px-6 py-3 rounded-full hover:bg-cta-hover transition-colors text-sm whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" /> Find My Room
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            {/* Date Range Picker */}
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs text-muted font-medium mb-1 block">Check-in</label>
                <label className="text-xs text-muted font-medium mb-1 block">Check-out</label>
              </div>
              <DateRangePicker
                checkIn={checkIn}
                checkOut={checkOut}
                onChange={(ci, co) => update({ checkIn: ci, checkOut: co })}
              />
            </div>

            {/* Guests */}
            <div className="relative">
              <label className="text-xs text-muted font-medium mb-1 block">Guests</label>
              <button onClick={() => setShowGuests(!showGuests)}
                className={`w-full flex items-center gap-2 pl-9 pr-3 h-[42px] bg-bg rounded-xl text-sm border text-left relative transition-all ${
                  showGuests ? "border-cta ring-2 ring-cta/20" : "border-border-light hover:border-cta/40"
                }`}>
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                {totalAdults} Adult{totalAdults > 1 ? "s" : ""}{totalChildren > 0 ? `, ${totalChildren} Child${totalChildren > 1 ? "ren" : ""}` : ""}
              </button>
              {showGuests && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg p-4 z-20 border border-border-light">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm font-medium">Adults</span>
                      <p className="text-xs text-muted">Age 13+</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => update({ totalAdults: Math.max(1, totalAdults - 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-medium w-4 text-center">{totalAdults}</span>
                      <button onClick={() => update({ totalAdults: Math.min(10, totalAdults + 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm font-medium">Children</span>
                      <p className="text-xs text-muted">Age 2-12</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => update({ totalChildren: Math.max(0, totalChildren - 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-medium w-4 text-center">{totalChildren}</span>
                      <button onClick={() => update({ totalChildren: Math.min(8, totalChildren + 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium">Infants</span>
                      <p className="text-xs text-muted">Under 2</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => update({ totalInfants: Math.max(0, (state.search.totalInfants || 0) - 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-medium w-4 text-center">{state.search.totalInfants || 0}</span>
                      <button onClick={() => update({ totalInfants: Math.min(4, (state.search.totalInfants || 0) + 1) })} className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center hover:bg-bg transition-colors"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <button onClick={() => setShowGuests(false)} className="w-full mt-3 text-xs font-medium text-cta">Done</button>
                </div>
              )}
            </div>

            {/* Search button */}
            <div className="flex items-end">
              <button 
                onClick={handleSearch}
                className="w-full flex items-center justify-center gap-2 bg-cta text-white font-semibold px-4 h-[42px] rounded-full hover:bg-cta-hover transition-colors text-sm"
              >
                <Search className="w-4 h-4" /> Search Rooms
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
