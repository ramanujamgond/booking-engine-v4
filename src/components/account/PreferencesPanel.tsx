"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bed, Building, Home, Save, Edit2, ChevronDown, ChevronUp, Eye, Utensils, Accessibility, Sparkles, Globe, RotateCcw, Check, Info } from "lucide-react";
import Tag from "@/components/shared/Tag";

interface PreferencesPanelProps {
  initialPreferences: {
    roomType: string[];
    floorPreference: string;
    bedPreference: string;
    viewPreference: string[];
    dietaryRestrictions: string[];
    mealPlanPreference: string;
    accessibilityNeeds: string[];
    amenityPreferences: string[];
    languagePreference: string;
    currencyPreference: string;
    timezonePreference: string;
    specialRequests: string;
  };
  confidenceScores?: {
    roomType: number;
    floor: number;
    bed: number;
    view: number;
  };
}

export default function PreferencesPanel({ initialPreferences, confidenceScores }: PreferencesPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    room: true,
    dining: false,
    accessibility: false,
    amenities: false,
    regional: false,
  });

  const roomTypeOptions = ["Deluxe", "Suite", "Villa", "Bungalow", "Ocean View"];
  const floorOptions = ["Ground Floor", "Mid Floor", "High Floor", "No Preference"];
  const bedOptions = ["King Bed", "Queen Bed", "Twin Beds", "No Preference"];
  const viewOptions = ["Ocean View", "Garden View", "City View", "Pool View"];
  const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-Free", "Halal", "Kosher", "Dairy-Free", "Nut Allergy"];
  const mealPlanOptions = ["Room Only", "Breakfast", "Half Board", "Full Board", "All Inclusive"];
  const accessibilityOptions = ["Wheelchair Access", "Hearing Assistance", "Visual Assistance", "Mobility Support", "Service Animal"];
  const amenityOptions = ["High-Speed WiFi", "Mini Bar", "Spa Access", "Butler Service", "Airport Transfer", "Late Checkout"];
  const languageOptions = ["English", "Spanish", "French", "German", "Chinese", "Japanese", "Arabic"];
  const currencyOptions = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD"];
  const timezoneOptions = ["UTC-5 (EST)", "UTC+0 (GMT)", "UTC+1 (CET)", "UTC+8 (SGT)", "UTC+9 (JST)"];

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleCancel = () => {
    setPreferences(initialPreferences);
    setIsEditing(false);
  };

  const handleReset = () => {
    const defaultPrefs = {
      roomType: [],
      floorPreference: "No Preference",
      bedPreference: "No Preference",
      viewPreference: [],
      dietaryRestrictions: [],
      mealPlanPreference: "Room Only",
      accessibilityNeeds: [],
      amenityPreferences: [],
      languagePreference: "English",
      currencyPreference: "USD",
      timezonePreference: "UTC+0 (GMT)",
      specialRequests: "",
    };
    setPreferences(defaultPrefs);
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections({ ...expandedSections, [section]: !expandedSections[section] });
  };

  const toggleMultiSelect = (field: keyof typeof preferences, value: string) => {
    const currentValues = preferences[field] as string[];
    if (currentValues.includes(value)) {
      setPreferences({
        ...preferences,
        [field]: currentValues.filter((v) => v !== value),
      });
    } else {
      setPreferences({
        ...preferences,
        [field]: [...currentValues, value],
      });
    }
  };

  const getConfidenceBadge = (score: number) => {
    if (score >= 80) return { label: "High Confidence", color: "bg-green-100 text-green-700" };
    if (score >= 50) return { label: "Medium", color: "bg-yellow-100 text-yellow-700" };
    return { label: "Low", color: "bg-gray-100 text-gray-600" };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-white rounded-xl shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading text-xl font-semibold text-text">Guest Preferences & Personalization</h2>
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

      {/* Info Box */}
      <div className="mb-5 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900">
          <p className="font-medium mb-1">How preferences work</p>
          <p className="text-blue-700">We use your preferences to personalize room recommendations and search results. Confidence scores show how well we understand your preferences based on past bookings.</p>
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2"
          >
            <Check className="w-5 h-5 text-green-600" />
            <p className="text-sm font-medium text-green-900">Preferences saved successfully!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {/* Room Preferences Section */}
        <div className="border border-border-light rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("room")}
            className="w-full flex items-center justify-between p-4 bg-bg hover:bg-border-light transition-colors"
          >
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-muted" />
              <span className="font-medium text-text">Room Preferences</span>
            </div>
            {expandedSections.room ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
          </button>
          <AnimatePresence>
            {expandedSections.room && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-4 border-t border-border-light">
                  {/* Room Type */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <label className="text-sm font-medium text-text">Preferred Room Types</label>
                      {confidenceScores?.roomType && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getConfidenceBadge(confidenceScores.roomType).color}`}>
                          {getConfidenceBadge(confidenceScores.roomType).label}
                        </span>
                      )}
                    </div>
                    {isEditing ? (
                      <div className="flex flex-wrap gap-2">
                        {roomTypeOptions.map((type) => (
                          <button
                            key={type}
                            onClick={() => toggleMultiSelect("roomType", type)}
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
                    <div className="flex items-center gap-2 mb-3">
                      <label className="text-sm font-medium text-text flex items-center gap-2">
                        <Building className="w-4 h-4 text-muted" />
                        Floor Preference
                      </label>
                      {confidenceScores?.floor && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getConfidenceBadge(confidenceScores.floor).color}`}>
                          {getConfidenceBadge(confidenceScores.floor).label}
                        </span>
                      )}
                    </div>
                    {isEditing ? (
                      <select
                        value={preferences.floorPreference}
                        onChange={(e) => setPreferences({ ...preferences, floorPreference: e.target.value })}
                        className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      >
                        {floorOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{preferences.floorPreference}</p>
                    )}
                  </div>

                  {/* Bed Preference */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <label className="text-sm font-medium text-text flex items-center gap-2">
                        <Bed className="w-4 h-4 text-muted" />
                        Bed Preference
                      </label>
                      {confidenceScores?.bed && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getConfidenceBadge(confidenceScores.bed).color}`}>
                          {getConfidenceBadge(confidenceScores.bed).label}
                        </span>
                      )}
                    </div>
                    {isEditing ? (
                      <select
                        value={preferences.bedPreference}
                        onChange={(e) => setPreferences({ ...preferences, bedPreference: e.target.value })}
                        className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      >
                        {bedOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{preferences.bedPreference}</p>
                    )}
                  </div>

                  {/* View Preference */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <label className="text-sm font-medium text-text flex items-center gap-2">
                        <Eye className="w-4 h-4 text-muted" />
                        View Preference
                      </label>
                      {confidenceScores?.view && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getConfidenceBadge(confidenceScores.view).color}`}>
                          {getConfidenceBadge(confidenceScores.view).label}
                        </span>
                      )}
                    </div>
                    {isEditing ? (
                      <div className="flex flex-wrap gap-2">
                        {viewOptions.map((view) => (
                          <button
                            key={view}
                            onClick={() => toggleMultiSelect("viewPreference", view)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                              preferences.viewPreference.includes(view)
                                ? "bg-cta text-white"
                                : "bg-bg text-text hover:bg-border-light"
                            }`}
                          >
                            {view}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {preferences.viewPreference.length > 0 ? (
                          preferences.viewPreference.map((view) => <Tag key={view}>{view}</Tag>)
                        ) : (
                          <p className="text-sm text-muted">No preferences set</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dining Preferences Section */}
        <div className="border border-border-light rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("dining")}
            className="w-full flex items-center justify-between p-4 bg-bg hover:bg-border-light transition-colors"
          >
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-muted" />
              <span className="font-medium text-text">Dining Preferences</span>
            </div>
            {expandedSections.dining ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
          </button>
          <AnimatePresence>
            {expandedSections.dining && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-4 border-t border-border-light">
                  {/* Dietary Restrictions */}
                  <div>
                    <label className="text-sm font-medium text-text mb-3 block">Dietary Restrictions</label>
                    {isEditing ? (
                      <div className="flex flex-wrap gap-2">
                        {dietaryOptions.map((diet) => (
                          <button
                            key={diet}
                            onClick={() => toggleMultiSelect("dietaryRestrictions", diet)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                              preferences.dietaryRestrictions.includes(diet)
                                ? "bg-cta text-white"
                                : "bg-bg text-text hover:bg-border-light"
                            }`}
                          >
                            {diet}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {preferences.dietaryRestrictions.length > 0 ? (
                          preferences.dietaryRestrictions.map((diet) => <Tag key={diet}>{diet}</Tag>)
                        ) : (
                          <p className="text-sm text-muted">No restrictions</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Meal Plan Preference */}
                  <div>
                    <label className="text-sm font-medium text-text mb-3 block">Meal Plan Preference</label>
                    {isEditing ? (
                      <select
                        value={preferences.mealPlanPreference}
                        onChange={(e) => setPreferences({ ...preferences, mealPlanPreference: e.target.value })}
                        className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      >
                        {mealPlanOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{preferences.mealPlanPreference}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessibility Needs Section */}
        <div className="border border-border-light rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("accessibility")}
            className="w-full flex items-center justify-between p-4 bg-bg hover:bg-border-light transition-colors"
          >
            <div className="flex items-center gap-2">
              <Accessibility className="w-5 h-5 text-muted" />
              <span className="font-medium text-text">Accessibility Needs</span>
            </div>
            {expandedSections.accessibility ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
          </button>
          <AnimatePresence>
            {expandedSections.accessibility && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4">
                  {isEditing ? (
                    <div className="flex flex-wrap gap-2">
                      {accessibilityOptions.map((need) => (
                        <button
                          key={need}
                          onClick={() => toggleMultiSelect("accessibilityNeeds", need)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                            preferences.accessibilityNeeds.includes(need)
                              ? "bg-cta text-white"
                              : "bg-bg text-text hover:bg-border-light"
                          }`}
                        >
                          {need}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {preferences.accessibilityNeeds.length > 0 ? (
                        preferences.accessibilityNeeds.map((need) => <Tag key={need}>{need}</Tag>)
                      ) : (
                        <p className="text-sm text-muted">No accessibility needs specified</p>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Amenity Preferences Section */}
        <div className="border border-border-light rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("amenities")}
            className="w-full flex items-center justify-between p-4 bg-bg hover:bg-border-light transition-colors"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-muted" />
              <span className="font-medium text-text">Amenity Preferences</span>
            </div>
            {expandedSections.amenities ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
          </button>
          <AnimatePresence>
            {expandedSections.amenities && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4">
                  {isEditing ? (
                    <div className="flex flex-wrap gap-2">
                      {amenityOptions.map((amenity) => (
                        <button
                          key={amenity}
                          onClick={() => toggleMultiSelect("amenityPreferences", amenity)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                            preferences.amenityPreferences.includes(amenity)
                              ? "bg-cta text-white"
                              : "bg-bg text-text hover:bg-border-light"
                          }`}
                        >
                          {amenity}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {preferences.amenityPreferences.length > 0 ? (
                        preferences.amenityPreferences.map((amenity) => <Tag key={amenity}>{amenity}</Tag>)
                      ) : (
                        <p className="text-sm text-muted">No amenity preferences set</p>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Regional Preferences Section */}
        <div className="border border-border-light rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("regional")}
            className="w-full flex items-center justify-between p-4 bg-bg hover:bg-border-light transition-colors"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-muted" />
              <span className="font-medium text-text">Regional Preferences</span>
            </div>
            {expandedSections.regional ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
          </button>
          <AnimatePresence>
            {expandedSections.regional && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-4 border-t border-border-light">
                  {/* Language */}
                  <div>
                    <label className="text-sm font-medium text-text mb-3 block">Preferred Language</label>
                    {isEditing ? (
                      <select
                        value={preferences.languagePreference}
                        onChange={(e) => setPreferences({ ...preferences, languagePreference: e.target.value })}
                        className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      >
                        {languageOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{preferences.languagePreference}</p>
                    )}
                  </div>

                  {/* Currency */}
                  <div>
                    <label className="text-sm font-medium text-text mb-3 block">Preferred Currency</label>
                    {isEditing ? (
                      <select
                        value={preferences.currencyPreference}
                        onChange={(e) => setPreferences({ ...preferences, currencyPreference: e.target.value })}
                        className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      >
                        {currencyOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{preferences.currencyPreference}</p>
                    )}
                  </div>

                  {/* Timezone */}
                  <div>
                    <label className="text-sm font-medium text-text mb-3 block">Preferred Timezone</label>
                    {isEditing ? (
                      <select
                        value={preferences.timezonePreference}
                        onChange={(e) => setPreferences({ ...preferences, timezonePreference: e.target.value })}
                        className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      >
                        {timezoneOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{preferences.timezonePreference}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Special Requests */}
        <div className="border border-border-light rounded-lg p-4">
          <label className="text-sm font-medium text-text mb-3 block">Special Requests</label>
          {isEditing ? (
            <textarea
              value={preferences.specialRequests}
              onChange={(e) => setPreferences({ ...preferences, specialRequests: e.target.value })}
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
        <div className="flex flex-wrap gap-3 mt-5 pt-5 border-t border-border-light">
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
          <button
            onClick={handleReset}
            disabled={isSaving}
            className="flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-full border border-border-light text-text hover:bg-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to Defaults
          </button>
        </div>
      )}

      {!isEditing && (
        <div className="mt-5 pt-5 border-t border-border-light">
          <button className="text-sm font-semibold px-5 py-2.5 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors">
            Apply to Current Search
          </button>
        </div>
      )}
    </motion.div>
  );
}
