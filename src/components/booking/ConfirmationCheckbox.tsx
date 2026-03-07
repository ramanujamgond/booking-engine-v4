"use client";
import { Check } from "lucide-react";

interface ConfirmationCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export default function ConfirmationCheckbox({
  checked,
  onChange,
  label = "I understand the cancellation policy and refund terms",
  className = ''
}: ConfirmationCheckboxProps) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm ${className}`}>
      <label className="flex items-start gap-3 cursor-pointer group">
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-5 h-5 border-2 border-[#E0DBD1] rounded bg-[#F5F0E8] peer-checked:bg-[#2D6A4F] peer-checked:border-[#2D6A4F] peer-focus:ring-2 peer-focus:ring-[#2D6A4F] peer-focus:ring-offset-2 transition-all flex items-center justify-center">
            {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
          </div>
        </div>
        <span className="text-sm text-text leading-relaxed group-hover:text-[#2D6A4F] transition-colors">
          {label}
        </span>
      </label>
    </div>
  );
}
