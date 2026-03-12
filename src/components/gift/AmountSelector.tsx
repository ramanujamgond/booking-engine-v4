"use client";
import { motion } from "framer-motion";
import { DollarSign } from "lucide-react";

interface AmountSelectorProps {
  selectedAmount: number;
  customAmount: string;
  onAmountSelect: (amount: number) => void;
  onCustomAmountChange: (value: string) => void;
}

const presetAmounts = [100, 250, 500, 1000];

export default function AmountSelector({
  selectedAmount,
  customAmount,
  onAmountSelect,
  onCustomAmountChange,
}: AmountSelectorProps) {
  const isCustom = !presetAmounts.includes(selectedAmount);

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-text mb-3">
        Select Amount
      </label>

      {/* Preset Amounts */}
      <div className="grid grid-cols-2 gap-3">
        {presetAmounts.map((amount, index) => (
          <motion.button
            key={amount}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onAmountSelect(amount)}
            className={`relative px-6 py-4 rounded-xl text-center font-heading font-semibold transition-all ${
              selectedAmount === amount && !isCustom
                ? "bg-[#FFE44D] text-[#1A1A1A] shadow-md scale-105"
                : "bg-white text-text border border-border-light hover:border-[#FFE44D] hover:shadow-sm"
            }`}
          >
            <span className="text-2xl">${amount}</span>
          </motion.button>
        ))}
      </div>

      {/* Custom Amount */}
      <div>
        <button
          onClick={() => {
            onAmountSelect(0);
            onCustomAmountChange("");
          }}
          className={`w-full px-6 py-4 rounded-xl text-center font-heading font-semibold transition-all ${
            isCustom
              ? "bg-[#FFE44D] text-[#1A1A1A] shadow-md"
              : "bg-white text-text border border-border-light hover:border-[#FFE44D] hover:shadow-sm"
          }`}
        >
          Custom Amount
        </button>

        {isCustom && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-3"
          >
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input
                type="number"
                min="50"
                max="10000"
                value={customAmount}
                onChange={(e) => onCustomAmountChange(e.target.value)}
                placeholder="Enter amount (min $50)"
                className="w-full pl-12 pr-4 py-3 text-lg border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
              />
            </div>
            <p className="text-xs text-muted mt-2">
              Minimum: $50 • Maximum: $10,000
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
