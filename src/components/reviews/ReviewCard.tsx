"use client";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export interface Review {
  id: string;
  guestName: string;
  guestCountry: string;
  avatar: string;
  rating: number;
  date: string;
  reviewText: string;
  verifiedBooking: boolean;
  hotelResponse?: {
    text: string;
    date: string;
    responderName: string;
  };
  travelerType?: string;
}

interface ReviewCardProps {
  review: Review;
  className?: string;
}

export default function ReviewCard({ review, className = '' }: ReviewCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < rating ? "text-[#FFE44D]" : "text-[#E8E3DA]"}>
        ⭐
      </span>
    ));
  };

  const getCountryFlag = (country: string) => {
    const flagMap: Record<string, string> = {
      "United States": "🇺🇸",
      "United Kingdom": "🇬🇧",
      "Japan": "🇯🇵",
      "Italy": "🇮🇹",
      "India": "🇮🇳",
      "Canada": "🇨🇦",
      "Australia": "🇦🇺",
      "Germany": "🇩🇪",
      "France": "🇫🇷",
      "Spain": "🇪🇸",
    };
    return flagMap[country] || "🌍";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`bg-white rounded-xl shadow-sm p-6 ${className}`}
    >
      {/* Guest Info */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center font-semibold flex-shrink-0">
          {review.avatar}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-text">{review.guestName}</h4>
            <span className="text-lg">{getCountryFlag(review.guestCountry)}</span>
          </div>
          
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1">
              {renderStars(review.rating)}
            </div>
            <span className="text-sm text-muted">•</span>
            <span className="text-sm text-muted">{review.date}</span>
            {review.verifiedBooking && (
              <>
                <span className="text-sm text-muted">•</span>
                <div className="flex items-center gap-1 text-[#2D6A4F]">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Verified Booking</span>
                </div>
              </>
            )}
          </div>

          {review.travelerType && (
            <div className="mt-2">
              <span className="inline-flex items-center rounded bg-[#E8E3DA] px-2 py-1 text-xs text-[#1A1A1A]">
                {review.travelerType}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Review Text */}
      <p className="text-text leading-relaxed mb-4">{review.reviewText}</p>

      {/* Hotel Response */}
      {review.hotelResponse && (
        <div className="mt-4 pt-4 border-t border-border-light">
          <div className="bg-[#F5F0E8] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold text-sm text-text">Hotel Response</span>
              <span className="text-sm text-muted">• {review.hotelResponse.date}</span>
            </div>
            <p className="text-sm text-text leading-relaxed">{review.hotelResponse.text}</p>
            <p className="text-xs text-muted mt-2">— {review.hotelResponse.responderName}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
