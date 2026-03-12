"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Calendar, Bed, User, Mail, Phone, MessageSquare, ArrowRight, ArrowLeft } from "lucide-react";
import ProgressIndicator from "./ProgressIndicator";
import EventTypeSelector from "./EventTypeSelector";
import RoomRequirementsInput from "./RoomRequirementsInput";

interface RoomRequirement {
  type: string;
  count: number;
}

interface GroupBookingFormProps {
  onSubmit: (data: GroupBookingFormData) => void;
  onFormChange?: (data: GroupBookingFormData) => void;
}

export interface GroupBookingFormData {
  groupSize: number;
  checkIn: string;
  checkOut: string;
  roomsNeeded: number;
  roomRequirements: RoomRequirement[];
  eventType: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  specialRequests: string;
}

const stepLabels = ["Group Details", "Room Details", "Contact Info", "Review"];

export default function GroupBookingForm({ onSubmit, onFormChange }: GroupBookingFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<GroupBookingFormData>({
    groupSize: 0,
    checkIn: "",
    checkOut: "",
    roomsNeeded: 0,
    roomRequirements: [],
    eventType: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    specialRequests: "",
  });

  const updateFormData = (field: keyof GroupBookingFormData, value: any) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };
      // Notify parent of form changes
      if (onFormChange) {
        onFormChange(newData);
      }
      return newData;
    });
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.groupSize > 0 && formData.checkIn && formData.checkOut && formData.eventType;
      case 2:
        return formData.roomsNeeded > 0;
      case 3:
        return formData.contactName && formData.contactEmail && formData.contactPhone;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div>
      <ProgressIndicator
        currentStep={currentStep}
        totalSteps={4}
        stepLabels={stepLabels}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Step 1: Group Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-text">
                Tell us about your group
              </h2>

              {/* Group Size */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <Users className="w-4 h-4" />
                  Group Size
                </label>
                <input
                  type="number"
                  min="10"
                  max="500"
                  value={formData.groupSize || ""}
                  onChange={(e) => updateFormData("groupSize", parseInt(e.target.value) || 0)}
                  placeholder="Number of guests"
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
                <p className="text-xs text-muted mt-2">
                  Minimum 10 guests for group bookings
                </p>
              </div>

              {/* Event Type */}
              <EventTypeSelector
                selectedEventType={formData.eventType}
                onEventTypeChange={(value) => updateFormData("eventType", value)}
              />

              {/* Check-in Date */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <Calendar className="w-4 h-4" />
                  Check-in Date
                </label>
                <input
                  type="date"
                  value={formData.checkIn}
                  onChange={(e) => updateFormData("checkIn", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
              </div>

              {/* Check-out Date */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <Calendar className="w-4 h-4" />
                  Check-out Date
                </label>
                <input
                  type="date"
                  value={formData.checkOut}
                  onChange={(e) => updateFormData("checkOut", e.target.value)}
                  min={formData.checkIn || new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
              </div>
            </div>
          )}

          {/* Step 2: Room Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-text">
                Room requirements
              </h2>

              {/* Number of Rooms */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <Bed className="w-4 h-4" />
                  Total Number of Rooms
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.roomsNeeded || ""}
                  onChange={(e) => updateFormData("roomsNeeded", parseInt(e.target.value) || 0)}
                  placeholder="Number of rooms needed"
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
              </div>

              {/* Room Type Requirements */}
              <RoomRequirementsInput
                requirements={formData.roomRequirements}
                onRequirementsChange={(value) => updateFormData("roomRequirements", value)}
              />

              {/* Special Requests */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <MessageSquare className="w-4 h-4" />
                  Special Requests (Optional)
                </label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => updateFormData("specialRequests", e.target.value)}
                  placeholder="Any special requirements or requests for your group..."
                  rows={4}
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors resize-none"
                />
                <p className="text-xs text-muted mt-2">
                  e.g., dietary requirements, accessibility needs, event setup
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Contact Information */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-text">
                Contact information
              </h2>

              {/* Contact Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <User className="w-4 h-4" />
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.contactName}
                  onChange={(e) => updateFormData("contactName", e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
              </div>

              {/* Contact Email */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => updateFormData("contactEmail", e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
              </div>

              {/* Contact Phone */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text mb-2">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => updateFormData("contactPhone", e.target.value)}
                  placeholder="+1 555-0123"
                  className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                />
              </div>

              <div className="bg-[#FFE44D]/10 border border-[#FFE44D]/30 rounded-lg p-4">
                <p className="text-sm text-text">
                  We'll use this information to send you a personalized quote and answer any questions about your group booking.
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-text">
                Review your request
              </h2>

              <div className="bg-white border border-border-light rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted mb-1">Group Size</p>
                    <p className="text-sm font-medium text-text">{formData.groupSize} guests</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Event Type</p>
                    <p className="text-sm font-medium text-text">{formData.eventType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Check-in</p>
                    <p className="text-sm font-medium text-text">
                      {new Date(formData.checkIn).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Check-out</p>
                    <p className="text-sm font-medium text-text">
                      {new Date(formData.checkOut).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Rooms Needed</p>
                    <p className="text-sm font-medium text-text">{formData.roomsNeeded} rooms</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Contact</p>
                    <p className="text-sm font-medium text-text">{formData.contactName}</p>
                  </div>
                </div>

                {formData.specialRequests && (
                  <div className="pt-4 border-t border-border-light">
                    <p className="text-xs text-muted mb-1">Special Requests</p>
                    <p className="text-sm text-text">{formData.specialRequests}</p>
                  </div>
                )}
              </div>

              <div className="bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 rounded-lg p-4">
                <p className="text-sm text-text">
                  Our team will review your request and send you a personalized quote within 24 hours.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border-light">
        <button
          onClick={handleBack}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-text border border-border-light rounded-full hover:bg-bg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {currentStep < 4 ? (
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#2D6A4F] text-white rounded-full hover:bg-[#2D6A4F]/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#2D6A4F] text-white rounded-full hover:bg-[#2D6A4F]/90 transition-all"
          >
            Request Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
