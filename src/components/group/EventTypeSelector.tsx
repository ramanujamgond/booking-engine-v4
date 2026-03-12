"use client";
import { ChevronDown } from "lucide-react";
import { mockEventTypes } from "@/lib/mock-data";

interface EventTypeSelectorProps {
  selectedEventType: string;
  onEventTypeChange: (eventType: string) => void;
}

export default function EventTypeSelector({
  selectedEventType,
  onEventTypeChange,
}: EventTypeSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-text mb-2">
        Event Type
      </label>
      <div className="relative">
        <select
          value={selectedEventType}
          onChange={(e) => onEventTypeChange(e.target.value)}
          className="w-full px-4 py-3 text-sm border border-border-light rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors bg-white cursor-pointer"
        >
          <option value="">Select event type</option>
          {mockEventTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" />
      </div>
      <p className="text-xs text-muted mt-2">
        This helps us provide tailored recommendations for your event
      </p>
    </div>
  );
}
