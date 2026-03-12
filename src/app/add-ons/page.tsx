"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { addOns } from "@/lib/mock-data";
import { useCart } from "@/lib/cart-context";
import { useBooking } from "@/lib/booking-context";
import {
  ArrowLeft,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Check,
  Clock,
  Sparkles,
  Calendar,
  MessageSquare
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Category = "All" | "Dining" | "Spa" | "Transportation" | "Activities";

export default function AddOnsPage() {
  const router = useRouter();
  const { cart, addToCart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { fp } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [showCart, setShowCart] = useState(false);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [serviceQuantity, setServiceQuantity] = useState(1);
  const [serviceDate, setServiceDate] = useState("");
  const [serviceTime, setServiceTime] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories: Category[] = ["All", "Dining", "Spa", "Transportation", "Activities"];

  const filteredServices =
    selectedCategory === "All"
      ? addOns
      : addOns.filter((service) => service.category === selectedCategory);

  const popularServices = addOns.filter((service) => service.popular);

  const selectedServiceData = addOns.find((s) => s.id === selectedService);

  const handleAddToCart = (serviceId: number, fromModal = false) => {
    const service = addOns.find((s) => s.id === serviceId);
    if (!service) return;

    addToCart({
      serviceId: service.id,
      serviceName: service.name,
      price: service.price,
      per: service.per,
      image: service.image,
      quantity: fromModal ? serviceQuantity : 1,
      date: fromModal ? serviceDate : undefined,
      time: fromModal ? serviceTime : undefined,
      specialRequests: fromModal ? specialRequests : undefined,
    });

    // Reset modal state
    if (fromModal) {
      setSelectedService(null);
      setServiceQuantity(1);
      setServiceDate("");
      setServiceTime("");
      setSpecialRequests("");
    }

    // Show success feedback
    const button = document.getElementById(`add-btn-${serviceId}`);
    if (button) {
      button.classList.add("scale-95");
      setTimeout(() => button.classList.remove("scale-95"), 200);
    }
  };

  const handleCheckout = () => {
    router.push("/checkout?addons=true");
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text mb-3 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to home
            </Link>
            <h1 className="font-heading text-2xl sm:text-3xl font-semibold">Add-on Services</h1>
            <p className="text-sm text-muted mt-1">Enhance your stay with our curated services</p>
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setShowCart(true)}
            className="relative bg-cta text-white px-4 py-2.5 rounded-full font-medium hover:bg-cta-hover transition-colors flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Popular Services */}
        {selectedCategory === "All" && popularServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-cta" />
              <h2 className="font-heading text-xl font-semibold">Popular Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularServices.map((service) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedService(service.id)}
                >
                  <div className="relative h-32">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-cta text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                      Popular
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-heading text-sm font-semibold mb-1 line-clamp-1">{service.name}</h3>
                    <p className="text-xs text-muted mb-2 line-clamp-2">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-base font-semibold" suppressHydrationWarning>
                          {mounted ? fp(service.price) : `$${service.price}`}
                        </span>
                        <span className="text-[10px] text-muted ml-1">/{service.per}</span>
                      </div>
                      <button
                        id={`add-btn-${service.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(service.id);
                        }}
                        className="bg-cta text-white px-3 py-1.5 rounded-full text-xs font-medium hover:bg-cta-hover transition-all"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Category Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? "bg-cta text-white"
                  : "bg-white text-text hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedService(service.id)}
            >
              <div className="relative h-48">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[10px] font-medium px-2 py-0.5 rounded-full">
                  {service.category}
                </div>
                {service.popular && (
                  <div className="absolute top-2 right-2 bg-cta text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                    Popular
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-heading text-base font-semibold mb-2">{service.name}</h3>
                <p className="text-sm text-muted mb-3 line-clamp-2">{service.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {service.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-semibold" suppressHydrationWarning>
                      {mounted ? fp(service.price) : `$${service.price}`}
                    </span>
                    <span className="text-xs text-muted ml-1">/{service.per}</span>
                  </div>
                  <button
                    id={`add-btn-${service.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(service.id);
                    }}
                    className="bg-cta text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-cta-hover transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted">No services found in this category</p>
          </div>
        )}
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && selectedServiceData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={selectedServiceData.image}
                  alt={selectedServiceData.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
                  {selectedServiceData.category}
                </div>
              </div>

              <div className="p-6">
                <h2 className="font-heading text-2xl font-semibold mb-2">{selectedServiceData.name}</h2>
                <div className="flex items-center gap-4 text-sm text-muted mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {selectedServiceData.duration}
                  </span>
                  <span className="text-lg font-semibold text-text" suppressHydrationWarning>
                    {mounted ? fp(selectedServiceData.price) : `$${selectedServiceData.price}`}
                    <span className="text-xs text-muted font-normal ml-1">/{selectedServiceData.per}</span>
                  </span>
                </div>

                <p className="text-sm text-text mb-4">{selectedServiceData.description}</p>

                {/* What's Included */}
                <div className="mb-4">
                  <h3 className="font-heading text-base font-semibold mb-2">What's Included</h3>
                  <ul className="space-y-1">
                    {selectedServiceData.included.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                {selectedServiceData.requirements && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                    <p className="text-sm text-blue-900">{selectedServiceData.requirements}</p>
                  </div>
                )}

                {/* Booking Options */}
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Date (Optional)</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                        <input
                          type="date"
                          value={serviceDate}
                          onChange={(e) => setServiceDate(e.target.value)}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full pl-10 pr-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cta/20"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Time (Optional)</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                        <input
                          type="time"
                          value={serviceTime}
                          onChange={(e) => setServiceTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cta/20"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Quantity</label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setServiceQuantity(Math.max(1, serviceQuantity - 1))}
                        className="w-10 h-10 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-medium">{serviceQuantity}</span>
                      <button
                        onClick={() =>
                          setServiceQuantity(Math.min(selectedServiceData.maxQuantity, serviceQuantity + 1))
                        }
                        disabled={serviceQuantity >= selectedServiceData.maxQuantity}
                        className="w-10 h-10 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <span className="text-xs text-muted">Max: {selectedServiceData.maxQuantity}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Special Requests (Optional)</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted" />
                      <textarea
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Any special requirements or preferences..."
                        className="w-full pl-10 pr-3 py-2 border border-border-light rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cta/20"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(selectedServiceData.id, true)}
                  className="w-full bg-cta text-white py-3 rounded-full font-semibold hover:bg-cta-hover transition-colors"
                >
                  Add to Cart — {mounted ? fp(selectedServiceData.price * serviceQuantity) : `$${selectedServiceData.price * serviceQuantity}`}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Cart Sidebar */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setShowCart(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col"
            >
              <div className="p-4 border-b border-border-light flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold">Shopping Cart ({cartCount})</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-12 h-12 text-muted mx-auto mb-3" />
                    <p className="text-muted">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.serviceId} className="bg-bg rounded-lg p-3">
                        <div className="flex gap-3">
                          <img
                            src={item.image}
                            alt={item.serviceName}
                            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium mb-1 line-clamp-1">{item.serviceName}</h3>
                            <p className="text-xs text-muted mb-2">
                              {mounted ? fp(item.price) : `$${item.price}`} / {item.per}
                            </p>
                            {item.date && (
                              <p className="text-xs text-muted">
                                {new Date(item.date).toLocaleDateString()} {item.time && `at ${item.time}`}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.serviceId)}
                            className="text-muted hover:text-error flex-shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.serviceId, item.quantity - 1)}
                              className="w-7 h-7 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.serviceId, item.quantity + 1)}
                              className="w-7 h-7 rounded-full border border-border-light hover:border-cta transition-colors flex items-center justify-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold" suppressHydrationWarning>
                            {mounted ? fp(item.price * item.quantity) : `$${item.price * item.quantity}`}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-4 border-t border-border-light">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium">Total</span>
                    <span className="text-xl font-semibold" suppressHydrationWarning>
                      {mounted ? fp(cartTotal) : `$${cartTotal}`}
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-cta text-white py-3 rounded-full font-semibold hover:bg-cta-hover transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
      <div className="h-16 bg-text" />
    </div>
  );
}
