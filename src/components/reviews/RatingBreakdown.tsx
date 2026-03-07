"use client";
import { motion } from "framer-motion";

interface RatingBreakdownProps {
  ratings: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  totalReviews: number;
  className?: string;
}

export default function RatingBreakdown({ ratings, totalReviews, className = '' }: RatingBreakdownProps) {
  const ratingLevels = [5, 4, 3, 2, 1] as const;

  const getPercentage = (count: number) => {
    return totalReviews > 0 ? (count / totalReviews) * 100 : 0;
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 ${className}`}>
      <h3 className="font-heading text-lg font-semibold text-text mb-4">Rating Breakdown</h3>
      
      <div className="space-y-3">
        {ratingLevels.map((level) => {
          const count = ratings[level];
          const percentage = getPercentage(count);

          return (
            <div key={level} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-16 flex-shrink-0">
                <span className="text-sm font-medium text-text">{level}</span>
                <span className="text-[#FFE44D]">⭐</span>
              </div>
              
              <div className="flex-1 h-2 bg-[#E8E3DA] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, delay: (5 - level) * 0.1 }}
                  className="h-full bg-[#2D6A4F] rounded-full"
                />
              </div>
              
              <span className="text-sm text-muted w-12 text-right">
                {Math.round(percentage)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
