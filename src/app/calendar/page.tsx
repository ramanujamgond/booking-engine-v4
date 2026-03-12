"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  CalendarGrid,
  MonthNavigator,
  PriceTrendChart,
  FlexibleDatesToggle,
} from "@/components/calendar";
import { calendarRates } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

export default function CalendarPage() {
  const router = useRouter();
  const currentDate = new Date();
  
  // Calendar state
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | undefined>();
  const [flexibleDates, setFlexibleDates] = useState(false);

  // Navigation handlers
  const handlePreviousMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  // Date selection handler
  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  // Book now handler
  const handleBookNow = () => {
    if (selectedDate) {
      // In a real app, this would navigate to booking with selected date
      router.push(`/?checkIn=${selectedDate}`);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <h1 className="font-heading text-4xl font-bold text-text mb-3">
              Find Your Perfect Dates
            </h1>
            <p className="text-lg text-muted">
              Browse our calendar to discover the best rates for your stay at Grand Hotel Paradise
            </p>
          </motion.div>

          {/* Flexible Dates Toggle */}
          <FlexibleDatesToggle
            enabled={flexibleDates}
            onToggle={setFlexibleDates}
          />

          {/* Month Navigator */}
          <MonthNavigator
            year={year}
            month={month}
            onPrevious={handlePreviousMonth}
            onNext={handleNextMonth}
          />

          {/* Calendar Grid */}
          <CalendarGrid
            year={year}
            month={month}
            rates={calendarRates}
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
          />

          {/* Selected Date Info */}
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 bg-white rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="font-heading text-lg font-semibold text-text mb-1">
                    Selected Date
                  </h3>
                  <p className="text-muted">
                    {new Date(selectedDate).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-2xl font-bold text-[#2D6A4F] mt-2">
                    ${calendarRates[selectedDate]?.rate}/night
                  </p>
                  {calendarRates[selectedDate]?.special && (
                    <p className="text-sm text-[#1A1A1A] bg-[#FFE44D] inline-block px-3 py-1 rounded-full mt-2 font-semibold">
                      {calendarRates[selectedDate].special}
                    </p>
                  )}
                </div>
                <button
                  onClick={handleBookNow}
                  className="group flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D6A4F] text-white font-semibold hover:bg-[#1A1A1A] transition-all"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Price Trend Chart */}
          <div className="mt-6">
            <PriceTrendChart
              year={year}
              month={month}
              rates={calendarRates}
            />
          </div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-6 bg-white rounded-xl p-6 shadow-sm"
          >
            <h3 className="font-heading text-lg font-semibold text-text mb-4">
              Legend
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-border-light flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text">Available</p>
                  <p className="text-xs text-muted">Standard rate</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FFE44D] flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text">Special Offer</p>
                  <p className="text-xs text-muted">Discounted rate</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text">Sold Out</p>
                  <p className="text-xs text-muted">No availability</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#2D6A4F] flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text">Selected</p>
                  <p className="text-xs text-muted">Your chosen date</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="mt-6 bg-white rounded-xl p-6 shadow-sm"
          >
            <h3 className="font-heading text-lg font-semibold text-text mb-4">
              Tips for Finding the Best Rates
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#2D6A4F] font-bold">•</span>
                <p className="text-sm text-muted">
                  <strong className="text-text">Book Early:</strong> Rates tend to increase as the date approaches. Book 2-3 months in advance for the best deals.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#2D6A4F] font-bold">•</span>
                <p className="text-sm text-muted">
                  <strong className="text-text">Weekday Stays:</strong> Monday through Thursday typically offer lower rates than weekend stays.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#2D6A4F] font-bold">•</span>
                <p className="text-sm text-muted">
                  <strong className="text-text">Special Offers:</strong> Look for dates highlighted in yellow for exclusive promotions and discounts.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#2D6A4F] font-bold">•</span>
                <p className="text-sm text-muted">
                  <strong className="text-text">Flexible Dates:</strong> Enable flexible dates to see rates for nearby dates and find the most affordable option.
                </p>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
