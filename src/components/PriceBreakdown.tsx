"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, Info, DollarSign } from "lucide-react";
import TaxBreakdown from "./TaxBreakdown";
import { useBooking, Currency, currencyConfig } from "@/lib/booking-context";

interface PriceItem {
  label: string;
  amount: number;
  detail?: string;
}

interface PriceBreakdownProps {
  items: PriceItem[];
  nights: number;
  subtotal: number;
  discount?: number;
  discountLabel?: string;
  formatPrice: (amount: number) => string;
  showCurrencySelector?: boolean;
  showTaxBreakdown?: boolean;
  compact?: boolean;
}

export default function PriceBreakdown({
  items,
  nights,
  subtotal,
  discount = 0,
  discountLabel,
  formatPrice,
  showCurrencySelector = true,
  showTaxBreakdown = true,
  compact = false,
}: PriceBreakdownProps) {
  const [taxExpanded, setTaxExpanded] = useState(!compact);
  const { currency, setCurrency } = useBooking();

  // Calculate taxes
  const gst = (subtotal * 12) / 100;
  const serviceCharge = (subtotal * 10) / 100;
  const tourismTax = (subtotal * 2) / 100;
  const totalTax = gst + serviceCharge + tourismTax;
  const grandTotal = subtotal + totalTax - discount;

  return (
    <div className="space-y-3">
      {/* Line Items */}
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex justify-between text-xs">
            <span className="text-muted">
              {item.label}
              {item.detail && <span className="text-[10px]"> ({item.detail})</span>}
            </span>
            <span>{formatPrice(item.amount)}</span>
          </div>
        ))}
      </div>

      {/* Subtotal */}
      <div className="border-t border-border-light pt-2 flex justify-between text-sm">
        <span className="text-muted">Subtotal</span>
        <span className="font-medium">{formatPrice(subtotal)}</span>
      </div>

      {/* Tax Breakdown */}
      {showTaxBreakdown && (
        <div className="border-t border-border-light pt-2">
          <button
            onClick={() => setTaxExpanded(!taxExpanded)}
            className="w-full flex items-center justify-between text-xs font-medium mb-2 hover:text-cta transition-colors"
          >
            <span>Taxes & Fees</span>
            <div className="flex items-center gap-2">
              <span>{formatPrice(totalTax)}</span>
              {taxExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </div>
          </button>
          {taxExpanded && (
            <TaxBreakdown
              subtotal={subtotal}
              formatPrice={formatPrice}
            />
          )}
        </div>
      )}

      {/* Discount */}
      {discount > 0 && (
        <div className="bg-success/10 border border-success/30 rounded-lg p-2 flex justify-between text-xs">
          <span className="text-success font-medium">
            {discountLabel || "Discount"}
          </span>
          <span className="text-success font-semibold">-{formatPrice(discount)}</span>
        </div>
      )}

      {/* Grand Total */}
      <div className="border-t-2 border-border-light pt-3 flex justify-between items-center">
        <span className="text-sm font-semibold">Total</span>
        <span className="text-lg font-bold text-cta">{formatPrice(grandTotal)}</span>
      </div>

      {/* Currency Selector */}
      {showCurrencySelector && (
        <div className="flex items-center justify-between pt-2 border-t border-border-light">
          <span className="text-[10px] text-muted">Currency</span>
          <div className="flex items-center gap-2">
            <DollarSign className="w-3.5 h-3.5 text-muted" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="text-xs font-medium bg-transparent border-none focus:outline-none cursor-pointer"
            >
              {Object.entries(currencyConfig).map(([code, config]) => (
                <option key={code} value={code}>
                  {config.symbol} {code}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Tax Included Notice */}
      <div className="flex items-start gap-2 bg-accent/10 rounded-lg p-2">
        <Info className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
        <p className="text-[10px] text-muted">
          All prices include taxes and fees. No hidden charges.
        </p>
      </div>
    </div>
  );
}
