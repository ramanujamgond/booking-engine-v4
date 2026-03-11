"use client";
import { Info } from "lucide-react";

interface TaxBreakdownProps {
  subtotal: number;
  gstPercent?: number;
  serviceChargePercent?: number;
  tourismTaxPercent?: number;
  formatPrice: (amount: number) => string;
}

export default function TaxBreakdown({
  subtotal,
  gstPercent = 12,
  serviceChargePercent = 10,
  tourismTaxPercent = 2,
  formatPrice,
}: TaxBreakdownProps) {
  const gst = (subtotal * gstPercent) / 100;
  const serviceCharge = (subtotal * serviceChargePercent) / 100;
  const tourismTax = (subtotal * tourismTaxPercent) / 100;
  const totalTax = gst + serviceCharge + tourismTax;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">GST ({gstPercent}%)</span>
        <span>{formatPrice(gst)}</span>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">Service Charge ({serviceChargePercent}%)</span>
        <span>{formatPrice(serviceCharge)}</span>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">Tourism Tax ({tourismTaxPercent}%)</span>
        <span>{formatPrice(tourismTax)}</span>
      </div>
      <div className="border-t border-border-light pt-2 flex items-center justify-between text-xs font-medium">
        <span>Total Taxes & Fees</span>
        <span>{formatPrice(totalTax)}</span>
      </div>
    </div>
  );
}
