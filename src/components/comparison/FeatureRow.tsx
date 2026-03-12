"use client";
import { Check, X as XIcon } from "lucide-react";

interface FeatureRowProps {
  label: string;
  values: (string | number | boolean | string[])[];
  isHeader?: boolean;
}

export default function FeatureRow({ label, values, isHeader = false }: FeatureRowProps) {
  const renderValue = (value: string | number | boolean | string[]) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-[#2D6A4F]" />
      ) : (
        <XIcon className="w-5 h-5 text-muted" />
      );
    }
    
    if (Array.isArray(value)) {
      return (
        <div className="space-y-1">
          {value.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#2D6A4F] flex-shrink-0" />
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </div>
      );
    }
    
    return <span className={isHeader ? "font-medium" : ""}>{value}</span>;
  };

  return (
    <div className={`grid grid-cols-[200px_repeat(auto-fit,minmax(250px,1fr))] gap-4 border-b border-border-light ${isHeader ? "bg-[#F5F0E8]" : "bg-white"}`}>
      <div className={`px-4 py-3 font-medium text-text sticky left-0 ${isHeader ? "bg-[#F5F0E8]" : "bg-white"} border-r border-border-light`}>
        {label}
      </div>
      {values.map((value, index) => (
        <div
          key={index}
          className={`px-4 py-3 text-text flex items-center ${Array.isArray(value) ? "items-start" : "justify-center"}`}
        >
          {renderValue(value)}
        </div>
      ))}
    </div>
  );
}
