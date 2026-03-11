"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Save, Edit2, Camera, Calendar, Globe, Users } from "lucide-react";

interface ProfileEditorProps {
  initialData: {
    name: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    gender?: string;
    nationality?: string;
    profilePhoto?: string;
  };
}

export default function ProfileEditor({ initialData }: ProfileEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [profilePhotoPreview, setProfilePhotoPreview] = useState(initialData.profilePhoto || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const genderOptions = ["Male", "Female", "Other", "Prefer not to say"];
  const countries = [
    "United States", "United Kingdom", "Canada", "Australia", "India", 
    "Germany", "France", "Spain", "Italy", "Japan", "China", "Brazil",
    "Mexico", "South Africa", "Singapore", "UAE", "Other"
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Phone validation
    const phoneRegex = /^\+?[\d\s-()]+$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Date of birth validation
    if (formData.dateOfBirth) {
      const dob = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - dob.getFullYear();
      if (age < 18 || age > 120) {
        newErrors.dateOfBirth = "You must be between 18 and 120 years old";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, photo: "File size must be less than 5MB" });
        return;
      }

      // Validate file type
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setErrors({ ...errors, photo: "Only JPG, PNG, and WebP files are allowed" });
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhotoPreview(reader.result as string);
        setFormData({ ...formData, profilePhoto: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const calculateProfileCompletion = () => {
    const fields = ["name", "email", "phone", "dateOfBirth", "gender", "nationality", "profilePhoto"];
    const completed = fields.filter((field) => formData[field as keyof typeof formData]).length;
    return Math.round((completed / fields.length) * 100);
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(initialData);
    setProfilePhotoPreview(initialData.profilePhoto || "");
    setErrors({});
    setIsEditing(false);
  };

  const completion = calculateProfileCompletion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading text-xl font-semibold text-text">Profile Information</h2>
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

      {/* Profile Completion */}
      <div className="mb-5 p-4 bg-bg rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text">Profile Completion</span>
          <span className="text-sm font-semibold text-cta">{completion}%</span>
        </div>
        <div className="w-full h-2 bg-border-light rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completion}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-cta"
          />
        </div>
      </div>

      {/* Profile Photo */}
      <div className="mb-5">
        <label className="text-sm font-medium text-text mb-3 block">Profile Photo</label>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-bg border-2 border-border-light">
              {profilePhotoPreview ? (
                <img src={profilePhotoPreview} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-8 h-8 text-muted" />
                </div>
              )}
            </div>
            {isEditing && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-cta text-white flex items-center justify-center hover:bg-cta-hover transition-colors"
              >
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>
          {isEditing && (
            <div>
              <p className="text-xs text-muted mb-1">JPG, PNG or WebP. Max size 5MB.</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-medium text-cta hover:underline"
              >
                Upload new photo
              </button>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>
        {errors.photo && <p className="text-xs text-error mt-2">{errors.photo}</p>}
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
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
              placeholder="Enter your full name"
            />
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{formData.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <Mail className="w-4 h-4 text-muted" />
            Email Address
          </label>
          {isEditing ? (
            <>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 transition-colors ${
                  errors.email ? "border-error" : "border-border-light focus:border-cta"
                }`}
                placeholder="Enter your email"
              />
              {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
            </>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{formData.email}</p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <Phone className="w-4 h-4 text-muted" />
            Phone Number
          </label>
          {isEditing ? (
            <>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 transition-colors ${
                  errors.phone ? "border-error" : "border-border-light focus:border-cta"
                }`}
                placeholder="Enter your phone number"
              />
              {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
            </>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">{formData.phone}</p>
          )}
        </div>

        {/* Date of Birth Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <Calendar className="w-4 h-4 text-muted" />
            Date of Birth
          </label>
          {isEditing ? (
            <>
              <input
                type="date"
                value={formData.dateOfBirth || ""}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 transition-colors ${
                  errors.dateOfBirth ? "border-error" : "border-border-light focus:border-cta"
                }`}
              />
              {errors.dateOfBirth && <p className="text-xs text-error mt-1">{errors.dateOfBirth}</p>}
            </>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {formData.dateOfBirth ? new Date(formData.dateOfBirth).toLocaleDateString() : "Not set"}
            </p>
          )}
        </div>

        {/* Gender Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <Users className="w-4 h-4 text-muted" />
            Gender
          </label>
          {isEditing ? (
            <select
              value={formData.gender || ""}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            >
              <option value="">Select gender</option>
              {genderOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {formData.gender || "Not set"}
            </p>
          )}
        </div>

        {/* Nationality Field */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
            <Globe className="w-4 h-4 text-muted" />
            Nationality
          </label>
          {isEditing ? (
            <select
              value={formData.nationality || ""}
              onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
              className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
            >
              <option value="">Select nationality</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-text px-4 py-2 bg-bg rounded-lg">
              {formData.nationality || "Not set"}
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
            {isSaving ? "Saving..." : "Save Changes"}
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

      {/* Success Message */}
      {!isEditing && isSaving === false && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-success/10 border border-success/30 rounded-lg"
        >
          <p className="text-sm text-success font-medium">Profile updated successfully!</p>
        </motion.div>
      )}
    </motion.div>
  );
}
