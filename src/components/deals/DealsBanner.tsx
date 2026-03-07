"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface DealsBannerProps {
  title: string;
  description: string;
  discount: string;
  className?: string;
}

export default function DealsBanner({ title, description, discount, className = "" }: DealsBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFE44D] to-[#FFC700] p-8 md:p-12 ${className}`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-6 h-6 text-[#1A1A1A]" />
          <span className="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wide">
            Featured Deal
          </span>
        </div>
        
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-3">
          {title}
        </h2>
        
        <p className="text-lg text-[#1A1A1A]/80 mb-6 max-w-2xl">
          {description}
        </p>

        <div className="inline-flex items-center gap-3">
          <div className="bg-[#1A1A1A] text-white px-6 py-3 rounded-full font-heading text-2xl font-bold">
            {discount}
          </div>
          <span className="text-[#1A1A1A] font-medium">
            Limited Time Offer
          </span>
        </div>
      </div>
    </motion.div>
  );
}
