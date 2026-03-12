"use client";
import { Mail, Package } from "lucide-react";

interface DeliveryMethodSelectorProps {
  deliveryMethod: "email" | "physical";
  onDeliveryMethodChange: (method: "email" | "physical") => void;
}

export default function DeliveryMethodSelector({
  deliveryMethod,
  onDeliveryMethodChange,
}: DeliveryMethodSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-text">
        Delivery Method
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Email Delivery */}
        <button
          onClick={() => onDeliveryMethodChange("email")}
          className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
            deliveryMethod === "email"
              ? "border-[#2D6A4F] bg-[#2D6A4F]/5"
              : "border-border-light hover:border-[#2D6A4F]/30"
          }`}
        >
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              deliveryMethod === "email"
                ? "bg-[#2D6A4F] text-white"
                : "bg-bg text-muted"
            }`}
          >
            <Mail className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm text-text mb-1">
              Email Delivery
            </p>
            <p className="text-xs text-muted">
              Instant delivery to recipient's inbox
            </p>
            <p className="text-xs font-semibold text-[#2D6A4F] mt-1">
              Free • Instant
            </p>
          </div>
        </button>

        {/* Physical Delivery */}
        <button
          onClick={() => onDeliveryMethodChange("physical")}
          className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
            deliveryMethod === "physical"
              ? "border-[#2D6A4F] bg-[#2D6A4F]/5"
              : "border-border-light hover:border-[#2D6A4F]/30"
          }`}
        >
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              deliveryMethod === "physical"
                ? "bg-[#2D6A4F] text-white"
                : "bg-bg text-muted"
            }`}
          >
            <Package className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm text-text mb-1">
              Physical Card
            </p>
            <p className="text-xs text-muted">
              Beautifully designed gift card by mail
            </p>
            <p className="text-xs font-semibold text-muted mt-1">
              $15 • 5-7 business days
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
