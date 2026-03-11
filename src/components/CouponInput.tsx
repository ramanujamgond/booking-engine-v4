"use client";
import { useState } from "react";
import { Tag, X, Check } from "lucide-react";

interface CouponInputProps {
  onApply: (code: string) => void;
  appliedCoupon?: { code: string; discount: number; description: string } | null;
  onRemove: () => void;
}

export default function CouponInput({ onApply, appliedCoupon, onRemove }: CouponInputProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleApply = () => {
    if (!code.trim()) {
      setError("Please enter a coupon code");
      return;
    }
    setError("");
    onApply(code.toUpperCase());
    setCode("");
  };

  if (appliedCoupon) {
    return (
      <div className="bg-success/10 border border-success/30 rounded-lg p-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-success" />
            <span className="text-sm font-semibold text-success">Coupon Applied</span>
          </div>
          <button
            onClick={onRemove}
            className="text-muted hover:text-error transition-colors"
            aria-label="Remove coupon"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-muted mb-1">
          <span className="font-medium text-text">{appliedCoupon.code}</span> - {appliedCoupon.description}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && handleApply()}
            placeholder="Enter coupon code"
            className="w-full pl-9 pr-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
          />
        </div>
        <button
          onClick={handleApply}
          className="px-4 py-2 bg-cta text-white text-sm font-medium rounded-lg hover:bg-cta-hover transition-colors"
        >
          Apply
        </button>
      </div>
      {error && <p className="text-xs text-error mt-1">{error}</p>}
    </div>
  );
}
