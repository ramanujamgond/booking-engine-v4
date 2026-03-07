"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, CheckCircle } from "lucide-react";
import GroupBookingForm, {
  GroupBookingFormData,
} from "@/components/group/GroupBookingForm";
import SummaryPanel from "@/components/group/SummaryPanel";

export default function GroupBookingPage() {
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

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormUpdate = (data: Partial<GroupBookingFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleSubmit = (data: GroupBookingFormData) => {
    setFormData(data);
    setIsSubmitted(true);
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-bg">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-sm p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#2D6A4F] mb-6"
              >
                <CheckCircle className="w-12 h-12 text-white" />
              </motion.div>

              <h1 className="font-heading text-3xl font-bold text-text mb-4">
                Request Submitted Successfully!
              </h1>

              <p className="text-lg text-muted mb-8">
                Thank you for your group booking request. Our team will review your
                requirements and send you a personalized quote within 24 hours.
              </p>

              <div className="bg-bg rounded-xl p-6 mb-8 text-left">
                <h3 className="font-heading text-lg font-semibold text-text mb-4">
                  What happens next?
                </h3>
                <div className="space-y-3 text-sm text-text">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFE44D] flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <p>
                      Our group booking specialist will review your request and check
                      availability
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFE44D] flex items-center justify-center text-xs font-bold">
                      2
                    </span>
                    <p>
                      You'll receive a personalized quote via email with room options
                      and pricing
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFE44D] flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                    <p>
                      Once approved, we'll send a booking confirmation and payment
                      details
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 rounded-lg p-4 mb-6">
                <p className="text-sm text-text">
                  <strong>Reference Number:</strong> GRQ-2026-
                  {Math.floor(Math.random() * 99999)
                    .toString()
                    .padStart(5, "0")}
                </p>
                <p className="text-xs text-muted mt-2">
                  Please save this reference number for your records
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 text-sm font-semibold border border-border-light rounded-full hover:bg-bg transition-all"
                >
                  Submit Another Request
                </button>
                <a
                  href="/"
                  className="px-6 py-3 text-sm font-semibold bg-[#2D6A4F] text-white rounded-full hover:bg-[#2D6A4F]/90 transition-all inline-flex items-center justify-center gap-2"
                >
                  Return to Home
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#FFE44D] mb-4">
              <Users className="w-8 h-8 text-[#1A1A1A]" />
            </div>
            <h1 className="font-heading text-4xl font-bold text-text mb-2">
              Group Booking Request
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Planning an event? Let us help you create an unforgettable experience
              for your group.
            </p>
          </motion.div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Form (2/3 width) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8">
                <GroupBookingForm
                  onSubmit={handleSubmit}
                  onFormChange={handleFormUpdate}
                />
              </div>
            </motion.div>

            {/* Right Column: Summary Sidebar (1/3 width) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <SummaryPanel
                groupSize={formData.groupSize}
                checkIn={formData.checkIn}
                checkOut={formData.checkOut}
                roomsNeeded={formData.roomsNeeded}
                eventType={formData.eventType}
                contactName={formData.contactName}
                contactEmail={formData.contactEmail}
                contactPhone={formData.contactPhone}
                specialRequests={formData.specialRequests}
              />
            </motion.div>
          </div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="mt-8 bg-white rounded-2xl shadow-sm p-6"
          >
            <h3 className="font-heading text-lg font-semibold text-text mb-4">
              Why Book with Us?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-text mb-2">
                  Dedicated Event Coordinator
                </h4>
                <p className="text-sm text-muted">
                  A personal coordinator will handle all details of your group
                  booking from start to finish.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-2">
                  Flexible Group Rates
                </h4>
                <p className="text-sm text-muted">
                  Enjoy special pricing and packages tailored to your group size and
                  event type.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-2">
                  Customizable Experiences
                </h4>
                <p className="text-sm text-muted">
                  From catering to activities, we'll customize every aspect to match
                  your vision.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
