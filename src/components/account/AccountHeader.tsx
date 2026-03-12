"use client";
import { motion } from "framer-motion";

interface AccountHeaderProps {
  guestName: string;
}

export default function AccountHeader({ guestName }: AccountHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8"
    >
      <h1 className="font-heading text-3xl md:text-4xl font-semibold text-text mb-2">
        Welcome back, {guestName}
      </h1>
      <p className="text-muted text-sm md:text-base">
        Manage your bookings, profile, and preferences
      </p>
    </motion.div>
  );
}
