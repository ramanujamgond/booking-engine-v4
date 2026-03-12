"use client";
import { CreditCard, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";

interface PaymentSectionProps {
  amount: number;
  deliveryMethod: "email" | "physical";
  onPurchase: () => void;
  disabled?: boolean;
}

export default function PaymentSection({
  amount,
  deliveryMethod,
  onPurchase,
  disabled = false,
}: PaymentSectionProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const deliveryFee = deliveryMethod === "physical" ? 15 : 0;
  const total = amount + deliveryFee;

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(" ") : cleaned;
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const isFormValid =
    cardNumber.replace(/\s/g, "").length === 16 &&
    expiryDate.length === 5 &&
    cvv.length === 3 &&
    cardName.length > 0 &&
    amount >= 50;

  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-text">Payment Details</h3>

      {/* Payment Summary */}
      <div className="bg-bg rounded-xl p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Voucher Amount</span>
          <span className="font-semibold text-text">${amount}</span>
        </div>
        {deliveryMethod === "physical" && (
          <div className="flex justify-between text-sm">
            <span className="text-muted">Delivery Fee</span>
            <span className="font-semibold text-text">${deliveryFee}</span>
          </div>
        )}
        <div className="pt-2 border-t border-border-light flex justify-between">
          <span className="font-semibold text-text">Total</span>
          <span className="font-heading text-xl font-bold text-text">
            ${total}
          </span>
        </div>
      </div>

      {/* Card Details */}
      <div className="space-y-4">
        {/* Card Number */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <CreditCard className="w-4 h-4 text-muted" />
            Card Number
          </label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => {
              const formatted = formatCardNumber(e.target.value);
              if (formatted.replace(/\s/g, "").length <= 16) {
                setCardNumber(formatted);
              }
            }}
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
          />
        </div>

        {/* Card Name */}
        <div>
          <label className="text-sm font-medium text-text mb-2 block">
            Cardholder Name
          </label>
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="John Doe"
            className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
          />
        </div>

        {/* Expiry & CVV */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-text mb-2 block">
              Expiry Date
            </label>
            <input
              type="text"
              value={expiryDate}
              onChange={(e) => {
                const formatted = formatExpiryDate(e.target.value);
                if (formatted.replace(/\D/g, "").length <= 4) {
                  setExpiryDate(formatted);
                }
              }}
              placeholder="MM/YY"
              maxLength={5}
              className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-text mb-2 block">
              CVV
            </label>
            <input
              type="text"
              value={cvv}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                if (value.length <= 3) {
                  setCvv(value);
                }
              }}
              placeholder="123"
              maxLength={3}
              className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Security Note */}
      <div className="flex items-start gap-2 p-3 bg-[#2D6A4F]/5 border border-[#2D6A4F]/20 rounded-lg">
        <Lock className="w-4 h-4 text-[#2D6A4F] flex-shrink-0 mt-0.5" />
        <p className="text-xs text-muted">
          Your payment information is encrypted and secure. We never store your
          card details.
        </p>
      </div>

      {/* Purchase Button */}
      <button
        onClick={onPurchase}
        disabled={disabled || !isFormValid}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-cta text-white font-semibold text-sm hover:bg-cta-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-cta"
      >
        Purchase Gift Voucher
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Terms */}
      <p className="text-xs text-muted text-center">
        By purchasing, you agree to our{" "}
        <button className="text-[#2D6A4F] hover:underline">
          Terms & Conditions
        </button>{" "}
        and{" "}
        <button className="text-[#2D6A4F] hover:underline">
          Refund Policy
        </button>
      </p>
    </div>
  );
}
