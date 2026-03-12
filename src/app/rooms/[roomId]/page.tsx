"use client";
import { use, useState } from "react";
import { rooms, hotel, mealPlans } from "@/lib/mock-data";
import { useBooking } from "@/lib/booking-context";
import Link from "next/link";
import AddOnsModal from "@/components/AddOnsModal";
import PriceBreakdown from "@/components/PriceBreakdown";
import {
  ArrowLeft, Users, Maximize2, Bed, Check,
  MapPin, Star, ChevronLeft, ChevronRight, X, Eye, Building2, Mountain, Waves, Trees, Minus, Plus, Hash
} from "lucide-react";

const viewTypes = [
  { id: "ocean", label: "Ocean View", icon: Waves, price: 50 },
  { id: "city", label: "City View", icon: Building2, price: 0 },
  { id: "garden", label: "Garden View", icon: Trees, price: 20 },
  { id: "pool", label: "Pool View", icon: Mountain, price: 30 },
];

const floorPreferences = [
  { id: "low", label: "Low Floor (1-3)" },
  { id: "mid", label: "Mid Floor (4-7)" },
  { id: "high", label: "High Floor (8+)" },
  { id: "any", label: "No Preference" },
];

interface RoomGuests {
  adults: number;
  children: number;
}

export default function RoomDetailsPage({ params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = use(params);
  const room = rooms.find(r => r.id === parseInt(roomId));
  const { addToCart, remainingAdults, remainingChildren, fp } = useBooking();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedView, setSelectedView] = useState("city");
  const [selectedFloor, setSelectedFloor] = useState("any");
  const [selectedMealPlan, setSelectedMealPlan] = useState("ep");
  const [quantity, setQuantity] = useState(1);
  const [perRoom, setPerRoom] = useState<RoomGuests[]>([
    { adults: Math.min(remainingAdults, room?.maxAdults ?? 1), children: 0 },
  ]);
  const [showAddOns, setShowAddOns] = useState(false);

  if (!room) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold mb-2">Room not found</p>
          <Link href="/" className="text-sm text-cta hover:underline">← Back to rooms</Link>
        </div>
      </div>
    );
  }

  const galleryImages = room.gallery || [room.image];
  const soldOut = room.available === 0;
  
  const viewPrice = viewTypes.find(v => v.id === selectedView)?.price || 0;
  const mealPlan = mealPlans.find(m => m.id === selectedMealPlan);
  const totalPerNight = room.baseRate + viewPrice + (mealPlan?.pricePerNight || 0);

  const nextImage = () => setCurrentImageIndex((i) => (i + 1) % galleryImages.length);
  const prevImage = () => setCurrentImageIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);

  // Update perRoom array when quantity changes
  const updateQuantity = (newQty: number) => {
    setQuantity(newQty);
    setPerRoom((prev) => {
      if (prev.length === newQty) return prev;
      if (prev.length < newQty) {
        return [...prev, ...Array.from({ length: newQty - prev.length }, () => ({ adults: 1, children: 0 }))];
      }
      return prev.slice(0, newQty);
    });
  };

  const updateRoom = (idx: number, field: "adults" | "children", delta: number) => {
    setPerRoom((prev) => {
      const next = [...prev];
      const cur = next[idx][field];
      const newVal = cur + delta;
      const max = field === "adults" ? room!.maxAdults : room!.maxChildren;
      const min = field === "adults" ? 1 : 0;
      if (newVal < min || newVal > max) return prev;
      
      // Check total availability
      if (delta > 0) {
        const totalAssigned = perRoom.reduce((s, r) => s + r[field], 0);
        const totalAvailable = field === "adults" ? remainingAdults : remainingChildren;
        if (totalAssigned + delta > totalAvailable) return prev;
      }
      
      next[idx] = { ...next[idx], [field]: newVal };
      return next;
    });
  };

  const totalAssignedAdults = perRoom.reduce((s, r) => s + r.adults, 0);
  const totalAssignedChildren = perRoom.reduce((s, r) => s + r.children, 0);
  const maxQty = Math.min(room?.available ?? 0, 5);

  const handleBookNow = () => {
    if (!soldOut && totalAssignedAdults >= quantity) {
      // Add all configured rooms to cart
      const items = perRoom.map((rg) => ({
        roomId: room!.id,
        roomName: room!.name,
        image: room!.image,
        baseRate: room!.baseRate + viewPrice,
        mealPlanId: selectedMealPlan,
        mealPlanPrice: mealPlan?.pricePerNight || 0,
        adults: rg.adults,
        children: rg.children,
      }));
      
      items.forEach(item => addToCart(item));
      
      // Open add-ons modal
      setShowAddOns(true);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-white border-b border-border-light sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-text">
            <ArrowLeft className="w-4 h-4" /> Back to rooms
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Eye className="w-3.5 h-3.5" /> 12 people viewing
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {/* Image Gallery */}
        <div className="mb-6">
          <div className="relative aspect-[21/9] rounded-xl overflow-hidden bg-text/5 group">
            <img
              src={galleryImages[currentImageIndex]}
              alt={room.name}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => setLightboxOpen(true)}
            />
            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {galleryImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        i === currentImageIndex ? "bg-white w-6" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          
          {/* Thumbnail Grid */}
          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 gap-2 mt-2">
              {galleryImages.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={`aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    i === currentImageIndex ? "border-cta" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Room Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Room Info */}
            <div className="bg-white rounded-xl border border-border-light p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="font-heading text-2xl font-semibold mb-1">{room.name}</h1>
                  <div className="flex items-center gap-3 text-sm text-muted">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {hotel.location}</span>
                    <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-warning text-warning" /> {hotel.rating}</span>
                  </div>
                </div>
                {room.popular && (
                  <span className="bg-warning/10 text-warning text-xs font-semibold px-3 py-1 rounded-full">
                    Popular Choice
                  </span>
                )}
              </div>
              
              <p className="text-sm text-muted mb-4">{room.description}</p>
              
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-border-light">
                <div className="text-center">
                  <Maximize2 className="w-5 h-5 mx-auto mb-1 text-cta" />
                  <p className="text-xs text-muted">Room Size</p>
                  <p className="text-sm font-semibold">{room.size}</p>
                </div>
                <div className="text-center">
                  <Users className="w-5 h-5 mx-auto mb-1 text-cta" />
                  <p className="text-xs text-muted">Max Guests</p>
                  <p className="text-sm font-semibold">{room.maxGuests} guests</p>
                </div>
                <div className="text-center">
                  <Bed className="w-5 h-5 mx-auto mb-1 text-cta" />
                  <p className="text-xs text-muted">Bed Type</p>
                  <p className="text-sm font-semibold">{room.bedType}</p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold mb-2">Occupancy Details</p>
                <div className="flex gap-4 text-xs text-muted">
                  <span>Adults: {room.maxAdults}</span>
                  <span>Children: {room.maxChildren}</span>
                  <span>Infants: Welcome</span>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl border border-border-light p-5">
              <h2 className="text-lg font-semibold mb-3">Room Amenities</h2>
              <div className="grid grid-cols-2 gap-3">
                {room.inclusions.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-cta shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* View Type Selection */}
            <div className="bg-white rounded-xl border border-border-light p-5">
              <h2 className="text-lg font-semibold mb-3">Select View Type</h2>
              <div className="grid grid-cols-2 gap-3">
                {viewTypes.map((view) => {
                  const Icon = view.icon;
                  return (
                    <button
                      key={view.id}
                      onClick={() => setSelectedView(view.id)}
                      className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                        selectedView === view.id
                          ? "border-cta bg-cta/5"
                          : "border-border-light hover:border-cta/30"
                      }`}
                    >
                      <Icon className="w-5 h-5 text-cta" />
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium">{view.label}</p>
                        <p className="text-xs text-muted">
                          {view.price > 0 ? `+${fp(view.price)}/night` : "Included"}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floor Preference */}
            <div className="bg-white rounded-xl border border-border-light p-5">
              <h2 className="text-lg font-semibold mb-3">Floor Preference</h2>
              <div className="grid grid-cols-2 gap-3">
                {floorPreferences.map((floor) => (
                  <button
                    key={floor.id}
                    onClick={() => setSelectedFloor(floor.id)}
                    className={`p-3 rounded-lg border-2 text-sm transition-all ${
                      selectedFloor === floor.id
                        ? "border-cta bg-cta/5 font-medium"
                        : "border-border-light hover:border-cta/30"
                    }`}
                  >
                    {floor.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-border-light p-5 sticky top-20">
              {/* Availability Status */}
              <div className={`mb-4 p-3 rounded-lg ${
                soldOut ? "bg-error/10" : room.available <= 3 ? "bg-warning/10" : "bg-success/10"
              }`}>
                <p className={`text-sm font-semibold ${
                  soldOut ? "text-error" : room.available <= 3 ? "text-warning" : "text-success"
                }`}>
                  {soldOut ? "Sold Out" : room.available <= 3 ? `Only ${room.available} rooms left!` : "Available"}
                </p>
              </div>

              {/* Room Quantity */}
              <div className="mb-4">
                <div className="flex items-center justify-between bg-bg rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-cta" />
                    <div>
                      <p className="text-sm font-semibold">Number of Rooms</p>
                      <p className="text-[10px] text-muted">{room.available} available</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(Math.max(1, quantity - 1))} 
                      disabled={quantity <= 1}
                      className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">{quantity}</span>
                    <button 
                      onClick={() => updateQuantity(Math.min(maxQty, quantity + 1))} 
                      disabled={quantity >= maxQty}
                      className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Meal Plan Selection */}
              <div className="mb-4">
                <label className="text-xs font-semibold mb-2 block">Meal Plan</label>
                <div className="space-y-2">
                  {mealPlans.map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedMealPlan(plan.id)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                        selectedMealPlan === plan.id
                          ? "border-cta bg-cta/5"
                          : "border-border-light hover:border-cta/30"
                      }`}
                    >
                      <div className="text-left">
                        <p className="text-sm font-medium">{plan.name}</p>
                        <p className="text-xs text-muted">{plan.description}</p>
                      </div>
                      <p className="text-sm font-semibold">
                        {plan.pricePerNight > 0 ? `+${fp(plan.pricePerNight)}` : "Free"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Assignment */}
              <div className="mb-4">
                <h4 className="text-xs font-semibold mb-1 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-cta" /> Guests {quantity > 1 ? "per Room" : ""}
                </h4>
                <p className="text-[10px] text-muted mb-2">
                  {remainingAdults - totalAssignedAdults} adult{(remainingAdults - totalAssignedAdults) !== 1 ? "s" : ""}, {remainingChildren - totalAssignedChildren} child{(remainingChildren - totalAssignedChildren) !== 1 ? "ren" : ""} unassigned
                </p>
                <div className="space-y-2">
                  {perRoom.map((rg, idx) => (
                    <div key={idx} className="bg-bg rounded-xl p-3">
                      {quantity > 1 && (
                        <p className="text-[11px] font-semibold text-muted mb-2">Room {idx + 1}</p>
                      )}
                      <div className="flex items-center gap-4">
                        <div className="flex-1 flex items-center justify-between">
                          <span className="text-xs font-medium">Adults</span>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateRoom(idx, "adults", -1)}
                              disabled={rg.adults <= 1}
                              className="w-6 h-6 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="text-xs font-semibold w-3 text-center">{rg.adults}</span>
                            <button 
                              onClick={() => updateRoom(idx, "adults", 1)}
                              disabled={rg.adults >= room.maxAdults}
                              className="w-6 h-6 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                        {room.maxChildren > 0 && <div className="w-px h-6 bg-border-light" />}
                        {room.maxChildren > 0 && (
                          <div className="flex-1 flex items-center justify-between">
                            <span className="text-xs font-medium">Children</span>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => updateRoom(idx, "children", -1)}
                                disabled={rg.children <= 0}
                                className="w-6 h-6 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="text-xs font-semibold w-3 text-center">{rg.children}</span>
                              <button 
                                onClick={() => updateRoom(idx, "children", 1)}
                                disabled={rg.children >= room.maxChildren}
                                className="w-6 h-6 rounded-full border border-border-light flex items-center justify-center disabled:opacity-30"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="mb-4">
                <PriceBreakdown
                  items={[
                    { label: "Base Rate", amount: room.baseRate * quantity, detail: `${quantity} room${quantity > 1 ? "s" : ""}` },
                    ...(viewPrice > 0 ? [{ label: "View Upgrade", amount: viewPrice * quantity }] : []),
                    ...((mealPlan?.pricePerNight || 0) > 0 ? [{ label: mealPlan!.name, amount: mealPlan!.pricePerNight * quantity }] : []),
                  ]}
                  nights={1}
                  subtotal={totalPerNight * quantity}
                  formatPrice={fp}
                  showCurrencySelector={true}
                  showTaxBreakdown={true}
                  compact={true}
                />
              </div>

              {/* Book Now Button */}
              <button
                onClick={handleBookNow}
                disabled={soldOut || totalAssignedAdults < quantity}
                className={`w-full py-3 rounded-full font-semibold text-sm transition-colors ${
                  soldOut || totalAssignedAdults < quantity
                    ? "bg-muted/20 text-muted cursor-not-allowed"
                    : "bg-cta text-white hover:bg-cta-hover"
                }`}
              >
                {soldOut ? "Sold Out" : totalAssignedAdults < quantity ? "Assign All Guests" : `Book ${quantity > 1 ? `${quantity} Rooms` : "Now"}`}
              </button>

              {soldOut && room.nextAvailableDates && (
                <div className="mt-3 text-center">
                  <p className="text-xs text-muted mb-2">Next available dates:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {room.nextAvailableDates.map((date) => (
                      <span key={date} className="text-xs bg-bg px-2 py-1 rounded-full">
                        {date}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 space-y-1.5 text-xs text-muted">
                <p className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-cta" /> Free cancellation up to 48h
                </p>
                <p className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-cta" /> Best rate guaranteed
                </p>
                <p className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-cta" /> Instant confirmation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add-ons Modal */}
      {showAddOns && <AddOnsModal onClose={() => setShowAddOns(false)} />}

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <img
            src={galleryImages[currentImageIndex]}
            alt={room.name}
            className="max-w-full max-h-full object-contain"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {currentImageIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </div>
  );
}
