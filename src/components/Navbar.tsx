"use client";
import { useState } from "react";
import { Menu, X, Globe, Star, ChevronDown, User, DollarSign, LogOut } from "lucide-react";
import Link from "next/link";
import { useBooking, Currency, currencyConfig } from "@/lib/booking-context";
import { useAuth } from "@/lib/auth-context";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { currency, setCurrency } = useBooking();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    setShowUserMenu(false);
    logout();
    // Force immediate navigation with replace to prevent back button issues
    window.location.replace("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-bg/95 backdrop-blur-md border-b border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-14">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-cta flex items-center justify-center">
            <Star className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-heading text-sm font-semibold tracking-tight">
            Hotelkite
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5 text-xs font-medium">
          <a href="/#rooms" className="hover:text-cta transition-colors">Rooms</a>
          <a href="/packages" className="hover:text-cta transition-colors">Packages</a>
          <a href="/tours" className="hover:text-cta transition-colors">Tours</a>
          <a href="/experiences" className="hover:text-cta transition-colors">Experiences</a>
          <a href="/itinerary" className="hover:text-cta transition-colors flex items-center gap-1">
            <Star className="w-3 h-3" />
            Plan Your Stay
          </a>
          <a href="/add-ons" className="hover:text-cta transition-colors">Add-ons</a>
          <a href="/deals" className="hover:text-cta transition-colors">Deals</a>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Currency selector */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium">
            <DollarSign className="w-3.5 h-3.5" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="bg-transparent border-none focus:outline-none cursor-pointer hover:text-cta transition-colors"
            >
              {Object.entries(currencyConfig).map(([code, config]) => (
                <option key={code} value={code}>
                  {config.flag} {code}
                </option>
              ))}
            </select>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-xs font-medium hover:text-cta transition-colors">
            <Globe className="w-3.5 h-3.5" /> EN <ChevronDown className="w-3 h-3" />
          </button>
          
          {/* User Menu or Login Button */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 text-xs font-medium bg-tag-bg px-3 py-1.5 rounded-full hover:bg-border-light transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-cta text-white flex items-center justify-center text-xs font-semibold">
                  {user.initials}
                </div>
                <span className="hidden sm:inline">{user.name}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-border-light py-2 z-50">
                    <div className="px-4 py-3 border-b border-border-light">
                      <p className="text-sm font-semibold text-text">{user.name}</p>
                      <p className="text-xs text-muted">{user.email || user.phone}</p>
                    </div>
                    <Link
                      href="/account"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-text hover:bg-bg transition-colors"
                    >
                      <User className="w-4 h-4" />
                      My Account
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-error hover:bg-error/5 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link href="/login-otp" className="flex items-center gap-1.5 text-xs font-medium bg-tag-bg px-3 py-1.5 rounded-full hover:bg-border-light transition-colors">
              <User className="w-3.5 h-3.5" /> Sign In
            </Link>
          )}
          <button
            className="md:hidden p-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-bg border-t border-border-light px-4 py-3 space-y-2">
          <a href="/#rooms" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Rooms</a>
          <a href="/packages" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Packages</a>
          <a href="/tours" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Tours</a>
          <a href="/experiences" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Experiences</a>
          <a href="/itinerary" className="block text-sm font-medium py-1.5 flex items-center gap-1.5" onClick={() => setMobileOpen(false)}>
            <Star className="w-3.5 h-3.5 text-cta" />
            Plan Your Stay
          </a>
          <a href="/add-ons" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Add-ons</a>
          <a href="/deals" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Deals</a>
          <div className="pt-2 border-t border-border-light">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-muted" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="text-sm font-medium bg-transparent border-none focus:outline-none cursor-pointer"
              >
                {Object.entries(currencyConfig).map(([code, config]) => (
                  <option key={code} value={code}>
                    {config.flag} {code}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
