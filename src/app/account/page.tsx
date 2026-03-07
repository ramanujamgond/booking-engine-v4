"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import AccountSidebar from "@/components/account/AccountSidebar";
import BookingHistoryCard from "@/components/account/BookingHistoryCard";
import ProfileEditor from "@/components/account/ProfileEditor";
import PreferencesPanel from "@/components/account/PreferencesPanel";
import { mockBookings, mockGuestPreferences } from "@/lib/mock-data";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<"bookings" | "profile" | "preferences">("bookings");

  // Mock guest data
  const guestInfo = {
    name: "John Anderson",
    email: "john.anderson@email.com",
    phone: "+1 555-0123",
  };

  // Separate bookings by status
  const upcomingBookings = mockBookings.filter(
    (booking) => booking.status === "confirmed" && new Date(booking.checkIn) > new Date()
  );
  const pastBookings = mockBookings.filter(
    (booking) => booking.status === "completed" || new Date(booking.checkIn) <= new Date()
  );

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-white border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-text mb-1">
              Welcome back, {guestInfo.name.split(" ")[0]}
            </h1>
            <p className="text-sm text-muted">
              Manage your bookings, profile, and preferences
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block lg:col-span-1">
            <AccountSidebar activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          {/* Mobile Tabs */}
          <div className="lg:hidden">
            <div className="bg-white rounded-xl shadow-sm p-2 flex gap-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab("bookings")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "bookings"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Bookings
              </button>
              <button
                onClick={() => setActiveTab("profile")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "profile"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("preferences")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "preferences"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Preferences
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Bookings Tab */}
              {activeTab === "bookings" && (
                <div className="space-y-6">
                  {/* Upcoming Bookings */}
                  {upcomingBookings.length > 0 && (
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-text mb-4">
                        Upcoming Bookings
                      </h2>
                      <div className="space-y-4">
                        {upcomingBookings.map((booking, index) => (
                          <BookingHistoryCard
                            key={`upcoming-${booking.id}-${index}`}
                            booking={booking}
                            index={index}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Past Bookings */}
                  {pastBookings.length > 0 && (
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-text mb-4">
                        Past Bookings
                      </h2>
                      <div className="space-y-4">
                        {pastBookings.map((booking, index) => (
                          <BookingHistoryCard
                            key={`past-${booking.id}-${index}`}
                            booking={booking}
                            index={index + upcomingBookings.length}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No Bookings State */}
                  {upcomingBookings.length === 0 && pastBookings.length === 0 && (
                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                      <div className="max-w-md mx-auto">
                        <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg
                            className="w-8 h-8 text-muted"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <h3 className="font-heading text-lg font-semibold text-text mb-2">
                          No bookings yet
                        </h3>
                        <p className="text-sm text-muted mb-6">
                          Start planning your next getaway at Grand Hotel Paradise
                        </p>
                        <a
                          href="/"
                          className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
                        >
                          Browse Rooms
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === "profile" && (
                <ProfileEditor initialData={guestInfo} />
              )}

              {/* Preferences Tab */}
              {activeTab === "preferences" && (
                <PreferencesPanel initialPreferences={mockGuestPreferences} />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
