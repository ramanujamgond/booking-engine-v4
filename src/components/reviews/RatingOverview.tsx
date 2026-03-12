interface RatingOverviewProps {
  overallRating: number;
  totalReviews: number;
  className?: string;
}

export default function RatingOverview({ overallRating, totalReviews, className = '' }: RatingOverviewProps) {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={`full-${i}`} className="text-[#FFE44D]">
          ⭐
        </span>
      );
    }

    if (hasHalfStar && fullStars < 5) {
      stars.push(
        <span key="half" className="text-[#FFE44D]">
          ⭐
        </span>
      );
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-[#E8E3DA]">
          ⭐
        </span>
      );
    }

    return stars;
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 ${className}`}>
      <h2 className="font-heading text-2xl font-semibold text-text mb-4">Guest Reviews</h2>
      
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="text-5xl font-heading font-bold text-text mb-2">
            {overallRating.toFixed(1)}
          </div>
          <div className="flex items-center justify-center gap-1 mb-2">
            {renderStars(overallRating)}
          </div>
          <p className="text-sm text-muted">
            Based on {totalReviews.toLocaleString()} reviews
          </p>
        </div>
      </div>
    </div>
  );
}
