"use client";
import { ChevronDown } from "lucide-react";

interface CancellationReasonDropdownProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const cancellationReasons = [
  { value: '', label: 'Select a reason...' },
  { value: 'change_of_plans', label: 'Change of plans' },
  { value: 'found_better_deal', label: 'Found a better deal' },
  { value: 'travel_restrictions', label: 'Travel restrictions' },
  { value: 'health_concerns', label: 'Health concerns' },
  { value: 'work_commitments', label: 'Work commitments' },
  { value: 'personal_reasons', label: 'Personal reasons' },
  { value: 'other', label: 'Other' },
];

export default function CancellationReasonDropdown({
  value,
  onChange,
  className = ''
}: CancellationReasonDropdownProps) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm ${className}`}>
      <label htmlFor="cancellation-reason" className="block text-sm font-medium text-text mb-2">
        Reason for Cancellation
      </label>
      <div className="relative">
        <select
          id="cancellation-reason"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-[#F5F0E8] border border-[#E0DBD1] rounded-lg px-4 py-3 pr-10 text-text text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent transition-all"
        >
          {cancellationReasons.map((reason) => (
            <option key={reason.value} value={reason.value}>
              {reason.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" />
      </div>
      <p className="mt-2 text-xs text-muted">
        This helps us improve our service
      </p>
    </div>
  );
}
