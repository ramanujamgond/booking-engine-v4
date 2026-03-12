"use client";
import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { calendarRates } from "@/lib/mock-data";

interface DateRangePickerProps {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
}

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmt(d: Date) { return d.toISOString().split("T")[0]; }
function addDays(d: Date, n: number) { const r = new Date(d); r.setDate(r.getDate() + n); return r; }
function getNextFriday(from: Date) {
  const d = new Date(from);
  const diff = (5 - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  return d;
}

function MonthGrid({ year, month, checkIn, checkOut, today, selecting, hovered, setHovered, onDayClick }: {
  year: number; month: number; checkIn: string; checkOut: string; today: string;
  selecting: "checkIn" | "checkOut"; hovered: string | null;
  setHovered: (d: string | null) => void; onDayClick: (d: string) => void;
}) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div>
      <p className="text-xs font-semibold text-center mb-2">{MONTHS[month]} {year}</p>
      <div className="grid grid-cols-7 mb-0.5">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-[9px] text-muted font-medium py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((day, i) => {
          if (day === null) return <div key={`e-${i}`} className="h-11" />;
          const d = fmt(new Date(year, month, day));
          const isPast = d < today;
          const isCi = d === checkIn;
          const isCo = d === checkOut;
          const inRange = d > checkIn && d < checkOut;
          const inHover = selecting === "checkOut" && hovered && hovered > checkIn && d > checkIn && d <= hovered;
          const rate = calendarRates[d];

          let cls = "hover:bg-bg text-text";
          if (isPast) cls = "text-muted/25 cursor-not-allowed";
          else if (isCi) cls = "bg-cta text-white rounded-l-lg font-semibold";
          else if (isCo) cls = "bg-cta text-white rounded-r-lg font-semibold";
          else if (inRange) cls = "bg-cta/10 text-cta";
          else if (inHover) cls = "bg-cta/5 text-cta/70";

          return (
            <button key={i} disabled={isPast}
              onClick={() => onDayClick(d)}
              onMouseEnter={() => !isPast && setHovered(d)}
              onMouseLeave={() => setHovered(null)}
              className={`h-11 flex flex-col items-center justify-center transition-colors text-xs ${cls}`}
            >
              <span>{day}</span>
              {rate && !isPast && (
                <span className={`text-[8px] leading-none mt-0.5 ${
                  isCi || isCo ? "text-white/70" : rate.special ? "text-warning font-medium" : "text-muted/60"
                }`}>
                  ${rate.rate}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function DateRangePicker({ checkIn, checkOut, onChange }: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [selecting, setSelecting] = useState<"checkIn" | "checkOut">("checkIn");
  const [hovered, setHovered] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const todayStr = useMemo(() => fmt(new Date()), []);
  const today = useMemo(() => new Date(), []);

  const ciDate = new Date(checkIn);
  const [viewMonth, setViewMonth] = useState(ciDate.getMonth());
  const [viewYear, setViewYear] = useState(ciDate.getFullYear());

  // Second month
  const m2Month = viewMonth === 11 ? 0 : viewMonth + 1;
  const m2Year = viewMonth === 11 ? viewYear + 1 : viewYear;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Lock body scroll on mobile when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
  }, [open]);

  const presets = useMemo(() => {
    const fri = getNextFriday(today);
    return [
      { label: "Tonight", ci: today, co: addDays(today, 1) },
      { label: "This weekend", ci: fri, co: addDays(fri, 2) },
      { label: "1 week", ci: today, co: addDays(today, 7) },
      { label: "Next weekend", ci: addDays(fri, 7), co: addDays(fri, 9) },
      { label: "2 weeks", ci: today, co: addDays(today, 14) },
    ];
  }, [today]);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
    else setViewMonth(viewMonth - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
    else setViewMonth(viewMonth + 1);
  };

  const handleDayClick = (d: string) => {
    if (selecting === "checkIn") {
      onChange(d, d >= checkOut ? fmt(addDays(new Date(d), 1)) : checkOut);
      setSelecting("checkOut");
    } else {
      if (d <= checkIn) {
        onChange(d, fmt(addDays(new Date(d), 1)));
        setSelecting("checkOut");
      } else {
        onChange(checkIn, d);
        setOpen(false);
        setSelecting("checkIn");
      }
    }
  };

  const nights = Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000));
  const formatDisplay = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`;
  };

  return (
    <div ref={ref} className="relative">
      {/* Trigger — matches height of other fields */}
      <div className="flex gap-2">
        <button
          onClick={() => { setSelecting("checkIn"); setOpen(true); }}
          className={`flex-1 flex items-center gap-2 pl-9 pr-3 h-[42px] bg-bg rounded-xl text-sm border text-left relative transition-all ${
            open && selecting === "checkIn" ? "border-cta ring-2 ring-cta/20" : "border-border-light hover:border-cta/40"
          }`}
        >
          <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <span className="text-xs font-medium">{formatDisplay(checkIn)}</span>
        </button>
        <button
          onClick={() => { setSelecting("checkOut"); setOpen(true); }}
          className={`flex-1 flex items-center gap-2 pl-9 pr-3 h-[42px] bg-bg rounded-xl text-sm border text-left relative transition-all ${
            open && selecting === "checkOut" ? "border-cta ring-2 ring-cta/20" : "border-border-light hover:border-cta/40"
          }`}
        >
          <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <span className="text-xs font-medium">{formatDisplay(checkOut)}</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Mobile: full-screen overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-overlay z-40 sm:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 bg-white flex flex-col sm:hidden"
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border-light shrink-0">
                <h3 className="text-sm font-semibold">Select Dates</h3>
                <button onClick={() => setOpen(false)} className="text-xs font-medium text-cta">Close</button>
              </div>

              {/* Mobile date summary tabs */}
              <div className="flex gap-2 px-4 pt-3 pb-2 shrink-0">
                <button
                  onClick={() => setSelecting("checkIn")}
                  className={`flex-1 text-left px-3 py-2 rounded-xl border text-xs transition-all ${
                    selecting === "checkIn" ? "border-cta bg-cta/5 ring-1 ring-cta/20" : "border-border-light bg-bg"
                  }`}
                >
                  <p className="text-[10px] text-muted">Check-in</p>
                  <p className="font-semibold">{formatDisplay(checkIn)}</p>
                </button>
                <button
                  onClick={() => setSelecting("checkOut")}
                  className={`flex-1 text-left px-3 py-2 rounded-xl border text-xs transition-all ${
                    selecting === "checkOut" ? "border-cta bg-cta/5 ring-1 ring-cta/20" : "border-border-light bg-bg"
                  }`}
                >
                  <p className="text-[10px] text-muted">Check-out</p>
                  <p className="font-semibold">{formatDisplay(checkOut)}</p>
                </button>
                <div className="flex items-center justify-center px-2 text-xs text-muted">
                  {nights}n
                </div>
              </div>

              {/* Quick presets */}
              <div className="px-4 py-2 shrink-0">
                <div className="flex flex-wrap gap-1.5">
                  {presets.map((p) => {
                    const active = fmt(p.ci) === checkIn && fmt(p.co) === checkOut;
                    return (
                      <motion.button key={p.label} whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          onChange(fmt(p.ci), fmt(p.co));
                          setViewMonth(p.ci.getMonth());
                          setViewYear(p.ci.getFullYear());
                        }}
                        className={`text-[11px] px-2.5 py-1 rounded-full transition-colors ${
                          active ? "bg-cta text-white font-medium" : "bg-bg text-text"
                        }`}
                      >
                        {p.label}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Month nav */}
              <div className="flex items-center justify-between px-4 py-2 shrink-0">
                <button onClick={prevMonth} className="w-8 h-8 rounded-full hover:bg-bg flex items-center justify-center">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold">{MONTHS[viewMonth]} {viewYear}</span>
                <button onClick={nextMonth} className="w-8 h-8 rounded-full hover:bg-bg flex items-center justify-center">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable calendar */}
              <div className="flex-1 overflow-y-auto px-4 pb-4">
                <motion.div key={`m-${viewYear}-${viewMonth}`}
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
                  <MonthGrid year={viewYear} month={viewMonth}
                    checkIn={checkIn} checkOut={checkOut} today={todayStr}
                    selecting={selecting} hovered={hovered}
                    setHovered={setHovered} onDayClick={handleDayClick} />
                </motion.div>
                <div className="mt-4">
                  <motion.div key={`m2-${m2Year}-${m2Month}`}
                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2, delay: 0.05 }}>
                    <MonthGrid year={m2Year} month={m2Month}
                      checkIn={checkIn} checkOut={checkOut} today={todayStr}
                      selecting={selecting} hovered={hovered}
                      setHovered={setHovered} onDayClick={handleDayClick} />
                  </motion.div>
                </div>
              </div>

              {/* Mobile sticky footer */}
              <div className="shrink-0 border-t border-border-light bg-white px-4 py-3 flex items-center justify-between">
                <p className="text-xs text-muted">
                  <span className="font-medium text-text">{nights} night{nights > 1 ? "s" : ""}</span> · {formatDisplay(checkIn)} → {formatDisplay(checkOut)}
                </p>
                <button onClick={() => setOpen(false)}
                  className="bg-cta text-white text-xs font-semibold px-5 py-2 rounded-full hover:bg-cta-hover transition-colors">
                  Done
                </button>
              </div>
            </motion.div>

            {/* Desktop: dropdown panel */}
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              className="hidden sm:block absolute top-full left-0 mt-2 bg-white border border-border-light rounded-2xl shadow-lg z-30 p-5 min-w-[580px]"
            >
              {/* Quick presets */}
              <div className="mb-3">
                <p className="text-[10px] text-muted font-medium mb-1.5 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-warning" /> Quick Select
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {presets.map((p) => {
                    const active = fmt(p.ci) === checkIn && fmt(p.co) === checkOut;
                    return (
                      <motion.button key={p.label}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          onChange(fmt(p.ci), fmt(p.co));
                          setViewMonth(p.ci.getMonth());
                          setViewYear(p.ci.getFullYear());
                          setOpen(false);
                        }}
                        className={`text-[11px] px-2.5 py-1 rounded-full transition-colors ${
                          active ? "bg-cta text-white font-medium" : "bg-bg text-text hover:bg-cta/10 hover:text-cta"
                        }`}
                      >
                        {p.label}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-border-light pt-3">
                <div className="flex items-center justify-between mb-2 px-1">
                  <button onClick={prevMonth} className="w-7 h-7 rounded-full hover:bg-bg flex items-center justify-center transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div />
                  <button onClick={nextMonth} className="w-7 h-7 rounded-full hover:bg-bg flex items-center justify-center transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <motion.div
                  key={`${viewYear}-${viewMonth}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-6"
                >
                  <div className="flex-1 min-w-[250px]">
                    <MonthGrid year={viewYear} month={viewMonth}
                      checkIn={checkIn} checkOut={checkOut} today={todayStr}
                      selecting={selecting} hovered={hovered}
                      setHovered={setHovered} onDayClick={handleDayClick} />
                  </div>
                  <div className="w-px bg-border-light" />
                  <div className="flex-1 min-w-[250px]">
                    <MonthGrid year={m2Year} month={m2Month}
                      checkIn={checkIn} checkOut={checkOut} today={todayStr}
                      selecting={selecting} hovered={hovered}
                      setHovered={setHovered} onDayClick={handleDayClick} />
                  </div>
                </motion.div>
              </div>

              <div className="border-t border-border-light mt-3 pt-3 flex items-center justify-between">
                <p className="text-[11px] text-muted">
                  <span className="font-medium text-text">{nights} night{nights > 1 ? "s" : ""}</span>{" "}
                  · {formatDisplay(checkIn)} → {formatDisplay(checkOut)}
                </p>
                <button onClick={() => setOpen(false)} className="text-[11px] font-semibold text-cta hover:underline">
                  Done
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
