"use client";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { packages, packageReviews } from "@/lib/mock-data";
import { Check, Users, Moon, ArrowRight, Tag, ArrowLeft, X, Star, ChevronLeft, ChevronRight, Share2, ChevronDown, Filter } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useBooking } from "@/lib/booking-context";

type Category = "All" | "Romantic" | "Adventure" | "Wellness" | "Family";
type SortOption = "popularity" | "price-low" | "price-high" | "rating" | "duration";

export default function PackagesPage() {
  const router = useRouter();
  const { fp } = useBooking(); // Get formatPrice function for currency conversion
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showTerms, setShowTerms] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Wait for client-side mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter and sort packages
  const filteredAndSortedPackages = useMemo(() => {
    let filtered = packages;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(pkg => pkg.category === selectedCategory);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "duration":
          return b.nights - a.nights;
        case "popularity":
        default:
          return b.bookingCount - a.bookingCount;
      }
    });

    return sorted;
  }, [selectedCategory, sortBy]);

  const selectedPkg = selectedPackage ? packages.find(p => p.id === selectedPackage) : null;
  const pkgReviews = selectedPackage ? packageReviews.filter(r => r.packageId === selectedPackage) : [];

  const categories: Category[] = ["All", "Romantic", "Adventure", "Wellness", "Family"];

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 mt-4">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text mb-4 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to home
        </Link>

        {/* Header */}
        <div className="mb-6">
          <h1 className="font-heading text-2xl sm:text-3xl font-semibold">Stay Packages</h1>
          <p className="text-sm text-muted mt-1">Curated packages with rooms, meals, and experiences bundled at the best price.</p>
        </div>

        {/* Filters & Sort */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          {/* Category Filters */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-muted" />
              <span className="text-sm font-semibold text-text">Category</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-cta text-white"
                      : "bg-bg text-text hover:bg-cta/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort & Results Count */}
          <div className="flex items-center justify-between pt-4 border-t border-border-light">
            <p className="text-sm text-muted">
              {filteredAndSortedPackages.length} {filteredAndSortedPackages.length === 1 ? "package" : "packages"} found
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-sm font-medium text-text bg-bg border border-border-light rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-cta/20 cursor-pointer"
              >
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="duration">Duration</option>
              </select>
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAndSortedPackages.map((pkg, i) => {
            const savings = pkg.originalPrice - pkg.price;
            const savingsPercent = Math.round((savings / pkg.originalPrice) * 100);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer"
                onClick={() => {
                  setSelectedPackage(pkg.id);
                  setCurrentImageIndex(0);
                  setShowTerms(false);
                }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {pkg.badge && (
                    <div className="absolute top-3 left-3 bg-warning text-text text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" /> {pkg.badge}
                    </div>
                  )}
                  <div className="absolute bottom-3 left-4 text-white">
                    <h3 className="font-heading text-lg font-semibold">{pkg.name}</h3>
                    <p className="text-xs text-white/70">{pkg.tagline}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-muted mb-3">{pkg.description}</p>

                  <div className="flex flex-wrap gap-2 text-[10px] text-muted mb-3">
                    <span className="flex items-center gap-1"><Moon className="w-3 h-3" /> {pkg.nights} Nights</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Up to {pkg.maxGuests}</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-warning text-warning" /> {pkg.rating} ({pkg.reviewCount})
                    </span>
                  </div>

                  {/* Includes */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {pkg.includes.slice(0, 4).map((item) => (
                      <span key={item} className="inline-flex items-center gap-0.5 text-[10px] bg-bg px-2 py-0.5 rounded-full text-cta font-medium">
                        <Check className="w-2.5 h-2.5" /> {item}
                      </span>
                    ))}
                    {pkg.includes.length > 4 && (
                      <span className="inline-flex items-center text-[10px] bg-bg px-2 py-0.5 rounded-full text-muted font-medium">
                        +{pkg.includes.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Price + CTA */}
                  <div className="mt-auto flex items-end justify-between pt-3 border-t border-border-light">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-semibold" suppressHydrationWarning>
                          {mounted ? fp(pkg.price) : `$${pkg.price}`}
                        </span>
                        <span className="text-xs text-muted line-through" suppressHydrationWarning>
                          {mounted ? fp(pkg.originalPrice) : `$${pkg.originalPrice}`}
                        </span>
                        <span className="text-[10px] text-cta font-semibold bg-cta/10 px-1.5 py-0.5 rounded-full">{savingsPercent}% off</span>
                      </div>
                      <p className="text-[10px] text-muted" suppressHydrationWarning>
                        {mounted ? fp(pkg.perNight) : `$${pkg.perNight}`}/night · {pkg.nights} nights total
                      </p>
                    </div>
                    <button className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors">
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAndSortedPackages.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <Tag className="w-8 h-8 text-muted" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-text mb-2">
                No packages found
              </h3>
              <p className="text-sm text-muted mb-6">
                Try selecting a different category or adjusting your filters.
              </p>
              <button
                onClick={() => setSelectedCategory("All")}
                className="text-sm font-semibold text-cta hover:text-cta-hover transition-colors"
              >
                Clear filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Package Details Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedPackage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-5 h-5 text-text" />
              </button>

              {/* Image Gallery */}
              <div className="relative h-80 bg-bg">
                <img
                  src={selectedPkg.gallery[currentImageIndex]}
                  alt={selectedPkg.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Gallery Navigation */}
                {selectedPkg.gallery.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? selectedPkg.gallery.length - 1 : prev - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5 text-text" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === selectedPkg.gallery.length - 1 ? 0 : prev + 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5 text-text" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedPkg.gallery.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentImageIndex ? "bg-white" : "bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Badge */}
                {selectedPkg.badge && (
                  <div className="absolute top-4 left-4 bg-warning text-text text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> {selectedPkg.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-text mb-1">
                      {selectedPkg.name}
                    </h2>
                    <p className="text-sm text-muted">{selectedPkg.tagline}</p>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-medium text-muted hover:text-text transition-colors">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>

                {/* Rating & Stats */}
                <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-border-light">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-5 h-5 fill-warning text-warning" />
                    <span className="font-semibold text-text">{selectedPkg.rating}</span>
                    <span className="text-sm text-muted">({selectedPkg.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted">
                    <Moon className="w-4 h-4" />
                    {selectedPkg.nights} Nights
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted">
                    <Users className="w-4 h-4" />
                    Up to {selectedPkg.maxGuests} guests
                  </div>
                  <div className="text-sm text-muted">
                    {selectedPkg.bookingCount}+ bookings
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold text-text mb-3">About This Package</h3>
                  <p className="text-sm text-text leading-relaxed">{selectedPkg.description}</p>
                </div>

                {/* Inclusions */}
                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold text-text mb-3">What's Included</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedPkg.includes.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-text">
                        <div className="w-5 h-5 rounded-full bg-cta/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-cta" />
                        </div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exclusions */}
                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold text-text mb-3">Not Included</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedPkg.excludes.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-muted">
                        <div className="w-5 h-5 rounded-full bg-bg flex items-center justify-center flex-shrink-0">
                          <X className="w-3 h-3 text-muted" />
                        </div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Terms & Conditions */}
                <div className="mb-6">
                  <button
                    onClick={() => setShowTerms(!showTerms)}
                    className="flex items-center justify-between w-full text-left p-4 bg-bg rounded-lg hover:bg-border-light/30 transition-colors"
                  >
                    <span className="font-heading text-lg font-semibold text-text">Terms & Conditions</span>
                    <ChevronDown className={`w-5 h-5 text-muted transition-transform ${showTerms ? "rotate-180" : ""}`} />
                  </button>
                  {showTerms && (
                    <div className="mt-3 p-4 bg-bg rounded-lg">
                      <p className="text-sm text-text leading-relaxed">{selectedPkg.terms}</p>
                    </div>
                  )}
                </div>

                {/* Reviews */}
                {pkgReviews.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-heading text-lg font-semibold text-text mb-4">Guest Reviews</h3>
                    <div className="space-y-4">
                      {pkgReviews.map((review) => (
                        <div key={review.id} className="p-4 bg-bg rounded-lg">
                          <div className="flex items-start gap-3 mb-2">
                            <div className="w-10 h-10 rounded-full bg-cta/10 flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-semibold text-cta">{review.avatar}</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-text text-sm">{review.guestName}</span>
                                <span className="text-xs text-muted">• {review.guestCountry}</span>
                              </div>
                              <div className="flex items-center gap-2 mb-2">
                                <div className="flex gap-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-3.5 h-3.5 ${
                                        i < review.rating ? "fill-warning text-warning" : "text-border-light"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-muted">{review.date}</span>
                              </div>
                              <p className="text-sm text-text leading-relaxed">{review.reviewText}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Similar Packages */}
                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold text-text mb-4">Similar Packages</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {packages
                      .filter(p => p.id !== selectedPkg.id && p.category === selectedPkg.category)
                      .slice(0, 2)
                      .map((pkg) => (
                        <div
                          key={pkg.id}
                          onClick={() => {
                            setSelectedPackage(pkg.id);
                            setCurrentImageIndex(0);
                            setShowTerms(false);
                          }}
                          className="bg-bg rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-all"
                        >
                          <img src={pkg.image} alt={pkg.name} className="w-full h-32 object-cover" />
                          <div className="p-3">
                            <h4 className="font-semibold text-sm text-text mb-1">{pkg.name}</h4>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-cta" suppressHydrationWarning>
                                {mounted ? fp(pkg.price) : `$${pkg.price}`}
                              </span>
                              <span className="text-xs text-muted">{pkg.nights} nights</span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="sticky bottom-0 bg-white pt-6 border-t border-border-light">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-2xl font-semibold text-text" suppressHydrationWarning>
                          {mounted ? fp(selectedPkg.price) : `$${selectedPkg.price}`}
                        </span>
                        <span className="text-sm text-muted line-through" suppressHydrationWarning>
                          {mounted ? fp(selectedPkg.originalPrice) : `$${selectedPkg.originalPrice}`}
                        </span>
                      </div>
                      <p className="text-xs text-muted" suppressHydrationWarning>
                        {mounted ? fp(selectedPkg.perNight) : `$${selectedPkg.perNight}`}/night · {selectedPkg.nights} nights total
                      </p>
                    </div>
                    <button 
                      onClick={() => router.push(`/checkout?packageId=${selectedPkg.id}`)}
                      className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <div className="h-16 bg-text" />
    </div>
  );
}
