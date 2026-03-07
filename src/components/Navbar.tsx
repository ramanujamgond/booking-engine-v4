"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, X, Globe, Star, ChevronDown, User, DollarSign } from "lucide-react";
import { useBooking, type Currency } from "@/lib/booking-context";

import Link from "next/link";

const currencies: { id: Currency; label: string; symbol: string }[] = [
  { id: "USD", label: "USD", symbol: "$" },
  { id: "INR", label: "INR", symbol: "₹" },
  { id: "EUR", label: "EUR", symbol: "€" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const { currency, setCurrency } = useBooking();
  const currRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (currRef.current && !currRef.current.contains(e.target as Node)) setCurrencyOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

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
          <a href="/experiences" className="hover:text-cta transition-colors">Experiences</a>
          <a href="/deals" className="hover:text-cta transition-colors">Deals</a>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Currency selector */}
          <div ref={currRef} className="relative hidden sm:block">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 text-xs font-medium hover:text-cta transition-colors"
            >
              <DollarSign className="w-3.5 h-3.5" /> {currency} <ChevronDown className="w-3 h-3" />
            </button>
            {currencyOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-md border border-border-light py-1 min-w-[100px] z-50">
                {currencies.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { setCurrency(c.id); setCurrencyOpen(false); }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-bg transition-colors ${
                      currency === c.id ? "text-cta font-semibold" : ""
                    }`}
                  >
                    <span>{c.symbol} {c.label}</span>
                    {currency === c.id && <span className="text-cta">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="hidden sm:flex items-center gap-1 text-xs font-medium hover:text-cta transition-colors">
            <Globe className="w-3.5 h-3.5" /> EN <ChevronDown className="w-3 h-3" />
          </button>
          <Link href="/account" className="flex items-center gap-1.5 text-xs font-medium bg-tag-bg px-3 py-1.5 rounded-full hover:bg-border-light transition-colors">
            <User className="w-3.5 h-3.5" /> My Booking
          </Link>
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
          <a href="/experiences" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Experiences</a>
          <a href="/deals" className="block text-sm font-medium py-1.5" onClick={() => setMobileOpen(false)}>Deals</a>
          <div className="flex items-center gap-2 pt-2 border-t border-border-light">
            {currencies.map((c) => (
              <button
                key={c.id}
                onClick={() => { setCurrency(c.id); setMobileOpen(false); }}
                className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                  currency === c.id ? "bg-cta text-white" : "bg-tag-bg"
                }`}
              >
                {c.symbol} {c.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
