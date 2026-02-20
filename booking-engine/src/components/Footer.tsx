"use client";
import { Lock, CreditCard, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {/* Trust signals + payment */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-4 text-[11px] text-white/50">
          <span className="flex items-center gap-1.5"><Lock className="w-3 h-3 text-cta" /> SSL Encrypted</span>
          <span className="flex items-center gap-1.5"><Shield className="w-3 h-3 text-cta" /> Best Rate Guarantee</span>
          <span className="flex items-center gap-1.5"><CreditCard className="w-3 h-3 text-cta" /> PCI Compliant</span>
          <div className="flex gap-1.5">
            {["Visa", "MC", "Amex", "PayPal"].map((c) => (
              <span key={c} className="bg-white/10 rounded px-1.5 py-0.5 text-[9px] font-medium">{c}</span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/35">
          <p>© 2026 Grand Hotel Paradise</p>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cancellation Policy</a>
          </div>
          <p>Powered by <span className="text-white/50 font-medium">Hotelkite</span></p>
        </div>
      </div>
    </footer>
  );
}
