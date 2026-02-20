"use client";
import { useState } from "react";
import { Menu, X, Globe, Star, ChevronDown, User } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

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
          <a href="#rooms" className="hover:text-cta transition-colors">Rooms</a>
          <a href="#experiences" className="hover:text-cta transition-colors">Add-ons</a>
          <a href="#reviews" className="hover:text-cta transition-colors">Reviews</a>
          <a href="#policies" className="hover:text-cta transition-colors">Policies</a>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button className="hidden sm:flex items-center gap-1 text-xs font-medium hover:text-cta transition-colors">
            <Globe className="w-3.5 h-3.5" /> EN <ChevronDown className="w-3 h-3" />
          </button>
          <button className="flex items-center gap-1.5 text-xs font-medium bg-tag-bg px-3 py-1.5 rounded-full hover:bg-border-light transition-colors">
            <User className="w-3.5 h-3.5" /> My Booking
          </button>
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
          <a href="#rooms" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Rooms</a>
          <a href="#experiences" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Add-ons</a>
          <a href="#reviews" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Reviews</a>
          <a href="#policies" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Policies</a>
        </div>
      )}
    </nav>
  );
}
