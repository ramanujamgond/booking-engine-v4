"use client";
import { motion } from "framer-motion";
import { Calendar, User, Settings, LogOut, Bell, MapPin, AlertCircle, Shield } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

interface AccountSidebarProps {
  activeTab: "bookings" | "profile" | "preferences" | "contact" | "addresses" | "emergency" | "security";
  onTabChange: (tab: "bookings" | "profile" | "preferences" | "contact" | "addresses" | "emergency" | "security") => void;
}

export default function AccountSidebar({ activeTab, onTabChange }: AccountSidebarProps) {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Force immediate navigation to home page
    window.location.replace("/");
  };

  const tabs = [
    { id: "bookings" as const, label: "My Bookings", icon: Calendar },
    { id: "profile" as const, label: "Profile", icon: User },
    { id: "preferences" as const, label: "Preferences", icon: Settings },
    { id: "contact" as const, label: "Contact Preferences", icon: Bell },
    { id: "addresses" as const, label: "Saved Addresses", icon: MapPin },
    { id: "emergency" as const, label: "Emergency Contact", icon: AlertCircle },
    { id: "security" as const, label: "Security & Privacy", icon: Shield },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm p-4"
    >
      <nav className="space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-cta text-white"
                  : "text-text hover:bg-bg"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-6 pt-6 border-t border-border-light">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-error hover:bg-error/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </motion.div>
  );
}
