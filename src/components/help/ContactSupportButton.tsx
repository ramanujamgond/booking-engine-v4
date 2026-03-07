"use client";
import { Mail, ArrowUpRight } from "lucide-react";

interface ContactSupportButtonProps {
  className?: string;
}

export default function ContactSupportButton({ className = "" }: ContactSupportButtonProps) {
  const handleContact = () => {
    // In a real app, this would open a contact form or email client
    window.location.href = "mailto:support@grandhotelparadise.com";
  };

  return (
    <button
      onClick={handleContact}
      className={`group flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-full font-semibold hover:bg-[#1A1A1A] hover:text-white transition-all ${className}`}
    >
      <Mail className="w-5 h-5" />
      <span>Contact Support</span>
      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
    </button>
  );
}
