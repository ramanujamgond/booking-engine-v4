"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, User, Phone, Save, Edit2 } from "lucide-react";

interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

interface EmergencyContactPanelProps {
  initialContact: EmergencyContact;
}

export default function EmergencyContactPanel({ initialContact }: EmergencyContactPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [contact, setContact] = useState(initialContact);
  const [isSaving, setIsSaving] = useState(false);

  const relationships = [
    "Spouse",
    "Parent",
    "Sibling",
    "Child",
    "Friend",
    "Partner",
    "Other",
  ];

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setContact(initialContact);
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-error" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-text">Emergency Contact</h2>
            <p className="text-xs text-muted mt-1">Person to contact in case of emergency</p>
          </div>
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
        {/* Name Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <User className="w-4 h-4 text-muted" />
            Full Name
          </label>
          {isEditing ? (
            <input
              type="text"
              value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
              placeholder="Enter emergency contact name"
            />
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {contact.name || "Not set"}
            </p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <Phone className="w-4 h-4 text-muted" />
            Phone Number
          </label>
          {isEditing ? (
            <input
              type="tel"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
              placeholder="Enter phone number"
            />
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {contact.phone || "Not set"}
            </p>
          )}
        </div>

        {/* Relationship Field */}
        <div>
          <label className="text-sm font-medium text-text mb-2 block">
            Relationship
          </label>
          {isEditing ? (
            <select
              value={contact.relationship}
              onChange={(e) => setContact({ ...contact, relationship: e.target.value })}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            >
              <option value="">Select relationship</option>
              {relationships.map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {contact.relationship || "Not set"}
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
            {isSaving ? "Saving..." : "Save Contact"}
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

      {/* Info Notice */}
      <div className="mt-5 p-3 bg-accent/10 rounded-lg">
        <p className="text-xs text-muted">
          This information will only be used in case of emergency during your stay.
        </p>
      </div>
    </motion.div>
  );
}
