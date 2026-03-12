"use client";
import { PenSquare } from "lucide-react";

interface WriteReviewButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function WriteReviewButton({ onClick, className = '' }: WriteReviewButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Default behavior: show alert (in a real app, this would open a modal)
      alert('Write a review feature coming soon! This would open a review form modal.');
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-2 px-6 py-3 bg-[#2D6A4F] text-white rounded-full font-medium hover:bg-[#245a41] transition-all hover:scale-105 shadow-sm ${className}`}
    >
      <PenSquare className="w-5 h-5" />
      <span>Write a Review</span>
      <span className="text-lg">↗</span>
    </button>
  );
}
