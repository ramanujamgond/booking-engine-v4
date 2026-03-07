"use client";
import { DollarSign, Clock } from "lucide-react";

interface RefundCalculatorProps {
  originalAmount: number;
  cancellationFee: number;
  refundAmount: number;
  refundTimeline: string;
  className?: string;
}

export default function RefundCalculator({
  originalAmount,
  cancellationFee,
  refundAmount,
  refundTimeline,
  className = ''
}: RefundCalculatorProps) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="w-5 h-5 text-text" />
        <h3 className="font-heading text-lg font-semibold text-text">
          Refund Breakdown
        </h3>
      </div>

      <div className="space-y-3">
        {/* Original Amount */}
        <div className="flex justify-between text-sm">
          <span className="text-muted">Original Amount</span>
          <span className="text-text font-medium">
            ${originalAmount.toFixed(2)}
          </span>
        </div>

        {/* Cancellation Fee */}
        <div className="flex justify-between text-sm">
          <span className="text-muted">Cancellation Fee</span>
          <span className={`font-medium ${cancellationFee > 0 ? 'text-[#DC2626]' : 'text-[#2D6A4F]'}`}>
            {cancellationFee > 0 ? `-$${cancellationFee.toFixed(2)}` : '$0.00'}
          </span>
        </div>

        {/* Refund Amount */}
        <div className="flex justify-between pt-3 border-t-2 border-text">
          <span className="font-heading text-lg font-semibold text-text">
            Refund Amount
          </span>
          <span className="font-heading text-xl font-semibold text-[#2D6A4F]">
            ${refundAmount.toFixed(2)}
          </span>
        </div>

        {/* Refund Timeline */}
        <div className="mt-4 pt-4 border-t border-border-light">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted font-medium mb-1">Refund Timeline</p>
              <p className="text-sm text-text">{refundTimeline}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
