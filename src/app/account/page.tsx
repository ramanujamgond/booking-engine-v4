"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AccountSidebar from "@/components/account/AccountSidebar";
import BookingHistoryCard from "@/components/account/BookingHistoryCard";
import ProfileEditor from "@/components/account/ProfileEditor";
import PreferencesPanel from "@/components/account/PreferencesPanel";
import ContactPreferencesPanel from "@/components/account/ContactPreferencesPanel";
import AddressesPanel from "@/components/account/AddressesPanel";
import EmergencyContactPanel from "@/components/account/EmergencyContactPanel";
import SecurityPanel from "@/components/account/SecurityPanel";
import { mockBookings, mockGuestPreferences, mockGuestProfile, mockContactPreferences, mockAddresses, mockEmergencyContact, mockConfidenceScores, mockActiveSessions, mockConnectedAccounts, mockSecurityAlerts } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";

export default function AccountPage() {
  const router = useRouter();
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<"bookings" | "profile" | "preferences" | "contact" | "addresses" | "emergency" | "security">("bookings");
  const [bookingFilter, setBookingFilter] = useState<"all" | "upcoming" | "completed" | "cancelled">("all");
  const [showVoucherToast, setShowVoucherToast] = useState(false);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login-otp");
    }
  }, [authLoading, isAuthenticated, router]);

  // Show loading while checking auth
  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cta border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-muted">Loading...</p>
        </div>
      </div>
    );
  }

  // Mock guest data - use authenticated user's name
  const guestInfo = {
    ...mockGuestProfile,
    name: user?.name || mockGuestProfile.name,
    email: user?.email || mockGuestProfile.email,
  };

  // Separate bookings by status
  const upcomingBookings = mockBookings.filter(
    (booking) => booking.status === "confirmed" && new Date(booking.checkIn) > new Date()
  );
  const completedBookings = mockBookings.filter(
    (booking) => booking.status === "completed"
  );
  const cancelledBookings = mockBookings.filter(
    (booking) => booking.status === "cancelled"
  );

  // Filter bookings based on selected filter
  const getFilteredBookings = () => {
    switch (bookingFilter) {
      case "upcoming":
        return upcomingBookings;
      case "completed":
        return completedBookings;
      case "cancelled":
        return cancelledBookings;
      case "all":
      default:
        return mockBookings;
    }
  };

  const filteredBookings = getFilteredBookings();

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
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-text mb-1">
                  Welcome back, {guestInfo.name.split(" ")[0]}
                </h1>
                <p className="text-sm text-muted">
                  Manage your bookings, profile, and preferences
                </p>
              </div>
              <a
                href="/"
                className="hidden sm:flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
              >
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
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                New Booking
              </a>
            </div>
            {/* Mobile Browse Button */}
            <a
              href="/"
              className="sm:hidden mt-4 flex items-center justify-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
            >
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              New Booking
            </a>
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
              <button
                onClick={() => setActiveTab("contact")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "contact"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Contact
              </button>
              <button
                onClick={() => setActiveTab("addresses")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "addresses"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Addresses
              </button>
              <button
                onClick={() => setActiveTab("emergency")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "emergency"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Emergency
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`flex-1 min-w-[100px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "security"
                    ? "bg-cta text-white"
                    : "text-text hover:bg-bg"
                }`}
              >
                Security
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
                  {/* Quick Actions */}
                  {mockBookings.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <a
                        href="/"
                        className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-cta/10 flex items-center justify-center group-hover:bg-cta/20 transition-colors">
                            <svg
                              className="w-5 h-5 text-cta"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                              />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-text">Room Booking</p>
                            <p className="text-xs text-muted">Book your next stay</p>
                          </div>
                        </div>
                      </a>

                      <a
                        href="/packages"
                        className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-cta/10 flex items-center justify-center group-hover:bg-cta/20 transition-colors">
                            <svg
                              className="w-5 h-5 text-cta"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                              />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-text">Package Booking</p>
                            <p className="text-xs text-muted">Special offers</p>
                          </div>
                        </div>
                      </a>

                      <a
                        href="/experiences"
                        className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-cta/10 flex items-center justify-center group-hover:bg-cta/20 transition-colors">
                            <svg
                              className="w-5 h-5 text-cta"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-text">Experience Booking</p>
                            <p className="text-xs text-muted">Activities & tours</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  )}

                  {/* Filter Tabs */}
                  <div className="bg-white rounded-xl shadow-sm p-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setBookingFilter("all")}
                        className={`flex-1 min-w-[100px] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          bookingFilter === "all"
                            ? "bg-cta text-white"
                            : "text-text hover:bg-bg"
                        }`}
                      >
                        All
                        <span className="ml-1.5 text-xs opacity-80">({mockBookings.length})</span>
                      </button>
                      <button
                        onClick={() => setBookingFilter("upcoming")}
                        className={`flex-1 min-w-[100px] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          bookingFilter === "upcoming"
                            ? "bg-cta text-white"
                            : "text-text hover:bg-bg"
                        }`}
                      >
                        Upcoming
                        <span className="ml-1.5 text-xs opacity-80">({upcomingBookings.length})</span>
                      </button>
                      <button
                        onClick={() => setBookingFilter("completed")}
                        className={`flex-1 min-w-[100px] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          bookingFilter === "completed"
                            ? "bg-cta text-white"
                            : "text-text hover:bg-bg"
                        }`}
                      >
                        Completed
                        <span className="ml-1.5 text-xs opacity-80">({completedBookings.length})</span>
                      </button>
                      <button
                        onClick={() => setBookingFilter("cancelled")}
                        className={`flex-1 min-w-[100px] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          bookingFilter === "cancelled"
                            ? "bg-cta text-white"
                            : "text-text hover:bg-bg"
                        }`}
                      >
                        Cancelled
                        <span className="ml-1.5 text-xs opacity-80">({cancelledBookings.length})</span>
                      </button>
                    </div>
                  </div>

                  {/* Bookings List */}
                  {filteredBookings.length > 0 ? (
                    <div className="space-y-4">
                      {filteredBookings.map((booking, index) => (
                        <BookingHistoryCard
                          key={`${bookingFilter}-${booking.id}-${index}`}
                          booking={booking}
                          index={index}
                        />
                      ))}
                    </div>
                  ) : (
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
                          {bookingFilter === "all" ? "Welcome to Grand Hotel Paradise!" : `No ${bookingFilter} bookings`}
                        </h3>
                        <p className="text-sm text-muted mb-6">
                          {bookingFilter === "upcoming" && "You don't have any upcoming reservations."}
                          {bookingFilter === "completed" && "You haven't completed any stays yet."}
                          {bookingFilter === "cancelled" && "You don't have any cancelled bookings."}
                          {bookingFilter === "all" && "You're all set! Start planning your dream getaway by browsing our luxurious rooms and exclusive packages."}
                        </p>
                        {(bookingFilter === "all" || bookingFilter === "upcoming") && (
                          <a
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
                          >
                            Browse Rooms & Book Now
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
                        )}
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
                <PreferencesPanel initialPreferences={mockGuestPreferences} confidenceScores={mockConfidenceScores} />
              )}

              {/* Contact Preferences Tab */}
              {activeTab === "contact" && (
                <ContactPreferencesPanel initialPreferences={mockContactPreferences} />
              )}

              {/* Addresses Tab */}
              {activeTab === "addresses" && (
                <AddressesPanel initialAddresses={mockAddresses} />
              )}

              {/* Emergency Contact Tab */}
              {activeTab === "emergency" && (
                <EmergencyContactPanel initialContact={mockEmergencyContact} />
              )}

              {/* Security & Privacy Tab */}
              {activeTab === "security" && (
                <SecurityPanel 
                  initialSessions={mockActiveSessions}
                  initialConnectedAccounts={mockConnectedAccounts}
                  initialAlerts={mockSecurityAlerts}
                />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
