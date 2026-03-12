"use client";
import { motion } from "framer-motion";
import { Gift, Calendar } from "lucide-react";
import Image from "next/image";

interface VoucherPreviewProps {
  amount: number;
  recipientName: string;
  senderName: string;
  message: string;
  validUntil: string;
  code: string;
}

export default function VoucherPreview({
  amount,
  recipientName,
  senderName,
  message,
  validUntil,
  code,
}: VoucherPreviewProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="sticky top-6">
      <h3 className="text-sm font-semibold text-text mb-3">Voucher Preview</h3>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-[#2D6A4F] to-[#1e4a37] rounded-2xl p-6 shadow-lg text-white overflow-hidden relative"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />

        {/* Header */}
        <div className="relative z-10 flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#FFE44D] flex items-center justify-center">
            <Gift className="w-5 h-5 text-[#1A1A1A]" />
          </div>
          <div>
            <p className="text-xs opacity-90">Gift Voucher</p>
            <p className="font-heading text-sm font-semibold">
              Grand Hotel Paradise
            </p>
          </div>
        </div>

        {/* Amount */}
        <div className="relative z-10 mb-6">
          <p className="text-sm opacity-90 mb-1">Value</p>
          <p className="font-heading text-5xl font-bold">
            {amount > 0 ? `$${amount}` : "$---"}
          </p>
        </div>

        {/* Recipient & Sender */}
        <div className="relative z-10 space-y-3 mb-6">
          <div>
            <p className="text-xs opacity-75 mb-1">To</p>
            <p className="font-semibold">
              {recipientName || "Recipient Name"}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-75 mb-1">From</p>
            <p className="font-semibold">{senderName || "Your Name"}</p>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="relative z-10 mb-6 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
            <p className="text-xs opacity-75 mb-2">Personal Message</p>
            <p className="text-sm leading-relaxed italic">
              "{message}"
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="relative z-10 pt-4 border-t border-white/20 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 opacity-75" />
              <span className="opacity-90">Valid until</span>
            </div>
            <span className="font-semibold">{formatDate(validUntil)}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="opacity-90">Voucher Code</span>
            <code className="font-mono font-semibold bg-white/10 px-2 py-1 rounded">
              {code}
            </code>
          </div>
        </div>
      </motion.div>

      {/* Info Note */}
      <div className="mt-4 p-4 bg-[#FFE44D]/10 border border-[#FFE44D]/30 rounded-lg">
        <p className="text-xs text-text">
          <span className="font-semibold">Note:</span> This is a preview. The
          final voucher will be sent to the recipient after payment.
        </p>
      </div>
    </div>
  );
}
