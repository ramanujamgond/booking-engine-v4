"use client";
import { motion } from "framer-motion";
import { Copy, Check, Calendar, Tag as TagIcon } from "lucide-react";
import { useState } from "react";
import Badge from "@/components/shared/Badge";
import type { PromoCode } from "@/lib/mock-data";

interface PromoCardProps {
  promo: PromoCode;
  index: number;
}

export default function PromoCard({ promo, index }: PromoCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const isExpired = promo.status === "expired";
  const isUpcoming = promo.status === "upcoming";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all ${
        isExpired ? "opacity-60" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <TagIcon className="w-4 h-4 text-muted" />
            <h3 className="font-heading text-lg font-semibold text-text">
              {promo.title}
            </h3>
          </div>
          <p className="text-sm text-muted">
            {promo.description}
          </p>
        </div>
        <Badge variant={isExpired ? "cancelled" : isUpcoming ? "pending" : "confirmed"}>
          {promo.status.charAt(0).toUpperCase() + promo.status.slice(1)}
        </Badge>
      </div>

      {/* Discount Amount */}
      <div className="bg-cta/10 rounded-lg p-4 mb-4 border border-cta/20">
        <div className="text-center">
          <p className="text-sm text-muted mb-1">Save</p>
          <p className="font-heading text-3xl font-bold text-cta">
            {promo.discountType === "percentage" ? `${promo.discount}%` : `$${promo.discount}`}
          </p>
        </div>
      </div>

      {/* Promo Code */}
      <div className="mb-4">
        <div className="flex items-center gap-2 bg-bg rounded-lg p-3 border border-border-light">
          <code className="flex-1 font-mono text-sm font-semibold text-text">
            {promo.code}
          </code>
          <button
            onClick={handleCopy}
            disabled={isExpired}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              copied
                ? "bg-cta text-white"
                : isExpired
                ? "bg-border-light text-muted cursor-not-allowed"
                : "bg-text text-white hover:bg-cta"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Validity */}
      <div className="flex items-center gap-2 text-xs text-muted mb-4">
        <Calendar className="w-3.5 h-3.5" />
        <span>
          Valid: {formatDate(promo.validFrom)} - {formatDate(promo.validTo)}
        </span>
      </div>

      {/* Terms */}
      <div className="border-t border-border-light pt-4">
        <p className="text-xs font-semibold text-text mb-2">Terms & Conditions:</p>
        <ul className="space-y-1">
          {promo.terms.slice(0, 2).map((term, idx) => (
            <li key={idx} className="text-xs text-muted flex items-start gap-1.5">
              <span className="text-cta mt-0.5">•</span>
              <span>{term}</span>
            </li>
          ))}
        </ul>
        {promo.terms.length > 2 && (
          <button className="text-xs text-cta hover:underline mt-2">
            +{promo.terms.length - 2} more terms
          </button>
        )}
      </div>
    </motion.div>
  );
}
