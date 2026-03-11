"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { experiences } from "@/lib/mock-data";
import { useBooking } from "@/lib/booking-context";
import {
  ArrowLeft,
  Clock,
  Users,
  Star,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  AlertCircle,
  Sparkles,
  MapPin
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ExperienceDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { fp } = useBooking();
  const experienceId = parseInt(params.experienceId as string);
  const experience = experiences.find((e) => e.id === experienceId);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [showTerms, setShowTerms] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!experience) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-heading font-semibold mb-2">Experience Not Found</h1>
          <Link href="/experiences" className="text-cta hover:underline">
            Back to Experiences
          </Link>
        </div>
      </div>
    );
  }

  const totalParticipants = adults + children;
  const isCapacityReached = totalParticipants >= experience.maxCapacity;
  const selectedSlot = experience.availableTimeSlots.find((s) => s.time === selectedTimeSlot);
  const spotsAvailable = selectedSlot ? selectedSlot.spotsLeft >= totalParticipants : true;

  // Calculate total price
  let totalPrice = 0;
  if (experience.per === "person") {
    totalPrice = experience.price * totalParticipants;
  } else if (experience.per === "couple") {
    totalPrice = experience.price;
    if (totalParticipants > 2) {
      totalPrice += (totalParticipants - 2) * 90; // Additional guests
    }
  }

  // Generate next 30 days for calendar
  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  const handleBookNow = () => {
    if (!selectedDate || !selectedTimeSlot || totalParticipants < experience.minParticipants) {
      alert("Please select date, time slot, and minimum participants");
      return;
    }

    if (!spotsAvailable) {
      alert("Not enough spots available for selected time slot");
      return;
    }

    // Navigate to checkout with experience details
    router.push(
      `/checkout?experienceId=${experience.id}&date=${selectedDate.toISOString()}&time=${selectedTimeSlot}&adults=${adults}&children=${children}`
    );
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % experience.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + experience.gallery.length) % experience.gallery.length);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <Link
          href="/experiences"
          className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to experiences
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative h-96 rounded-xl overflow-hidden bg-white shadow-sm"
            >
              <img
                src={experience.gallery[currentImageIndex]}
                alt={experience.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {experience.gallery.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      idx === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium">
                {experience.category}
              </div>
            </motion.div>

            {/* Experience Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-semibold mb-2">{experience.name}</h1>
                  <div className="flex items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {experience.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" /> Max {experience.maxCapacity} guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {experience.rating} ({experience.reviewCount})
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-text leading-relaxed mb-6">{experience.description}</p>

              {/* Highlights */}
              <div className="mb-6">
                <h3 className="font-heading text-lg font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cta" /> Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {experience.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What's Included */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-heading text-base font-semibold mb-3">What's Included</h3>
                  <ul className="space-y-2">
                    {experience.included.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold mb-3">Not Included</h3>
                  <ul className="space-y-2">
                    {experience.notIncluded.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted">
                        <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Age Restriction */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Age Restriction</p>
                    <p className="text-sm text-blue-700">{experience.ageRestriction}</p>
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div>
                <button
                  onClick={() => setShowTerms(!showTerms)}
                  className="flex items-center justify-between w-full text-left font-heading text-base font-semibold mb-3"
                >
                  Terms & Conditions
                  <ChevronRight className={`w-5 h-5 transition-transform ${showTerms ? "rotate-90" : ""}`} />
                </button>
                {showTerms && (
                  <ul className="space-y-2 pl-4">
                    {experience.terms.map((term, idx) => (
                      <li key={idx} className="text-sm text-muted list-disc">
                        {term}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-sm sticky top-24"
            >
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-semibold" suppressHydrationWarning>
                    {mounted ? fp(experience.price) : `$${experience.price}`}
                  </span>
                  <span className="text-sm text-muted">/ {experience.per}</span>
                </div>
                <p className="text-xs text-muted">
                  Minimum {experience.minParticipants} {experience.minParticipants === 1 ? "participant" : "participants"}
                </p>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Select Date</label>
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.slice(0, 14).map((date, idx) => {
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
                    return (
                      <button
                        key={idx}
                        onClick={() => !isPast && setSelectedDate(date)}
                        disabled={isPast}
                        className={`p-2 text-xs rounded-lg transition-colors ${
                          isSelected
                            ? "bg-cta text-white"
                            : isPast
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-gray-50 hover:bg-gray-100"
                        }`}
                      >
                        <div className="font-medium">{date.getDate()}</div>
                        <div className="text-[10px]">{date.toLocaleDateString("en-US", { weekday: "short" })}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Selection */}
              {selectedDate && (
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Select Time Slot</label>
                  <div className="space-y-2">
                    {experience.availableTimeSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot.time;
                      const isSoldOut = slot.spotsLeft === 0;
                      return (
                        <button
                          key={slot.time}
                          onClick={() => !isSoldOut && setSelectedTimeSlot(slot.time)}
                          disabled={isSoldOut}
                          className={`w-full p-3 rounded-lg text-sm font-medium transition-colors ${
                            isSelected
                              ? "bg-cta text-white"
                              : isSoldOut
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-gray-50 hover:bg-gray-100"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{slot.time}</span>
                            <span className={`text-xs ${isSelected ? "text-white" : "text-muted"}`}>
                              {isSoldOut ? "Sold Out" : `${slot.spotsLeft} spots left`}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Participant Count */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Participants</label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Adults</p>
                      <p className="text-xs text-muted">Age 13+</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setAdults(Math.max(0, adults - 1))}
                        className="w-8 h-8 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{adults}</span>
                      <button
                        onClick={() => !isCapacityReached && setAdults(adults + 1)}
                        disabled={isCapacityReached}
                        className="w-8 h-8 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Children</p>
                      <p className="text-xs text-muted">Age 3-12</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-8 h-8 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{children}</span>
                      <button
                        onClick={() => !isCapacityReached && setChildren(children + 1)}
                        disabled={isCapacityReached}
                        className="w-8 h-8 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                {isCapacityReached && (
                  <p className="text-xs text-red-600 mt-2">Maximum capacity reached</p>
                )}
              </div>

              {/* Special Requirements */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Special Requirements (Optional)</label>
                <textarea
                  value={specialRequirements}
                  onChange={(e) => setSpecialRequirements(e.target.value)}
                  placeholder="Dietary restrictions, accessibility needs, etc."
                  className="w-full px-3 py-2 border border-border-light rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cta/20"
                  rows={3}
                />
              </div>

              {/* Total Price */}
              {totalParticipants > 0 && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted">
                      {experience.per === "person"
                        ? `${fp(experience.price)} × ${totalParticipants} ${totalParticipants === 1 ? "person" : "people"}`
                        : experience.per === "couple"
                        ? totalParticipants > 2
                          ? `${fp(experience.price)} + ${fp(90)} × ${totalParticipants - 2} extra`
                          : fp(experience.price)
                        : ""}
                    </span>
                    <span className="font-semibold" suppressHydrationWarning>
                      {mounted ? fp(totalPrice) : `$${totalPrice}`}
                    </span>
                  </div>
                </div>
              )}

              {/* Book Button */}
              <button
                onClick={handleBookNow}
                disabled={!selectedDate || !selectedTimeSlot || totalParticipants < experience.minParticipants || !spotsAvailable}
                className="w-full bg-cta text-white py-3 rounded-full font-semibold hover:bg-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Book Now
              </button>

              {totalParticipants < experience.minParticipants && totalParticipants > 0 && (
                <p className="text-xs text-red-600 mt-2 text-center">
                  Minimum {experience.minParticipants} participants required
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
      <div className="h-16 bg-text" />
    </div>
  );
}
