"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Phone, Save, Edit2, Bell } from "lucide-react";

interface ContactPreferencesPanelProps {
  initialPreferences: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    whatsappNotifications: boolean;
    marketingCommunications: boolean;
  };
}

export default function ContactPreferencesPanel({ initialPreferences }: ContactPreferencesPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setPreferences(initialPreferences);
    setIsEditing(false);
  };

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences({ ...preferences, [key]: !preferences[key] });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-heading text-xl font-semibold text-text">Contact Preferences</h2>
          <p className="text-xs text-muted mt-1">Manage how we communicate with you</p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-bg text-text hover:bg-border-light transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
            Edit
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Email Notifications */}
        <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <Mail className="w-5 h-5 text-cta" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">Email Notifications</p>
              <p className="text-xs text-muted">Booking confirmations and updates</p>
            </div>
          </div>
          <button
            onClick={() => isEditing && togglePreference('emailNotifications')}
            disabled={!isEditing}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              preferences.emailNotifications ? 'bg-cta' : 'bg-border-light'
            } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                preferences.emailNotifications ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* SMS Notifications */}
        <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-cta" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">SMS Notifications</p>
              <p className="text-xs text-muted">Important booking alerts via SMS</p>
            </div>
          </div>
          <button
            onClick={() => isEditing && togglePreference('smsNotifications')}
            disabled={!isEditing}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              preferences.smsNotifications ? 'bg-cta' : 'bg-border-light'
            } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                preferences.smsNotifications ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* WhatsApp Notifications */}
        <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <Phone className="w-5 h-5 text-cta" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">WhatsApp Notifications</p>
              <p className="text-xs text-muted">Quick updates via WhatsApp</p>
            </div>
          </div>
          <button
            onClick={() => isEditing && togglePreference('whatsappNotifications')}
            disabled={!isEditing}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              preferences.whatsappNotifications ? 'bg-cta' : 'bg-border-light'
            } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                preferences.whatsappNotifications ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Marketing Communications */}
        <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <Bell className="w-5 h-5 text-cta" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">Marketing Communications</p>
              <p className="text-xs text-muted">Special offers and promotions</p>
            </div>
          </div>
          <button
            onClick={() => isEditing && togglePreference('marketingCommunications')}
            disabled={!isEditing}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              preferences.marketingCommunications ? 'bg-cta' : 'bg-border-light'
            } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                preferences.marketingCommunications ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      {isEditing && (
        <div className="flex gap-3 mt-5 pt-5 border-t border-border-light">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save Preferences"}
          </button>
          <button
            onClick={handleCancel}
            disabled={isSaving}
            className="text-sm font-semibold px-5 py-2.5 rounded-full bg-bg text-text hover:bg-border-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
        </div>
      )}
    </motion.div>
  );
}
