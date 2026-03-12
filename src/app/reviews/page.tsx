"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  RatingOverview,
  RatingBreakdown,
  ReviewFilters,
  ReviewCard,
  WriteReviewButton,
  type ReviewFilterState,
} from "@/components/reviews";
import Pagination from "@/components/shared/Pagination";
import { detailedReviews } from "@/lib/mock-data";

const REVIEWS_PER_PAGE = 5;

export default function ReviewsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<ReviewFilterState>({
    rating: null,
    sortBy: "recent",
    travelerType: null,
  });

  // Calculate rating breakdown
  const ratingBreakdown = useMemo(() => {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    detailedReviews.forEach((review) => {
      breakdown[review.rating as keyof typeof breakdown]++;
    });
    return breakdown;
  }, []);

  // Calculate overall rating
  const overallRating = useMemo(() => {
    const total = detailedReviews.reduce((sum, review) => sum + review.rating, 0);
    return total / detailedReviews.length;
  }, []);

  // Filter and sort reviews
  const filteredReviews = useMemo(() => {
    let filtered = [...detailedReviews];

    // Filter by rating
    if (filters.rating !== null) {
      filtered = filtered.filter((review) => review.rating >= filters.rating!);
    }

    // Filter by traveler type
    if (filters.travelerType !== null) {
      filtered = filtered.filter(
        (review) =>
          review.travelerType?.toLowerCase() === filters.travelerType?.toLowerCase()
      );
    }

    // Sort reviews
    filtered.sort((a, b) => {
      if (filters.sortBy === "highest") {
        return b.rating - a.rating;
      } else if (filters.sortBy === "lowest") {
        return a.rating - b.rating;
      }
      // Default: most recent (already in order in mock data)
      return 0;
    });

    return filtered;
  }, [filters]);

  // Pagination
  const totalPages = Math.ceil(filteredReviews.length / REVIEWS_PER_PAGE);
  const paginatedReviews = useMemo(() => {
    const startIndex = (currentPage - 1) * REVIEWS_PER_PAGE;
    const endIndex = startIndex + REVIEWS_PER_PAGE;
    return filteredReviews.slice(startIndex, endIndex);
  }, [filteredReviews, currentPage]);

  // Reset to page 1 when filters change
  const handleFilterChange = (newFilters: ReviewFilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top of reviews section
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <h1 className="font-heading text-4xl font-bold text-text mb-2">
              Guest Reviews
            </h1>
            <p className="text-lg text-muted">
              Read what our guests have to say about their stay at Grand Hotel Paradise
            </p>
          </motion.div>

          {/* Rating Overview and Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <RatingOverview
                overallRating={overallRating}
                totalReviews={detailedReviews.length}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <RatingBreakdown
                ratings={ratingBreakdown}
                totalReviews={detailedReviews.length}
              />
            </motion.div>
          </div>

          {/* Main Content: Filters + Reviews */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <ReviewFilters filters={filters} onFilterChange={handleFilterChange} />
            </motion.div>

            {/* Reviews List */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="mb-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-2xl font-semibold text-text">
                    {filteredReviews.length} {filteredReviews.length === 1 ? "Review" : "Reviews"}
                  </h2>
                  <WriteReviewButton />
                </div>

                {/* Reviews */}
                {paginatedReviews.length > 0 ? (
                  <div className="space-y-4">
                    {paginatedReviews.map((review, index) => (
                      <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <ReviewCard review={review} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <p className="text-muted text-lg mb-2">No reviews found</p>
                    <p className="text-sm text-muted">
                      Try adjusting your filters to see more reviews
                    </p>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && paginatedReviews.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    className="mt-8"
                  >
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
