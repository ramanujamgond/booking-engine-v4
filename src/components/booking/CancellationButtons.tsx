"use client";
import { X, ArrowRight } from "lucide-react";

interface CancellationButtonsProps {
  onConfirm: () => void;
  onCancel: () => void;
  isConfirmDisabled?: boolean;
  isLoading?: boolean;
  className?: string;
}

export default function CancellationButtons({
  onConfirm,
  onCancel,
  isConfirmDisabled = false,
  isLoading = false,
  className = ''
}: CancellationButtonsProps) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      {/* Keep Booking Button */}
      <button
        onClick={onCancel}
        disabled={isLoading}
        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#2D6A4F] text-white rounded-full font-medium text-sm hover:bg-[#245A42] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>Keep Booking</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Confirm Cancellation Button */}
      <button
        onClick={onConfirm}
        disabled={isConfirmDisabled || isLoading}
        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-[#DC2626] text-[#DC2626] rounded-full font-medium text-sm hover:bg-[#DC2626] hover:text-white active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#DC2626]"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <X className="w-4 h-4" />
            <span>Confirm Cancellation</span>
          </>
        )}
      </button>
    </div>
  );
}
