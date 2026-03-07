"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Bed, Building, Home, Save, Edit2 } from "lucide-react";
import Tag from "@/components/shared/Tag";

interface PreferencesPanelProps {
  initialPreferences: {
    roomType: string[];
    floorPreference: string;
    bedPreference: string;
    specialRequests: string;
  };
}

export default function PreferencesPanel({ initialPreferences }: PreferencesPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [isSaving, setIsSaving] = useState(false);

  const roomTypeOptions = ["Deluxe", "Suite", "Villa", "Bungalow"];
  const floorOptions = ["Ground Floor", "Mid Floor", "High Floor", "No Preference"];
  const bedOptions = ["King Bed", "Queen Bed", "Twin Beds", "No Preference"];

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setPreferences(initialPreferences);
    setIsEditing(false);
  };

  const toggleRoomType = (type: string) => {
    if (preferences.roomType.includes(type)) {
      setPreferences({
        ...preferences,
        roomType: preferences.roomType.filter((t) => t !== type),
      });
    } else {
      setPreferences({
        ...preferences,
        roomType: [...preferences.roomType, type],
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-white rounded-xl shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading text-xl font-semibold text-text">Guest Preferences</h2>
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

      <div className="space-y-5">
        {/* Room Type Preferences */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-3">
            <Home className="w-4 h-4 text-muted" />
            Preferred Room Types
          </label>
          {isEditing ? (
            <div className="flex flex-wrap gap-2">
              {roomTypeOptions.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleRoomType(type)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    preferences.roomType.includes(type)
                      ? "bg-cta text-white"
                      : "bg-bg text-text hover:bg-border-light"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {preferences.roomType.length > 0 ? (
                preferences.roomType.map((type) => <Tag key={type}>{type}</Tag>)
              ) : (
                <p className="text-sm text-muted">No preferences set</p>
              )}
            </div>
          )}
        </div>

        {/* Floor Preference */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-3">
            <Building className="w-4 h-4 text-muted" />
            Floor Preference
          </label>
          {isEditing ? (
            <select
              value={preferences.floorPreference}
              onChange={(e) =>
                setPreferences({ ...preferences, floorPreference: e.target.value })
              }
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            >
              {floorOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {preferences.floorPreference}
            </p>
          )}
        </div>

        {/* Bed Preference */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-3">
            <Bed className="w-4 h-4 text-muted" />
            Bed Preference
          </label>
          {isEditing ? (
            <select
              value={preferences.bedPreference}
              onChange={(e) =>
                setPreferences({ ...preferences, bedPreference: e.target.value })
              }
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            >
              {bedOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {preferences.bedPreference}
            </p>
          )}
        </div>

        {/* Special Requests */}
        <div>
          <label className="text-sm font-medium text-text mb-3 block">
            Special Requests
          </label>
          {isEditing ? (
            <textarea
              value={preferences.specialRequests}
              onChange={(e) =>
                setPreferences({ ...preferences, specialRequests: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors resize-none"
              placeholder="Any special requests or requirements..."
            />
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg min-h-[80px]">
              {preferences.specialRequests || "No special requests"}
            </p>
          )}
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
