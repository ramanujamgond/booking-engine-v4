"use client";
import { Search, X } from "lucide-react";
import { useState } from "react";

interface HelpSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function HelpSearchBar({ 
  value, 
  onChange, 
  placeholder = "Type your question..." 
}: HelpSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="relative">
      <div
        className={`flex items-center gap-3 bg-white rounded-xl px-4 py-3 border-2 transition-all ${
          isFocused
            ? "border-[#2D6A4F] shadow-md"
            : "border-border-light shadow-sm"
        }`}
      >
        <Search className={`w-5 h-5 transition-colors ${isFocused ? "text-[#2D6A4F]" : "text-muted"}`} />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-text placeholder:text-muted focus:outline-none"
        />
        {value && (
          <button
            onClick={handleClear}
            className="p-1 hover:bg-bg rounded-full transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4 text-muted" />
          </button>
        )}
      </div>
    </div>
  );
}
