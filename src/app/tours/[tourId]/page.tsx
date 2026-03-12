"use client";
import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { tourPackages } from "@/lib/mock-data";
import { 
  Calendar, MapPin, Users, Star, Clock, ChevronLeft, ChevronRight,
  Check, X, Hotel, Utensils, Car, User, Share2, Heart, Download,
  Info, AlertCircle, Phone, Mail, Globe, Award, TrendingUp, Sparkles
} from "lucide-react";

export default function TourDetailPage() {
  const router = useRouter();
  const params = useParams();
  const tourId = parseInt(params.tourId as string);
  const tour = tourPackages.find(t => t.id === tourId);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'itinerary' | 'inclusions' | 'accommodation' | 'reviews'>('overview');
  const [selectedDate, setSelectedDate] = useState(tour?.departureDates[0] || '');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Tour not found</p>
      </div>
    );
  }

  const calculatePrice = () => {
    const totalTravelers = adults + children;
    let discount = 0;
    
    if (totalTravelers === 1) {
      return tour.pricePerPerson + tour.groupDiscounts.solo;
    } else if (totalTravelers === 2) {
      discount = tour.groupDiscounts.couple;
    } else if (totalTravelers <= 4) {
      discount = tour.groupDiscounts.smallGroup;
    } else if (totalTravelers <= 8) {
      discount = tour.groupDiscounts.group;
    } else {
      discount = tour.groupDiscounts.largeGroup;
    }

    const basePrice = tour.pricePerPerson * adults + tour.childPrice * children;
    return basePrice * (1 - discount / 100);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % tour.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + tour.gallery.length) % tour.gallery.length);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-bg">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-border-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3">
            <div className="flex items-center gap-2 text-sm text-muted">
              <button onClick={() => router.push('/')} className="hover:text-text">Home</button>
              <span>/</span>
              <button onClick={() => router.push('/tours')} className="hover:text-text">Tours</button>
              <span>/</span>
              <span className="text-text">{tour.name}</span>
            </div>
          </div>
        </div>

        {/* Hero Gallery */}
        <div className="bg-white border-b border-border-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {tour.badge && (
                    <span className="bg-cta text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {tour.badge}
                    </span>
                  )}
                  <span className="bg-bg text-text text-xs font-medium px-3 py-1 rounded-full">
                    {tour.theme}
                  </span>
                  <span className="bg-bg text-text text-xs font-medium px-3 py-1 rounded-full">
                    {tour.difficulty}
                  </span>
                </div>
                <h1 className="font-heading text-3xl font-bold mb-2">{tour.name}</h1>
                <p className="text-lg text-muted mb-3">{tour.tagline}</p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{tour.rating}</span>
                    <span className="text-muted">({tour.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted">
                    <MapPin className="w-4 h-4" />
                    <span>{tour.destination}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted">
                    <Clock className="w-4 h-4" />
                    <span>{tour.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-bg rounded-lg transition-colors">
                  <Share2 className="w-5 h-5 text-muted" />
                </button>
                <button className="p-2 hover:bg-bg rounded-lg transition-colors">
                  <Heart className="w-5 h-5 text-muted" />
                </button>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="relative rounded-xl overflow-hidden">
              <img
                src={tour.gallery[currentImageIndex]}
                alt={tour.name}
                className="w-full h-[500px] object-cover"
              />
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {tour.gallery.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {tour.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === currentImageIndex ? 'border-cta' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-20 h-20 object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex items-center gap-2 mb-6 overflow-x-auto border-b border-border-light">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'itinerary', label: 'Itinerary' },
                  { id: 'inclusions', label: 'Inclusions' },
                  { id: 'accommodation', label: 'Hotels' },
                  { id: 'reviews', label: 'Reviews' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id as any)}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      selectedTab === tab.id
                        ? 'border-cta text-cta'
                        : 'border-transparent text-muted hover:text-text'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Overview Tab */}
              {selectedTab === 'overview' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-xl border border-border-light p-6">
                    <h2 className="text-xl font-heading font-semibold mb-4">About This Tour</h2>
                    <p className="text-muted leading-relaxed mb-6">{tour.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 bg-bg rounded-lg">
                        <Clock className="w-6 h-6 text-cta mx-auto mb-2" />
                        <p className="text-xs text-muted mb-1">Duration</p>
                        <p className="text-sm font-semibold">{tour.duration}</p>
                      </div>
                      <div className="text-center p-4 bg-bg rounded-lg">
                        <Users className="w-6 h-6 text-cta mx-auto mb-2" />
                        <p className="text-xs text-muted mb-1">Group Size</p>
                        <p className="text-sm font-semibold">Max {tour.maxGroupSize}</p>
                      </div>
                      <div className="text-center p-4 bg-bg rounded-lg">
                        <MapPin className="w-6 h-6 text-cta mx-auto mb-2" />
                        <p className="text-xs text-muted mb-1">Departure</p>
                        <p className="text-sm font-semibold">{tour.departureCity}</p>
                      </div>
                      <div className="text-center p-4 bg-bg rounded-lg">
                        <TrendingUp className="w-6 h-6 text-cta mx-auto mb-2" />
                        <p className="text-xs text-muted mb-1">Difficulty</p>
                        <p className="text-sm font-semibold">{tour.difficulty}</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold mb-3">Tour Highlights</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {tour.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-cta shrink-0 mt-0.5" />
                            <p className="text-sm text-muted">{highlight}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-border-light p-6">
                    <h2 className="text-xl font-heading font-semibold mb-4">Best Time to Visit</h2>
                    <p className="text-sm text-muted mb-4">{tour.bestTimeToVisit}</p>
                    <h3 className="text-sm font-semibold mb-3">Ideal For</h3>
                    <div className="flex flex-wrap gap-2">
                      {tour.idealFor.map((type, idx) => (
                        <span key={idx} className="bg-cta/10 text-cta text-xs font-medium px-3 py-1.5 rounded-full">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Itinerary Tab */}
              {selectedTab === 'itinerary' && (
                <div className="space-y-4">
                  {tour.itinerary.map((day) => (
                    <div key={day.day} className="bg-white rounded-xl border border-border-light p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="bg-cta text-white w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0">
                          {day.day}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-1">{day.title}</h3>
                          <p className="text-sm text-muted mb-3">{day.description}</p>
                          {day.distanceTraveled && (
                            <p className="text-xs text-muted flex items-center gap-1">
                              <Car className="w-3 h-3" />
                              {day.distanceTraveled}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {day.meals.breakfast && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">B</span>}
                          {day.meals.lunch && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">L</span>}
                          {day.meals.dinner && <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">D</span>}
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        {day.activities.map((activity, idx) => (
                          <div key={idx} className="flex gap-3 pl-16">
                            <div className="text-xs text-muted font-medium w-16 shrink-0">{activity.time}</div>
                            <div className="flex-1">
                              <p className="text-sm font-medium mb-1">{activity.activity}</p>
                              <p className="text-xs text-muted">{activity.description}</p>
                              <p className="text-xs text-muted mt-1">Duration: {activity.duration}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {day.accommodation && (
                        <div className="pl-16 pt-4 border-t border-border-light">
                          <div className="flex items-center gap-2 text-sm">
                            <Hotel className="w-4 h-4 text-cta" />
                            <span className="font-medium">{day.accommodation.hotelName}</span>
                            <span className="text-muted">• {day.accommodation.hotelCategory}</span>
                            <span className="text-muted">• {day.accommodation.roomType}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Inclusions Tab */}
              {selectedTab === 'inclusions' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl border border-border-light p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-600" />
                      What's Included
                    </h2>
                    <div className="space-y-2">
                      {tour.inclusions.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <p className="text-sm text-muted">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-border-light p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <X className="w-5 h-5 text-error" />
                      What's Not Included
                    </h2>
                    <div className="space-y-2">
                      {tour.exclusions.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <X className="w-4 h-4 text-error shrink-0 mt-0.5" />
                          <p className="text-sm text-muted">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Accommodation Tab */}
              {selectedTab === 'accommodation' && (
                <div className="space-y-4">
                  {tour.accommodation.hotels.map((hotel, idx) => (
                    <div key={idx} className="bg-white rounded-xl border border-border-light p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">{hotel}</h3>
                          <p className="text-sm text-muted">{tour.accommodation.category}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(4)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted mb-4">Room Type: {tour.accommodation.roomTypes[idx] || tour.accommodation.roomTypes[0]}</p>
                      <div className="flex flex-wrap gap-2">
                        {['WiFi', 'AC', 'TV', 'Room Service', 'Breakfast'].map((amenity) => (
                          <span key={amenity} className="text-xs bg-bg px-3 py-1.5 rounded-full">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Reviews Tab */}
              {selectedTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-xl border border-border-light p-6">
                    <div className="flex items-center gap-8 mb-6">
                      <div className="text-center">
                        <p className="text-5xl font-bold text-cta mb-2">{tour.rating}</p>
                        <div className="flex items-center gap-1 mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-sm text-muted">{tour.reviewCount} reviews</p>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map((stars) => (
                          <div key={stars} className="flex items-center gap-3">
                            <span className="text-sm w-8">{stars}★</span>
                            <div className="flex-1 h-2 bg-bg rounded-full overflow-hidden">
                              <div
                                className="h-full bg-yellow-400"
                                style={{ width: `${stars === 5 ? 80 : stars === 4 ? 15 : 5}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted w-12 text-right">
                              {stars === 5 ? '80%' : stars === 4 ? '15%' : '5%'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-border-light p-6">
                    <p className="text-center text-muted">Reviews will be displayed here</p>
                  </div>
                </div>
              )}
            </div>

            {/* Booking Widget */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-border-light p-6 sticky top-4">
                <div className="mb-6">
                  <p className="text-sm text-muted mb-1">From</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-cta">${tour.pricePerPerson}</p>
                    {tour.originalPrice > tour.pricePerPerson && (
                      <p className="text-lg text-muted line-through">${tour.originalPrice}</p>
                    )}
                  </div>
                  <p className="text-sm text-muted">per person</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Departure Date</label>
                    <select
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                    >
                      {tour.departureDates.map((date) => (
                        <option key={date} value={date}>
                          {new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Adults</label>
                      <select
                        value={adults}
                        onChange={(e) => setAdults(parseInt(e.target.value))}
                        className="w-full px-4 py-2.5 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                      >
                        {[...Array(10)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>{i + 1}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Children</label>
                      <select
                        value={children}
                        onChange={(e) => setChildren(parseInt(e.target.value))}
                        className="w-full px-4 py-2.5 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                      >
                        {[...Array(6)].map((_, i) => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-bg rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted">Total Price</span>
                    <span className="text-2xl font-bold text-cta">${calculatePrice().toFixed(0)}</span>
                  </div>
                  <p className="text-xs text-muted">
                    {adults + children > 2 && `Group discount applied (${
                      adults + children <= 4 ? tour.groupDiscounts.smallGroup :
                      adults + children <= 8 ? tour.groupDiscounts.group :
                      tour.groupDiscounts.largeGroup
                    }% off)`}
                  </p>
                </div>

                <button
                  onClick={() => {
                    const params = new URLSearchParams({
                      tourId: tour.id.toString(),
                      tourDate: selectedDate,
                      tourAdults: adults.toString(),
                      tourChildren: children.toString(),
                    });
                    router.push(`/checkout?${params.toString()}`);
                  }}
                  className="w-full bg-cta text-white text-base font-semibold py-3.5 rounded-lg hover:bg-cta-hover transition-colors mb-3"
                >
                  Book Now
                </button>
                <button className="w-full bg-bg text-text text-sm font-medium py-2.5 rounded-lg hover:bg-tag-bg transition-colors">
                  Request Custom Quote
                </button>

                <div className="mt-6 pt-6 border-t border-border-light space-y-3 text-xs text-muted">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cta" />
                    <span>Free cancellation up to 14 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cta" />
                    <span>Best price guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cta" />
                    <span>{tour.availableSeats} seats available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
