"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { tourPackages } from "@/lib/mock-data";
import { 
  Calendar, MapPin, Users, Star, Clock, TrendingUp, 
  Filter, Grid, List, ChevronDown, Sparkles, Award,
  Plane, Hotel, Utensils, User
} from "lucide-react";

export default function ToursPage() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [showFilters, setShowFilters] = useState(false);

  // Filter tours
  const filteredTours = tourPackages.filter(tour => {
    if (selectedTheme !== 'all' && tour.theme !== selectedTheme) return false;
    if (selectedDuration !== 'all') {
      if (selectedDuration === '1-3' && tour.days > 3) return false;
      if (selectedDuration === '4-7' && (tour.days < 4 || tour.days > 7)) return false;
      if (selectedDuration === '8+' && tour.days < 8) return false;
    }
    if (selectedDifficulty !== 'all' && tour.difficulty !== selectedDifficulty) return false;
    return true;
  });

  // Sort tours
  const sortedTours = [...filteredTours].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.pricePerPerson - b.pricePerPerson;
      case 'price-high': return b.pricePerPerson - a.pricePerPerson;
      case 'duration': return a.days - b.days;
      case 'rating': return b.rating - a.rating;
      default: return b.bookingCount - a.bookingCount; // popular
    }
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-bg">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-cta/10 via-purple-500/10 to-bg border-b border-border-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-cta mb-4 shadow-sm">
                <Sparkles className="w-4 h-4" />
                Multi-Day Travel Experiences
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Discover Amazing Tour Packages
              </h1>
              <p className="text-lg text-muted">
                Pre-designed multi-day adventures with accommodation, transport, meals, and guided tours all included
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-4 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-muted mb-1 block">Destination</label>
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    className="w-full px-4 py-2.5 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted mb-1 block">Duration</label>
                  <select className="w-full px-4 py-2.5 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30">
                    <option>Any duration</option>
                    <option>1-3 days</option>
                    <option>4-7 days</option>
                    <option>8+ days</option>
                  </select>
                </div>
                <button className="bg-cta text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-cta-hover transition-colors mt-auto">
                  Search Tours
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Results */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
          {/* Filter Bar */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-border-light rounded-lg text-sm font-medium hover:bg-bg transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filters
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              {/* Quick Filters */}
              <div className="flex items-center gap-2">
                {['all', 'Beach', 'Cultural', 'Adventure', 'Romantic', 'Family', 'Wellness'].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setSelectedTheme(theme)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTheme === theme
                        ? 'bg-cta text-white'
                        : 'bg-white border border-border-light hover:bg-bg'
                    }`}
                  >
                    {theme === 'all' ? 'All Themes' : theme}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white border border-border-light rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cta/30"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="duration">Duration</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="flex items-center gap-1 bg-white border border-border-light rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-cta text-white' : 'text-muted hover:text-text'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-cta text-white' : 'text-muted hover:text-text'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="bg-white rounded-xl border border-border-light p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="text-sm font-semibold mb-3 block">Duration</label>
                  <div className="space-y-2">
                    {['all', '1-3', '4-7', '8+'].map((duration) => (
                      <label key={duration} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="duration"
                          checked={selectedDuration === duration}
                          onChange={() => setSelectedDuration(duration)}
                          className="accent-cta"
                        />
                        <span className="text-sm">
                          {duration === 'all' ? 'Any duration' : duration === '8+' ? '8+ days' : `${duration} days`}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-3 block">Difficulty</label>
                  <div className="space-y-2">
                    {['all', 'Easy', 'Moderate', 'Challenging'].map((difficulty) => (
                      <label key={difficulty} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="difficulty"
                          checked={selectedDifficulty === difficulty}
                          onChange={() => setSelectedDifficulty(difficulty)}
                          className="accent-cta"
                        />
                        <span className="text-sm">{difficulty === 'all' ? 'All levels' : difficulty}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-3 block">Price Range</label>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    className="w-full accent-cta"
                  />
                  <div className="flex justify-between text-xs text-muted mt-1">
                    <span>$0</span>
                    <span>$5000+</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-3 block">Group Size</label>
                  <div className="space-y-2">
                    {['Solo', 'Couple', 'Family', 'Group'].map((size) => (
                      <label key={size} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="accent-cta" />
                        <span className="text-sm">{size}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Count */}
          <p className="text-sm text-muted mb-4">
            Showing {sortedTours.length} tour{sortedTours.length !== 1 ? 's' : ''}
          </p>

          {/* Tour Cards */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {sortedTours.map((tour) => (
              <div
                key={tour.id}
                onClick={() => router.push(`/tours/${tour.id}`)}
                className={`bg-white rounded-xl border border-border-light overflow-hidden hover:shadow-lg transition-all cursor-pointer ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative ${viewMode === 'list' ? 'w-80 shrink-0' : 'h-56'}`}>
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-full object-cover"
                  />
                  {tour.badge && (
                    <div className="absolute top-3 left-3 bg-cta text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {tour.badge}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-medium px-2 py-1 rounded-full">
                    +{tour.gallery.length} photos
                  </div>
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-cta">
                    {tour.duration}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold mb-1 line-clamp-1">{tour.name}</h3>
                      <p className="text-sm text-muted line-clamp-1">{tour.tagline}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{tour.rating}</span>
                    </div>
                    <span className="text-xs text-muted">({tour.reviewCount} reviews)</span>
                    <span className="text-xs text-muted">• {tour.bookingCount} bookings</span>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-4">
                    {tour.highlights.slice(0, 3).map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-cta mt-1.5 shrink-0" />
                        <p className="text-xs text-muted line-clamp-1">{highlight}</p>
                      </div>
                    ))}
                  </div>

                  {/* Icons */}
                  <div className="flex items-center gap-4 mb-4 text-xs text-muted">
                    <div className="flex items-center gap-1">
                      <Hotel className="w-3.5 h-3.5" />
                      <span>{tour.nights}N</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5" />
                      <span>{tour.meals.totalBreakfast + tour.meals.totalLunch + tour.meals.totalDinner} meals</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>Max {tour.maxGroupSize}</span>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border-light">
                    <div>
                      <p className="text-xs text-muted">From</p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-cta">${tour.pricePerPerson}</p>
                        {tour.originalPrice > tour.pricePerPerson && (
                          <p className="text-sm text-muted line-through">${tour.originalPrice}</p>
                        )}
                      </div>
                      <p className="text-xs text-muted">per person</p>
                    </div>
                    <button className="bg-cta text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-cta-hover transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {sortedTours.length === 0 && (
            <div className="text-center py-16">
              <MapPin className="w-16 h-16 text-muted mx-auto mb-4 opacity-30" />
              <h3 className="text-lg font-semibold mb-2">No tours found</h3>
              <p className="text-sm text-muted mb-4">Try adjusting your filters</p>
              <button
                onClick={() => {
                  setSelectedTheme('all');
                  setSelectedDuration('all');
                  setSelectedDifficulty('all');
                }}
                className="text-sm text-cta font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
