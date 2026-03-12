"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useItinerary } from "@/lib/itinerary-context";
import { useBooking } from "@/lib/booking-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ItineraryBuilder from "@/components/itinerary/ItineraryBuilder";
import { Calendar, Sparkles, Plus, ArrowRight, CheckCircle } from "lucide-react";

export default function ItineraryPage() {
  const router = useRouter();
  const { itinerary, createItinerary } = useItinerary();
  const { state } = useBooking();
  const [showBuilder, setShowBuilder] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [isClient, setIsClient] = useState(false);

  // Fix hydration mismatch by only rendering itinerary on client
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Initialize with booking context dates if available
  useEffect(() => {
    if (state.search.checkIn && state.search.checkOut) {
      setCheckIn(state.search.checkIn);
      setCheckOut(state.search.checkOut);
    } else {
      // Default to 3 nights starting tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const checkout = new Date(tomorrow);
      checkout.setDate(checkout.getDate() + 3);
      
      setCheckIn(tomorrow.toISOString().split('T')[0]);
      setCheckOut(checkout.toISOString().split('T')[0]);
    }
  }, [state.search]);

  const handleStartPlanning = () => {
    if (checkIn && checkOut) {
      if (!itinerary || itinerary.checkIn !== checkIn || itinerary.checkOut !== checkOut) {
        createItinerary(checkIn, checkOut);
      }
      setShowBuilder(true);
    }
  };

  const handleContinueToBooking = () => {
    // Navigate to checkout with itinerary
    router.push('/checkout?itinerary=true');
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-bg">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-cta/10 via-purple-500/10 to-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-cta mb-4 shadow-sm">
                <Sparkles className="w-4 h-4" />
                AI-Powered Trip Planning
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Plan Your Perfect Stay
              </h1>
              <p className="text-lg text-muted mb-8">
                Create a personalized itinerary with our AI-powered planner. Schedule activities, spa treatments, dining experiences, and more before you arrive.
              </p>

              {/* Date Selection */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-medium text-muted mb-2 block text-left">Check-in Date</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-4 py-3 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted mb-2 block text-left">Check-out Date</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-4 py-3 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                    />
                  </div>
                </div>
                <button
                  onClick={handleStartPlanning}
                  disabled={!checkIn || !checkOut}
                  className="w-full bg-gradient-to-r from-cta to-purple-600 text-white text-base font-semibold py-4 rounded-full hover:from-cta-hover hover:to-purple-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Start Planning Your Itinerary
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Existing Itinerary */}
              {isClient && itinerary && itinerary.items.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-cta" />
                      <h3 className="text-lg font-semibold">Your Current Itinerary</h3>
                    </div>
                    <span className="text-sm text-muted">
                      {itinerary.items.length} {itinerary.items.length === 1 ? 'activity' : 'activities'}
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-4">
                    {new Date(itinerary.checkIn).toLocaleDateString()} - {new Date(itinerary.checkOut).toLocaleDateString()}
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowBuilder(true)}
                      className="flex-1 bg-cta text-white text-sm font-semibold py-3 rounded-full hover:bg-cta-hover transition-colors"
                    >
                      Edit Itinerary
                    </button>
                    <button
                      onClick={handleContinueToBooking}
                      className="flex-1 bg-bg text-text text-sm font-semibold py-3 rounded-full hover:bg-tag-bg transition-colors"
                    >
                      Continue to Booking
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
          <h2 className="font-heading text-2xl font-semibold text-center mb-12">
            Why Plan Your Itinerary?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-cta" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI-Powered Suggestions</h3>
              <p className="text-sm text-muted">
                Get personalized recommendations based on your travel style - romantic, family, wellness, or business.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-cta" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Scheduling</h3>
              <p className="text-sm text-muted">
                Avoid conflicts with real-time availability and automatic conflict detection for overlapping activities.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-cta" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Seamless Booking</h3>
              <p className="text-sm text-muted">
                Book everything at once - rooms, activities, spa treatments, and dining - all in one transaction.
              </p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gradient-to-br from-bg to-cta/5 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <h2 className="font-heading text-2xl font-semibold text-center mb-12">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Select Dates", desc: "Choose your check-in and check-out dates" },
                { step: "2", title: "Build Itinerary", desc: "Add activities manually or use AI suggestions" },
                { step: "3", title: "Review Schedule", desc: "See your day-by-day timeline with all activities" },
                { step: "4", title: "Book Together", desc: "Complete your booking with everything included" },
              ].map((item) => (
                <div key={item.step} className="bg-white rounded-xl p-6 text-center">
                  <div className="w-10 h-10 bg-cta text-white rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                  <p className="text-xs text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16 text-center">
          <h2 className="font-heading text-3xl font-semibold mb-4">
            Ready to Plan Your Perfect Stay?
          </h2>
          <p className="text-muted mb-8">
            Start building your personalized itinerary now and make the most of your visit.
          </p>
          <button
            onClick={handleStartPlanning}
            disabled={!checkIn || !checkOut}
            className="bg-gradient-to-r from-cta to-purple-600 text-white text-lg font-semibold px-8 py-4 rounded-full hover:from-cta-hover hover:to-purple-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create My Itinerary
          </button>
        </div>
      </div>
      <Footer />

      {/* Itinerary Builder Modal */}
      {showBuilder && checkIn && checkOut && (
        <ItineraryBuilder
          checkIn={checkIn}
          checkOut={checkOut}
          onClose={() => setShowBuilder(false)}
          onComplete={handleContinueToBooking}
        />
      )}
    </>
  );
}
