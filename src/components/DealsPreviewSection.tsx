"use client";
import { motion } from "framer-motion";
import { Tag, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { mockPromoCodes } from "@/lib/mock-data";

export default function DealsPreviewSection() {
  // Get top 3 active deals
  const activeDeals = mockPromoCodes
    .filter((promo) => promo.status === "active")
    .slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-heading text-xl sm:text-2xl font-semibold">
            Special Offers
          </h2>
          <p className="text-xs text-muted mt-0.5">Save with our exclusive promo codes</p>
        </div>
        <Link
          href="/deals"
          className="flex items-center gap-1.5 text-xs font-semibold text-cta hover:text-cta-hover transition-colors"
        >
          View All Deals <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeDeals.map((deal, i) => (
          <motion.div
            key={deal.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-cta/10 flex items-center justify-center text-cta shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading text-sm font-semibold mb-1">{deal.title}</h3>
                <p className="text-xs text-muted line-clamp-2">{deal.description}</p>
              </div>
            </div>

            <div className="bg-cta/10 rounded-lg p-3 mb-3 border border-cta/20">
              <div className="text-center">
                <p className="text-xs text-muted mb-0.5">Save</p>
                <p className="font-heading text-xl font-bold text-cta">
                  {deal.discountType === "percentage" 
                    ? `${deal.discount}%` 
                    : `$${deal.discount}`}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-1.5 border border-border-light">
                <code className="font-mono text-xs font-semibold text-text">
                  {deal.code}
                </code>
              </div>
              <Link
                href="/deals"
                className="text-xs font-semibold text-cta hover:text-cta-hover transition-colors flex items-center gap-1"
              >
                Details <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
