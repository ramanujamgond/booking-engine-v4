"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowRight, Shield, Lock, User, Mail, Image as ImageIcon, AlertCircle } from "lucide-react";
import Link from "next/link";

type Step = "select" | "oauth" | "permissions" | "linking" | "success";

export default function SocialLoginDemoPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("select");
  const [selectedProvider, setSelectedProvider] = useState<"google" | "facebook" | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProviderSelect = async (provider: "google" | "facebook") => {
    setSelectedProvider(provider);
    setIsProcessing(true);
    setCurrentStep("oauth");

    // Simulate OAuth redirect
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setCurrentStep("permissions");
    setIsProcessing(false);
  };

  const handlePermissionsAccept = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setCurrentStep("linking");

    // Simulate account linking
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setCurrentStep("success");
    setIsProcessing(false);

    // Redirect to account after success
    setTimeout(() => {
      router.push("/account");
    }, 2000);
  };

  const mockUserData = {
    google: {
      name: "John Anderson",
      email: "john.anderson@gmail.com",
      photo: "https://ui-avatars.com/api/?name=John+Anderson&background=0D8ABC&color=fff",
    },
    facebook: {
      name: "John Anderson",
      email: "john.anderson@facebook.com",
      photo: "https://ui-avatars.com/api/?name=John+Anderson&background=1877F2&color=fff",
    },
  };

  const userData = selectedProvider ? mockUserData[selectedProvider] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-white to-bg py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/login" className="inline-block mb-4">
            <button className="text-sm text-muted hover:text-text transition-colors">
              ← Back to Login
            </button>
          </Link>
          <h1 className="font-heading text-3xl font-bold text-text mb-2">
            Social Login Demo
          </h1>
          <p className="text-sm text-muted">
            See how OAuth authentication works step-by-step
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2">
            {[
              { id: "select", label: "Select Provider" },
              { id: "oauth", label: "OAuth Redirect" },
              { id: "permissions", label: "Permissions" },
              { id: "linking", label: "Account Linking" },
              { id: "success", label: "Success" },
            ].map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold transition-colors ${
                    currentStep === step.id
                      ? "bg-cta text-white"
                      : ["select", "oauth", "permissions", "linking"].indexOf(currentStep) >
                        ["select", "oauth", "permissions", "linking"].indexOf(step.id)
                      ? "bg-green-500 text-white"
                      : "bg-border-light text-muted"
                  }`}
                >
                  {["select", "oauth", "permissions", "linking"].indexOf(currentStep) >
                  ["select", "oauth", "permissions", "linking"].indexOf(step.id) ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < 4 && (
                  <div
                    className={`w-12 h-0.5 mx-1 transition-colors ${
                      ["select", "oauth", "permissions", "linking"].indexOf(currentStep) >
                      ["select", "oauth", "permissions", "linking"].indexOf(step.id)
                        ? "bg-green-500"
                        : "bg-border-light"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 mt-2">
            {[
              { id: "select", label: "Select" },
              { id: "oauth", label: "OAuth" },
              { id: "permissions", label: "Permissions" },
              { id: "linking", label: "Linking" },
              { id: "success", label: "Success" },
            ].map((step, index) => (
              <div key={step.id} className="flex items-center">
                <span className="text-xs text-muted w-20 text-center">{step.label}</span>
                {index < 4 && <div className="w-12" />}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {/* Step 1: Select Provider */}
          {currentStep === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="font-heading text-xl font-semibold text-text mb-4">
                Choose Your Login Method
              </h2>
              <p className="text-sm text-muted mb-6">
                Select a social provider to continue with OAuth authentication
              </p>

              <div className="space-y-4">
                <button
                  onClick={() => handleProviderSelect("google")}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-border-light hover:border-cta hover:bg-cta/5 transition-all disabled:opacity-50"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-text">Continue with Google</div>
                    <div className="text-xs text-muted">Fast and secure OAuth 2.0</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted" />
                </button>

                <button
                  onClick={() => handleProviderSelect("facebook")}
                  disabled={isProcessing}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-border-light hover:border-[#1877F2] hover:bg-[#1877F2]/5 transition-all disabled:opacity-50"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-text">Continue with Facebook</div>
                    <div className="text-xs text-muted">Connect with your Facebook account</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: OAuth Redirect */}
          {currentStep === "oauth" && (
            <motion.div
              key="oauth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="w-16 h-16 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-cta animate-pulse" />
              </div>
              <h2 className="font-heading text-xl font-semibold text-text mb-2">
                Redirecting to {selectedProvider === "google" ? "Google" : "Facebook"}
              </h2>
              <p className="text-sm text-muted mb-6">
                You'll be redirected to {selectedProvider === "google" ? "Google" : "Facebook"}'s secure login page...
              </p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-cta rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-cta rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-cta rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </motion.div>
          )}

          {/* Step 3: Permissions */}
          {currentStep === "permissions" && userData && (
            <motion.div
              key="permissions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border-light">
                <img
                  src={userData.photo}
                  alt={userData.name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h2 className="font-heading text-xl font-semibold text-text">
                    {userData.name}
                  </h2>
                  <p className="text-sm text-muted">{userData.email}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-text mb-4">
                  Grand Hotel Paradise wants to:
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: Mail, label: "Access your email address", required: true },
                    { icon: User, label: "Access your basic profile info", required: true },
                    { icon: ImageIcon, label: "Access your profile photo", required: false },
                  ].map((permission, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-bg rounded-lg">
                      <permission.icon className="w-5 h-5 text-cta flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-text">{permission.label}</div>
                        {permission.required && (
                          <div className="text-xs text-muted mt-0.5">Required</div>
                        )}
                      </div>
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium mb-1">Your data is secure</p>
                  <p className="text-blue-700">
                    We only use this information to create your account and personalize your experience. We never share your data with third parties.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentStep("select")}
                  className="flex-1 px-4 py-3 rounded-xl border border-border-light text-text font-semibold hover:bg-bg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePermissionsAccept}
                  disabled={isProcessing}
                  className="flex-1 px-4 py-3 rounded-xl bg-cta text-white font-semibold hover:bg-cta-hover transition-colors disabled:opacity-50"
                >
                  {isProcessing ? "Processing..." : "Allow Access"}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Account Linking */}
          {currentStep === "linking" && (
            <motion.div
              key="linking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="w-16 h-16 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-cta animate-pulse" />
              </div>
              <h2 className="font-heading text-xl font-semibold text-text mb-2">
                Creating Your Account
              </h2>
              <p className="text-sm text-muted mb-6">
                Linking your {selectedProvider === "google" ? "Google" : "Facebook"} account and setting up your profile...
              </p>
              <div className="space-y-2 text-left max-w-sm mx-auto">
                {[
                  "Verifying OAuth tokens",
                  "Creating guest profile",
                  "Linking social account",
                  "Generating session",
                ].map((step, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-muted">
                    <Check className="w-4 h-4 text-green-500" />
                    {step}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 5: Success */}
          {currentStep === "success" && userData && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-heading text-2xl font-semibold text-text mb-2">
                Welcome, {userData.name.split(" ")[0]}!
              </h2>
              <p className="text-sm text-muted mb-6">
                Your account has been successfully created and linked with {selectedProvider === "google" ? "Google" : "Facebook"}
              </p>
              <div className="bg-bg rounded-xl p-4 mb-6">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <img
                    src={userData.photo}
                    alt={userData.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-text">{userData.name}</div>
                    <div className="text-xs text-muted">{userData.email}</div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted">
                Redirecting to your account...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Box */}
        <div className="mt-8 bg-white/50 backdrop-blur-sm rounded-xl p-6">
          <h3 className="text-sm font-semibold text-text mb-3">How Social Login Works</h3>
          <div className="space-y-2 text-sm text-muted">
            <p>1. User selects Google or Facebook as login provider</p>
            <p>2. System redirects to OAuth provider's authorization page</p>
            <p>3. User grants permissions (email, name, profile photo)</p>
            <p>4. OAuth provider returns authorization code</p>
            <p>5. System exchanges code for access token</p>
            <p>6. System creates/links guest account with social profile</p>
            <p>7. JWT tokens generated and session created</p>
            <p>8. User redirected to account dashboard</p>
          </div>
        </div>
      </div>
    </div>
  );
}
