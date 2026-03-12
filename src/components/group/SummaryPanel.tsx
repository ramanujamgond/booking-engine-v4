"use client";
import { motion } from "framer-motion";
import { Calendar, Users, Bed, Mail, Phone, User, FileText } from "lucide-react";

interface SummaryPanelProps {
  groupSize: number;
  checkIn: string;
  checkOut: string;
  roomsNeeded: number;
  eventType: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  specialRequests: string;
}

export default function SummaryPanel({
  groupSize,
  checkIn,
  checkOut,
  roomsNeeded,
  eventType,
  contactName,
  contactEmail,
  contactPhone,
  specialRequests,
}: SummaryPanelProps) {
  const formatDate = (dateString: string) => {
    if (!dateString) return "Not selected";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 0;
  };

  const nights = calculateNights();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-border-light p-6 sticky top-24"
    >
      <h3 className="font-heading text-lg font-semibold text-text mb-4">
        Booking Summary
      </h3>

      <div className="space-y-4">
        {/* Group Details */}
        <div className="pb-4 border-b border-border-light">
          <h4 className="text-xs font-semibold text-muted uppercase mb-3">
            Group Details
          </h4>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-text">
                  {groupSize > 0 ? `${groupSize} guests` : "Not specified"}
                </p>
              </div>
            </div>
            {eventType && (
              <div className="flex items-start gap-2">
                <FileText className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-text">{eventType}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dates */}
        <div className="pb-4 border-b border-border-light">
          <h4 className="text-xs font-semibold text-muted uppercase mb-3">
            Dates
          </h4>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-muted">Check-in</p>
                <p className="text-sm text-text">{formatDate(checkIn)}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-muted">Check-out</p>
                <p className="text-sm text-text">{formatDate(checkOut)}</p>
              </div>
            </div>
            {nights > 0 && (
              <p className="text-xs text-muted pl-6">
                {nights} {nights === 1 ? "night" : "nights"}
              </p>
            )}
          </div>
        </div>

        {/* Rooms */}
        {roomsNeeded > 0 && (
          <div className="pb-4 border-b border-border-light">
            <h4 className="text-xs font-semibold text-muted uppercase mb-3">
              Rooms
            </h4>
            <div className="flex items-start gap-2">
              <Bed className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-text">
                  {roomsNeeded} {roomsNeeded === 1 ? "room" : "rooms"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Contact Information */}
        {(contactName || contactEmail || contactPhone) && (
          <div className="pb-4 border-b border-border-light">
            <h4 className="text-xs font-semibold text-muted uppercase mb-3">
              Contact
            </h4>
            <div className="space-y-2">
              {contactName && (
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-text">{contactName}</p>
                </div>
              )}
              {contactEmail && (
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-text break-all">{contactEmail}</p>
                </div>
              )}
              {contactPhone && (
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-muted mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-text">{contactPhone}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Special Requests */}
        {specialRequests && (
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase mb-2">
              Special Requests
            </h4>
            <p className="text-sm text-text leading-relaxed">
              {specialRequests}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!groupSize &&
          !checkIn &&
          !checkOut &&
          !roomsNeeded &&
          !eventType &&
          !contactName &&
          !contactEmail &&
          !contactPhone &&
          !specialRequests && (
            <div className="text-center py-8">
              <p className="text-sm text-muted">
                Your booking details will appear here as you fill out the form
              </p>
            </div>
          )}
      </div>
    </motion.div>
  );
}
