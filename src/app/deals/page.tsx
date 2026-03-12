"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, Tag as TagIcon, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PromoCard from "@/components/deals/PromoCard";
import DealsFilter from "@/components/deals/DealsFilter";
import { mockPromoCodes } from "@/lib/mock-data";

export default function DealsPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "active" | "upcoming" | "expired">("all");

  // Calculate filter counts
  const counts = useMemo(() => {
    return {
      all: mockPromoCodes.length,
      active: mockPromoCodes.filter((p) => p.status === "active").length,
      upcoming: mockPromoCodes.filter((p) => p.status === "upcoming").length,
      expired: mockPromoCodes.filter((p) => p.status === "expired").length,
    };
  }, []);

  // Filter promo codes based on active filter
  const filteredPromoCodes = useMemo(() => {
    if (activeFilter === "all") return mockPromoCodes;
    return mockPromoCodes.filter((promo) => promo.status === activeFilter);
  }, [activeFilter]);

  // Get featured deal (first active promo with highest discount)
  const featuredDeal = useMemo(() => {
    const activePromos = mockPromoCodes.filter((p) => p.status === "active");
    return activePromos.reduce((max, promo) => {
      const currentValue = promo.discountType === "percentage" ? promo.discount : promo.discount / 10;
      const maxValue = max.discountType === "percentage" ? max.discount : max.discount / 10;
      return currentValue > maxValue ? promo : max;
    }, activePromos[0]);
  }, []);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text mb-4 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to rooms
        </Link>

        <div className="mb-6">
          <h1 className="font-heading text-2xl sm:text-3xl font-semibold">Deals & Promotions</h1>
          <p className="text-sm text-muted mt-1">Save on your next stay with our exclusive promo codes and special offers.</p>
        </div>

        {/* Featured Deal Card */}
        {featuredDeal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all mb-6"
          >
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-cta" />
                <span className="text-xs font-semibold text-cta uppercase tracking-wide">
                  Featured Deal
                </span>
              </div>

              <h2 className="font-heading text-xl md:text-2xl font-semibold mb-2">
                {featuredDeal.title}
              </h2>

              <p className="text-sm text-muted mb-4">
                {featuredDeal.description}
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="bg-cta/10 rounded-lg px-6 py-3 border border-cta/20">
                  <p className="font-heading text-2xl font-bold text-cta">
                    {featuredDeal.discountType === "percentage" 
                      ? `${featuredDeal.discount}% OFF` 
                      : `$${featuredDeal.discount} OFF`}
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-bg rounded-lg px-4 py-2 border border-border-light">
                  <span className="text-xs text-muted">Code:</span>
                  <code className="font-mono text-sm font-semibold text-text">
                    {featuredDeal.code}
                  </code>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter Tabs */}
        <DealsFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={counts}
        />

        {/* Promo Cards Grid */}
        {filteredPromoCodes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPromoCodes.map((promo, index) => (
              <PromoCard key={promo.id} promo={promo} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-border-light rounded-full mb-4">
              <TagIcon className="w-8 h-8 text-muted" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-text mb-2">
              No deals found
            </h3>
            <p className="text-muted">
              Try selecting a different filter to see more deals.
            </p>
          </motion.div>
        )}
      </div>

      <Footer />
      <div className="h-16 bg-text" />
    </div>
  );
}
