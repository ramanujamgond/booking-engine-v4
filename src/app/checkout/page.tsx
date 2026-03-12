"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useBooking } from "@/lib/booking-context";
import { useCart } from "@/lib/cart-context";
import { useItinerary } from "@/lib/itinerary-context";
import { mealPlans, addOns, packages, experiences } from "@/lib/mock-data";
import { ArrowLeft, Shield, Lock, CreditCard, User, Mail, Phone, X, Star, Check, Plus, Sparkles, Clock, Users, Calendar, CalendarDays } from "lucide-react";
import Link from "next/link";
import AddOnsModal from "@/components/AddOnsModal";
import CouponInput from "@/components/CouponInput";
import PriceBreakdown from "@/components/PriceBreakdown";
import ItineraryBuilder from "@/components/itinerary/ItineraryBuilder";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("packageId");
  const experienceId = searchParams.get("experienceId");
  const tourId = searchParams.get("tourId");
  const addonsOnly = searchParams.get("addons") === "true";
  const experienceDate = searchParams.get("date");
  const experienceTime = searchParams.get("time");
  const experienceAdults = parseInt(searchParams.get("adults") || "0");
  const experienceChildren = parseInt(searchParams.get("children") || "0");
  const tourDate = searchParams.get("tourDate");
  const tourAdults = parseInt(searchParams.get("tourAdults") || "2");
  const tourChildren = parseInt(searchParams.get("tourChildren") || "0");
  
  const { state, removeFromCart, nights, cartTotal, toggleAddOn, applyCoupon, removeCoupon, fp } = useBooking();
  const { cart: addonsCart, removeFromCart: removeAddonFromCart, updateQuantity, cartTotal: addonsCartTotal, clearCart } = useCart();
  const { itinerary, clearItinerary } = useItinerary();
  const [showAddOns, setShowAddOns] = useState(false);
  const [showItineraryBuilder, setShowItineraryBuilder] = useState(false);
  const [couponError, setCouponError] = useState("");

  // Get package if packageId is provided
  const selectedPackage = packageId ? packages.find(p => p.id === parseInt(packageId)) : null;
  
  // Get experience if experienceId is provided
  const selectedExperience = experienceId ? experiences.find(e => e.id === parseInt(experienceId)) : null;
  
  // Get tour if tourId is provided
  const selectedTour = tourId ? require("@/lib/mock-data").tourPackages.find((t: any) => t.id === parseInt(tourId)) : null;
  
  // Calculate experience total
  let experienceTotal = 0;
  if (selectedExperience) {
    const totalParticipants = experienceAdults + experienceChildren;
    if (selectedExperience.per === "person") {
      experienceTotal = selectedExperience.price * totalParticipants;
    } else if (selectedExperience.per === "couple") {
      experienceTotal = selectedExperience.price;
      if (totalParticipants > 2) {
        experienceTotal += (totalParticipants - 2) * 90;
      }
    }
  }

  // Calculate tour total
  let tourTotal = 0;
  if (selectedTour) {
    const totalTravelers = tourAdults + tourChildren;
    let discount = 0;
    
    if (totalTravelers === 1) {
      tourTotal = selectedTour.pricePerPerson + selectedTour.groupDiscounts.solo;
    } else if (totalTravelers === 2) {
      discount = selectedTour.groupDiscounts.couple;
      const basePrice = selectedTour.pricePerPerson * tourAdults + selectedTour.childPrice * tourChildren;
      tourTotal = basePrice * (1 - discount / 100);
    } else if (totalTravelers <= 4) {
      discount = selectedTour.groupDiscounts.smallGroup;
      const basePrice = selectedTour.pricePerPerson * tourAdults + selectedTour.childPrice * tourChildren;
      tourTotal = basePrice * (1 - discount / 100);
    } else if (totalTravelers <= 8) {
      discount = selectedTour.groupDiscounts.group;
      const basePrice = selectedTour.pricePerPerson * tourAdults + selectedTour.childPrice * tourChildren;
      tourTotal = basePrice * (1 - discount / 100);
    } else {
      discount = selectedTour.groupDiscounts.largeGroup;
      const basePrice = selectedTour.pricePerPerson * tourAdults + selectedTour.childPrice * tourChildren;
      tourTotal = basePrice * (1 - discount / 100);
    }
  }

  // Calculate add-ons total from booking context (old modal system)
  const bookingAddOnsTotal = state.selectedAddOns.reduce((sum, id) => {
    const a = addOns.find((x) => x.id === id);
    return sum + (a?.price ?? 0);
  }, 0);
  
  // Calculate itinerary total
  const itineraryTotal = itinerary ? itinerary.totalCost : 0;
  
  // Calculate subtotal based on what's being booked
  let subtotal = 0;
  if (addonsOnly) {
    // Only add-ons from cart
    subtotal = addonsCartTotal;
  } else if (selectedTour) {
    // Tour + add-ons from both systems + itinerary
    subtotal = tourTotal + bookingAddOnsTotal + addonsCartTotal + itineraryTotal;
  } else if (selectedExperience) {
    // Experience + add-ons from both systems + itinerary
    subtotal = experienceTotal + bookingAddOnsTotal + addonsCartTotal + itineraryTotal;
  } else if (selectedPackage) {
    // Package + add-ons from both systems + itinerary
    subtotal = selectedPackage.price + bookingAddOnsTotal + addonsCartTotal + itineraryTotal;
  } else {
    // Room + add-ons from both systems + itinerary
    subtotal = cartTotal + bookingAddOnsTotal + addonsCartTotal + itineraryTotal;
  }
  
  // Calculate discount
  let discountAmount = 0;
  if (state.appliedCoupon) {
    if (state.appliedCoupon.type === "percentage") {
      discountAmount = (subtotal * state.appliedCoupon.discount) / 100;
    } else {
      discountAmount = state.appliedCoupon.discount;
    }
  }

  const handleApplyCoupon = (code: string) => {
    const success = applyCoupon(code);
    if (!success) {
      setCouponError("Invalid coupon code");
      setTimeout(() => setCouponError(""), 3000);
    } else {
      setCouponError("");
    }
  };

  const handleConfirmBooking = () => {
    const bookingId = "BK" + Date.now().toString(36).toUpperCase();
    // Clear add-ons cart and itinerary after booking
    clearCart();
    clearItinerary();
    router.push(`/confirmation/${bookingId}`);
  };

  // Check if there's anything to checkout
  const hasItems = addonsOnly 
    ? addonsCart.length > 0
    : (selectedTour || selectedPackage || selectedExperience || state.cart.length > 0 || (itinerary && itinerary.items.length > 0));

  if (!hasItems) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-lg font-heading font-semibold mb-2">No items selected</p>
          <p className="text-sm text-muted mb-4">Go back and select a room, package, experience, itinerary, or add-on service to continue.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/" className="text-sm text-cta font-medium hover:underline">← Back to home</Link>
            <Link href="/itinerary" className="text-sm text-cta font-medium hover:underline">Plan Your Stay →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Top bar */}
      <div className="bg-white border-b border-border-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
          <Link href={selectedTour ? "/tours" : selectedExperience ? "/experiences" : selectedPackage ? "/packages" : "/"} className="flex items-center gap-2 text-sm font-medium text-muted hover:text-text transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to {selectedTour ? "tours" : selectedExperience ? "experiences" : selectedPackage ? "packages" : "rooms"}
          </Link>
          <div className="flex items-center gap-3 text-[11px] text-muted">
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-cta" /> Best Rate</span>
            <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-cta" /> Secure Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6">
        <h1 className="font-heading text-2xl font-semibold mb-6">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left — Forms */}
          <div className="lg:col-span-2 space-y-5">
            {/* Booking Summary */}
            <div className="bg-white rounded-xl border border-border-light p-4">
              <h2 className="text-sm font-semibold mb-3">Your Booking</h2>
              <div className="space-y-2">
                {/* Itinerary-only booking */}
                {!selectedTour && !selectedPackage && !selectedExperience && state.cart.length === 0 && itinerary && itinerary.items.length > 0 ? (
                  <>
                    <div className="bg-gradient-to-r from-cta/10 to-purple-500/10 rounded-lg p-3 mb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cta" />
                        <div>
                          <p className="text-sm font-semibold">Itinerary Booking</p>
                          <p className="text-[11px] text-muted">{itinerary.items.length} activities planned for your stay</p>
                        </div>
                      </div>
                    </div>
                    {itinerary.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-bg rounded-lg p-3">
                        <img 
                          src={item.serviceImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80'} 
                          alt={item.serviceName} 
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{item.serviceName}</p>
                          <p className="text-[11px] text-muted flex items-center gap-2 flex-wrap">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(item.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {item.startTime}
                            </span>
                            {item.category && (
                              <span className="inline-flex items-center text-[9px] bg-white px-1.5 py-0.5 rounded-full text-cta font-medium">
                                {item.category}
                              </span>
                            )}
                          </p>
                          {item.notes && (
                            <p className="text-[10px] text-muted italic mt-0.5">{item.notes}</p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-semibold">${item.price}</p>
                          <p className="text-[10px] text-muted">{item.duration} min</p>
                        </div>
                      </div>
                    ))}
                  </>
                ) : selectedTour ? (
                  // Tour package booking
                  <div className="flex items-center gap-3 bg-bg rounded-lg p-3">
                    <img src={selectedTour.image} alt={selectedTour.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{selectedTour.name}</p>
                      <p className="text-[11px] text-muted flex items-center gap-2 flex-wrap">
                        <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" /> {tourDate ? new Date(tourDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : "N/A"}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedTour.duration}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {tourAdults} adult{tourAdults > 1 ? "s" : ""}{tourChildren > 0 ? `, ${tourChildren} child${tourChildren > 1 ? "ren" : ""}` : ""}</span>
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        <span className="inline-flex items-center text-[9px] bg-white px-1.5 py-0.5 rounded-full text-cta font-medium">
                          {selectedTour.theme}
                        </span>
                        <span className="inline-flex items-center text-[9px] bg-white px-1.5 py-0.5 rounded-full text-muted">
                          {selectedTour.difficulty}
                        </span>
                        {tourAdults + tourChildren > 2 && (
                          <span className="inline-flex items-center text-[9px] bg-green-100 px-1.5 py-0.5 rounded-full text-green-700 font-medium">
                            Group discount applied
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold">${tourTotal.toFixed(0)}</p>
                      <p className="text-[10px] text-muted">{selectedTour.days} days</p>
                    </div>
                    <button 
                      onClick={() => router.push(`/tours/${selectedTour.id}`)} 
                      className="text-muted hover:text-cta shrink-0" 
                      aria-label="Change selection"
                      title="Change selection"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : selectedExperience ? (
                  // Experience booking
                  <div className="flex items-center gap-3 bg-bg rounded-lg p-3">
                    <img src={selectedExperience.image} alt={selectedExperience.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{selectedExperience.name}</p>
                      <p className="text-[11px] text-muted flex items-center gap-2 flex-wrap">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {experienceDate ? new Date(experienceDate).toLocaleDateString() : "N/A"}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {experienceTime}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {experienceAdults} adult{experienceAdults > 1 ? "s" : ""}{experienceChildren > 0 ? `, ${experienceChildren} child${experienceChildren > 1 ? "ren" : ""}` : ""}</span>
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedExperience.included.slice(0, 3).map((item) => (
                          <span key={item} className="inline-flex items-center gap-0.5 text-[9px] bg-white px-1.5 py-0.5 rounded-full text-cta font-medium">
                            <Check className="w-2 h-2" /> {item}
                          </span>
                        ))}
                        {selectedExperience.included.length > 3 && (
                          <span className="inline-flex items-center text-[9px] bg-white px-1.5 py-0.5 rounded-full text-muted font-medium">
                            +{selectedExperience.included.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold">${experienceTotal}</p>
                      <p className="text-[10px] text-muted">{selectedExperience.duration}</p>
                    </div>
                    <button 
                      onClick={() => router.push(`/experiences/${selectedExperience.id}`)} 
                      className="text-muted hover:text-cta shrink-0" 
                      aria-label="Change selection"
                      title="Change selection"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : selectedPackage ? (
                  // Package booking
                  <div className="flex items-center gap-3 bg-bg rounded-lg p-3">
                    <img src={selectedPackage.image} alt={selectedPackage.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{selectedPackage.name}</p>
                      <p className="text-[11px] text-muted">
                        {selectedPackage.roomType} · {selectedPackage.nights} night{selectedPackage.nights > 1 ? "s" : ""} · Up to {selectedPackage.maxGuests} guests
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedPackage.includes.slice(0, 3).map((item) => (
                          <span key={item} className="inline-flex items-center gap-0.5 text-[9px] bg-white px-1.5 py-0.5 rounded-full text-cta font-medium">
                            <Check className="w-2 h-2" /> {item}
                          </span>
                        ))}
                        {selectedPackage.includes.length > 3 && (
                          <span className="inline-flex items-center text-[9px] bg-white px-1.5 py-0.5 rounded-full text-muted font-medium">
                            +{selectedPackage.includes.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold">${selectedPackage.price}</p>
                      <p className="text-[10px] text-muted">${selectedPackage.perNight}/night</p>
                    </div>
                    <button 
                      onClick={() => router.push('/packages')} 
                      className="text-muted hover:text-cta shrink-0" 
                      aria-label="Change selection"
                      title="Change selection"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  // Room bookings
                  state.cart.map((item, i) => {
                    const meal = mealPlans.find((m) => m.id === item.mealPlanId);
                    const perNight = item.baseRate + item.mealPlanPrice;
                    return (
                      <div key={i} className="flex items-center gap-3 bg-bg rounded-lg p-3">
                        <img src={item.image} alt={item.roomName} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{item.roomName}</p>
                          <p className="text-[11px] text-muted">
                            {meal?.name} · {item.adults} adult{item.adults > 1 ? "s" : ""}{item.children > 0 ? `, ${item.children} child${item.children > 1 ? "ren" : ""}` : ""} · {nights} night{nights > 1 ? "s" : ""}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-semibold">${perNight * nights}</p>
                          <p className="text-[10px] text-muted">${perNight}/night</p>
                        </div>
                        <button onClick={() => removeFromCart(i)} className="text-muted hover:text-error shrink-0" aria-label="Remove">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })
                )}

                {/* Add-ons from Cart (marketplace) */}
                {addonsCart.length > 0 && (
                  <>
                    <div className="border-t border-border-light pt-3 mt-3">
                      <h3 className="text-xs font-semibold text-muted mb-2">Add-on Services</h3>
                    </div>
                    {addonsCart.map((item) => (
                      <div key={item.serviceId} className="flex items-center gap-3 bg-bg rounded-lg p-3">
                        <img src={item.image} alt={item.serviceName} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{item.serviceName}</p>
                          <p className="text-[11px] text-muted">
                            {item.per} · Qty: {item.quantity}
                            {item.date && ` · ${new Date(item.date).toLocaleDateString()}`}
                            {item.time && ` at ${item.time}`}
                          </p>
                          {item.specialRequests && (
                            <p className="text-[10px] text-muted italic mt-0.5">Note: {item.specialRequests}</p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-semibold">${item.price * item.quantity}</p>
                          <p className="text-[10px] text-muted">${item.price}/{item.per}</p>
                        </div>
                        <button onClick={() => removeAddonFromCart(item.serviceId)} className="text-muted hover:text-error shrink-0" aria-label="Remove">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </>
                )}

                {/* Itinerary Items */}
                {itinerary && itinerary.items.length > 0 && (
                  <>
                    <div className="border-t border-border-light pt-3 mt-3">
                      <h3 className="text-xs font-semibold text-muted mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-cta" />
                        Your Itinerary ({itinerary.items.length} activities)
                      </h3>
                    </div>
                    {itinerary.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-bg rounded-lg p-3">
                        <img 
                          src={item.serviceImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80'} 
                          alt={item.serviceName} 
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{item.serviceName}</p>
                          <p className="text-[11px] text-muted flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(item.date).toLocaleDateString()} at {item.startTime}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-semibold">${item.price}</p>
                        </div>
                      </div>
                    ))}
                    {itinerary.items.length > 3 && (
                      <p className="text-xs text-muted text-center py-2">
                        +{itinerary.items.length - 3} more activities
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Add-ons actions */}
              <div className="mt-3 space-y-2">
                {/* Itinerary Builder Button */}
                {!addonsOnly && (
                  <button
                    onClick={() => setShowItineraryBuilder(true)}
                    className="w-full flex items-center justify-center gap-2 text-xs font-medium text-white bg-gradient-to-r from-cta to-purple-600 border border-cta rounded-lg py-2.5 hover:from-cta-hover hover:to-purple-700 transition-all shadow-sm"
                  >
                    <CalendarDays className="w-3.5 h-3.5" />
                    {itinerary && itinerary.items.length > 0
                      ? `Edit Itinerary (${itinerary.items.length} activities)`
                      : "Build Your Itinerary"}
                    <Sparkles className="w-3 h-3" />
                  </button>
                )}
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowAddOns(true)}
                    className="flex-1 flex items-center justify-center gap-2 text-xs font-medium text-cta bg-cta/5 border border-cta/20 rounded-lg py-2.5 hover:bg-cta/10 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {state.selectedAddOns.length > 0
                      ? `${state.selectedAddOns.length} quick add-on${state.selectedAddOns.length > 1 ? "s" : ""}`
                      : "Quick add-ons"}
                  </button>
                  <Link
                    href="/add-ons"
                    className="flex-1 flex items-center justify-center gap-2 text-xs font-medium text-white bg-cta border border-cta rounded-lg py-2.5 hover:bg-cta-hover transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Browse all services
                  </Link>
                </div>
              </div>
            </div>

            {/* Guest Details */}
            <div className="bg-white rounded-xl border border-border-light p-4">
              <h2 className="text-sm font-semibold mb-3">Guest Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-[11px] text-muted font-medium mb-1 block">First Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
                    <input type="text" placeholder="John" required className="w-full pl-9 pr-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-muted font-medium mb-1 block">Last Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
                    <input type="text" placeholder="Doe" required className="w-full pl-9 pr-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <label className="text-[11px] text-muted font-medium mb-1 block">Email *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
                  <input type="email" placeholder="john@example.com" required className="w-full pl-9 pr-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
                </div>
                <p className="text-[10px] text-muted mt-1">Confirmation will be sent to this email</p>
              </div>
              <div className="mb-3">
                <label className="text-[11px] text-muted font-medium mb-1 block">Phone *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
                  <input type="tel" placeholder="+1 234 567 8900" required className="w-full pl-9 pr-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
                </div>
              </div>
              <div>
                <label className="text-[11px] text-muted font-medium mb-1 block">Special Requests (optional)</label>
                <textarea placeholder="Late check-in, high floor, extra pillows, etc." rows={3} className="w-full px-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30 resize-none" />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="bg-white rounded-xl border border-border-light p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" required className="mt-1 accent-cta" />
                <div className="text-xs text-muted">
                  <p>I agree to the <a href="#" className="text-cta hover:underline">Terms & Conditions</a>, <a href="#" className="text-cta hover:underline">Privacy Policy</a>, and <a href="#" className="text-cta hover:underline">Cancellation Policy</a>. I understand that my booking is subject to availability and confirmation.</p>
                </div>
              </label>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-xl border border-border-light p-4">
              <h2 className="text-sm font-semibold mb-3">Payment Method</h2>
              <div className="space-y-2 mb-4">
                {[
                  { label: "Pay Now — Full Amount", desc: "Secure your booking with full payment", tag: "Recommended" },
                  { label: "Pay Partial — 50% Now", desc: "Pay the rest at the hotel", tag: null },
                  { label: "Pay at Hotel", desc: "No online payment required", tag: null },
                ].map((opt, i) => (
                  <label key={i} className="flex items-center gap-3 bg-bg rounded-xl p-3 cursor-pointer hover:bg-tag-bg transition-colors">
                    <input type="radio" name="payment" defaultChecked={i === 0} className="accent-cta" />
                    <div className="flex-1">
                      <p className="text-sm font-medium flex items-center gap-2">
                        {opt.label}
                        {opt.tag && <span className="text-[10px] bg-cta/10 text-cta px-1.5 py-0.5 rounded-full font-medium">{opt.tag}</span>}
                      </p>
                      <p className="text-[11px] text-muted">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              <div>
                <p className="text-xs font-medium mb-2 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-cta" /> Card Details
                </p>
                <input type="text" placeholder="Card number" className="w-full px-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30 mb-2" />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="MM/YY" className="w-full px-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
                  <input type="text" placeholder="CVV" className="w-full px-3 py-2 bg-bg rounded-lg text-sm border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30" />
                </div>
              </div>
            </div>
          </div>

          {/* Right — Price Summary (sticky) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-border-light p-4 sticky top-4">
              <h2 className="text-sm font-semibold mb-4">Price Summary</h2>
              
              {/* Coupon Input */}
              <div className="mb-4">
                <CouponInput
                  onApply={handleApplyCoupon}
                  appliedCoupon={state.appliedCoupon}
                  onRemove={removeCoupon}
                />
                {couponError && (
                  <p className="text-xs text-error mt-1">{couponError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <PriceBreakdown
                items={[
                  // Tour booking
                  ...(selectedTour ? [{
                    label: selectedTour.name,
                    amount: tourTotal,
                    detail: `${selectedTour.duration} · ${tourAdults + tourChildren} traveler${tourAdults + tourChildren > 1 ? 's' : ''}`,
                  }] : []),
                  // Experience booking
                  ...(selectedExperience ? [{
                    label: selectedExperience.name,
                    amount: experienceTotal,
                    detail: `${selectedExperience.duration} · ${experienceAdults + experienceChildren} participant${experienceAdults + experienceChildren > 1 ? 's' : ''}`,
                  }] : []),
                  // Package booking
                  ...(selectedPackage ? [{
                    label: selectedPackage.name,
                    amount: selectedPackage.price,
                    detail: `${selectedPackage.nights} night${selectedPackage.nights > 1 ? "s" : ""}`,
                  }] : []),
                  // Room bookings
                  ...state.cart.map((item) => {
                    const meal = mealPlans.find((m) => m.id === item.mealPlanId);
                    return {
                      label: `${item.roomName} (${meal?.shortCode})`,
                      amount: (item.baseRate + item.mealPlanPrice) * nights,
                      detail: `${nights} night${nights > 1 ? "s" : ""}`,
                    };
                  }),
                  // Old add-ons system (from modal)
                  ...state.selectedAddOns.map((id) => {
                    const a = addOns.find((x) => x.id === id);
                    return {
                      label: a?.name || "",
                      amount: a?.price || 0,
                    };
                  }),
                  // Add-ons cart (from marketplace)
                  ...addonsCart.map((item) => ({
                    label: item.serviceName,
                    amount: item.price * item.quantity,
                    detail: item.quantity > 1 ? `Qty: ${item.quantity}` : undefined,
                  })),
                  // Itinerary items
                  ...(itinerary && itinerary.items.length > 0 ? [{
                    label: `Itinerary (${itinerary.items.length} activities)`,
                    amount: itineraryTotal,
                    detail: `Planned activities`,
                  }] : []),
                ]}
                nights={selectedPackage ? selectedPackage.nights : selectedTour ? selectedTour.nights : nights}
                subtotal={subtotal}
                discount={discountAmount}
                discountLabel={state.appliedCoupon ? `${state.appliedCoupon.code} Applied` : undefined}
                formatPrice={fp}
                showCurrencySelector={true}
                showTaxBreakdown={true}
              />

              <button 
                onClick={handleConfirmBooking}
                className="w-full mt-4 bg-cta text-white text-sm font-semibold py-3 rounded-full hover:bg-cta-hover transition-colors"
              >
                Confirm Booking
              </button>

              <div className="mt-3 space-y-1.5 text-[10px] text-muted">
                <p className="flex items-center gap-1"><Lock className="w-3 h-3 text-cta" /> 256-bit SSL encrypted</p>
                <p className="flex items-center gap-1"><Shield className="w-3 h-3 text-cta" /> Free cancellation up to 48h</p>
                <p className="flex items-center gap-1"><Star className="w-3 h-3 text-cta" /> Best rate guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add-ons Modal */}
      {showAddOns && <AddOnsModal onClose={() => setShowAddOns(false)} />}

      {/* Itinerary Builder Modal */}
      {showItineraryBuilder && (
        <ItineraryBuilder
          checkIn={state.search.checkIn}
          checkOut={state.search.checkOut}
          onClose={() => setShowItineraryBuilder(false)}
        />
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cta"></div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
