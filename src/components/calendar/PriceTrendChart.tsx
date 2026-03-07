"use client";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

interface PriceTrendChartProps {
  year: number;
  month: number;
  rates: Record<string, { rate: number; available: boolean; special?: string }>;
}

export default function PriceTrendChart({ year, month, rates }: PriceTrendChartProps) {
  // Get all dates for the month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthRates: number[] = [];
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateKey = date.toISOString().split("T")[0];
    const rateData = rates[dateKey];
    if (rateData && rateData.available) {
      monthRates.push(rateData.rate);
    }
  }

  if (monthRates.length === 0) {
    return null;
  }

  const minRate = Math.min(...monthRates);
  const maxRate = Math.max(...monthRates);
  const avgRate = Math.round(monthRates.reduce((a, b) => a + b, 0) / monthRates.length);
  
  // Calculate trend (compare first half vs second half)
  const midPoint = Math.floor(monthRates.length / 2);
  const firstHalfAvg = monthRates.slice(0, midPoint).reduce((a, b) => a + b, 0) / midPoint;
  const secondHalfAvg = monthRates.slice(midPoint).reduce((a, b) => a + b, 0) / (monthRates.length - midPoint);
  const trend = secondHalfAvg > firstHalfAvg ? "up" : "down";
  const trendPercent = Math.abs(Math.round(((secondHalfAvg - firstHalfAvg) / firstHalfAvg) * 100));

  // Create simple bar chart data
  const chartBars = monthRates.map((rate) => {
    const height = ((rate - minRate) / (maxRate - minRate)) * 100;
    return height;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-white rounded-xl p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-lg font-semibold text-text">
          Price Trends
        </h3>
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
          trend === "up" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
        }`}>
          {trend === "up" ? (
            <TrendingUp className="w-3.5 h-3.5" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5" />
          )}
          {trendPercent}% {trend === "up" ? "increase" : "decrease"}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-xs text-muted mb-1">Lowest</p>
          <p className="font-heading text-xl font-bold text-[#2D6A4F]">
            ${minRate}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted mb-1">Average</p>
          <p className="font-heading text-xl font-bold text-text">
            ${avgRate}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted mb-1">Highest</p>
          <p className="font-heading text-xl font-bold text-red-600">
            ${maxRate}
          </p>
        </div>
      </div>

      {/* Simple bar chart */}
      <div className="relative h-24 flex items-end gap-0.5">
        {chartBars.map((height, index) => (
          <motion.div
            key={index}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ duration: 0.5, delay: index * 0.01 }}
            className="flex-1 bg-[#2D6A4F] rounded-t-sm min-h-[4px]"
            style={{ opacity: 0.6 + (height / 100) * 0.4 }}
          />
        ))}
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2 text-xs text-muted">
        <span>Day 1</span>
        <span>Day {Math.floor(daysInMonth / 2)}</span>
        <span>Day {daysInMonth}</span>
      </div>
    </motion.div>
  );
}
