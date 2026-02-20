"use client";
import { motion } from "framer-motion";
import { packages } from "@/lib/mock-data";
import { Check, Users, Moon, ArrowRight, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text mb-4 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to rooms
        </Link>

        <div className="mb-6">
          <h1 className="font-heading text-2xl sm:text-3xl font-semibold">Stay Packages</h1>
          <p className="text-sm text-muted mt-1">Curated packages with rooms, meals, and experiences bundled at the best price.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {packages.map((pkg, i) => {
            const savings = pkg.originalPrice - pkg.price;
            const savingsPercent = Math.round((savings / pkg.originalPrice) * 100);
            return (
              <motion.div key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {pkg.badge && (
                    <div className="absolute top-3 left-3 bg-warning text-text text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" /> {pkg.badge}
                    </div>
                  )}
                  <div className="absolute bottom-3 left-4 text-white">
                    <h3 className="font-heading text-lg font-semibold">{pkg.name}</h3>
                    <p className="text-xs text-white/70">{pkg.tagline}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-muted mb-3">{pkg.description}</p>

                  <div className="flex flex-wrap gap-2 text-[10px] text-muted mb-3">
                    <span className="flex items-center gap-1"><Moon className="w-3 h-3" /> {pkg.nights} Nights</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Up to {pkg.maxGuests}</span>
                  </div>

                  {/* Includes */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {pkg.includes.map((item) => (
                      <span key={item} className="inline-flex items-center gap-0.5 text-[10px] bg-bg px-2 py-0.5 rounded-full text-cta font-medium">
                        <Check className="w-2.5 h-2.5" /> {item}
                      </span>
                    ))}
                  </div>

                  {/* Price + CTA */}
                  <div className="mt-auto flex items-end justify-between pt-3 border-t border-border-light">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-semibold">${pkg.price}</span>
                        <span className="text-xs text-muted line-through">${pkg.originalPrice}</span>
                        <span className="text-[10px] text-cta font-semibold bg-cta/10 px-1.5 py-0.5 rounded-full">{savingsPercent}% off</span>
                      </div>
                      <p className="text-[10px] text-muted">${pkg.perNight}/night · {pkg.nights} nights total</p>
                    </div>
                    <button className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors">
                      Book <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Footer />
      <div className="h-16 bg-text" />
    </div>
  );
}
