"use client";
import { AlertTriangle } from "lucide-react";

interface CancellationPolicyCardProps {
  policy: string;
  className?: string;
}

export default function CancellationPolicyCard({ 
  policy, 
  className = '' 
}: CancellationPolicyCardProps) {
  return (
    <div className={`bg-[#FFF9E6] border-2 border-[#FFE44D] rounded-xl p-6 ${className}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-[#D97706]" />
        </div>
        <div className="flex-1">
          <h3 className="font-heading text-base font-semibold text-text mb-2">
            Cancellation Policy
          </h3>
          <p className="text-sm text-text leading-relaxed">
            {policy}
          </p>
        </div>
      </div>
    </div>
  );
}
