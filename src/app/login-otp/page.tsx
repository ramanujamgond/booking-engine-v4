"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, ArrowRight, ArrowLeft, Check, Shield } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

const HARDCODED_OTP = "123456"; // Demo OTP

export default function LoginOTPPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [step, setStep] = useState<"contact" | "otp">("contact");
  const [contactMethod, setContactMethod] = useState<"email" | "phone">("email");
  const [contactValue, setContactValue] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Validate contact
    if (contactMethod === "email" && !contactValue.includes("@")) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    if (contactMethod === "phone" && contactValue.length < 10) {
      setError("Please enter a valid phone number");
      setIsLoading(false);
      return;
    }

    // Mock OTP sending delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setOtpSent(true);
    setStep("otp");
    
    // Focus first OTP input
    setTimeout(() => {
      otpInputs.current[0]?.focus();
    }, 100);
  };

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    if (!/^\d*$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Auto-focus next input
    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits entered
    if (index === 5 && value) {
      const fullOtp = newOtp.join("");
      if (fullOtp.length === 6) {
        handleVerifyOTP(fullOtp);
      }
    }
  };

  const handleOTPKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleOTPPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    
    if (!/^\d+$/.test(pastedData)) {
      return;
    }

    const newOtp = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
    setOtp(newOtp);

    // Focus last filled input
    const lastIndex = Math.min(pastedData.length, 5);
    otpInputs.current[lastIndex]?.focus();

    // Auto-verify if complete
    if (pastedData.length === 6) {
      handleVerifyOTP(pastedData);
    }
  };

  const handleVerifyOTP = async (otpCode: string) => {
    setIsLoading(true);
    setError("");

    // Mock verification delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (otpCode === HARDCODED_OTP) {
      // Success - create user session
      const userName = contactMethod === "email" 
        ? contactValue.split("@")[0] 
        : "Guest User";
      
      const user = {
        name: userName.charAt(0).toUpperCase() + userName.slice(1),
        email: contactMethod === "email" ? contactValue : "",
        phone: contactMethod === "phone" ? contactValue : "",
        initials: userName.substring(0, 2).toUpperCase(),
      };

      login(user);
      router.push("/account");
    } else {
      setError("Invalid OTP. Please try again.");
      setOtp(["", "", "", "", "", ""]);
      otpInputs.current[0]?.focus();
    }

    setIsLoading(false);
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    setError("");
    setOtp(["", "", "", "", "", ""]);

    // Mock resend delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    otpInputs.current[0]?.focus();
  };

  const maskContact = (value: string, method: "email" | "phone") => {
    if (method === "email") {
      const [name, domain] = value.split("@");
      return `${name.substring(0, 2)}***@${domain}`;
    } else {
      return `***-***-${value.slice(-4)}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-white to-bg flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="font-heading text-3xl font-bold text-text mb-2">
              Grand Hotel Paradise
            </h1>
          </Link>
          <p className="text-sm text-muted">
            {step === "contact" ? "Sign in with OTP" : "Enter verification code"}
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Enter Contact */}
            {step === "contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Social Login Buttons */}
                <div className="mb-6">
                  <p className="text-xs text-center text-muted mb-3">Quick sign in with</p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => {
                        setIsLoading(true);
                        setTimeout(() => {
                          const user = {
                            name: "John Anderson",
                            email: "john.anderson@gmail.com",
                            initials: "JA",
                          };
                          login(user);
                          router.push("/account");
                        }, 1500);
                      }}
                      disabled={isLoading}
                      className="flex items-center justify-center w-12 h-12 rounded-xl border-2 border-border-light hover:border-[#4285F4] hover:bg-[#4285F4]/5 transition-all disabled:opacity-50"
                      title="Continue with Google"
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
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
                    </button>

                    <button
                      onClick={() => {
                        setIsLoading(true);
                        setTimeout(() => {
                          const user = {
                            name: "John Anderson",
                            email: "john.anderson@facebook.com",
                            initials: "JA",
                          };
                          login(user);
                          router.push("/account");
                        }, 1500);
                      }}
                      disabled={isLoading}
                      className="flex items-center justify-center w-12 h-12 rounded-xl border-2 border-border-light hover:border-[#1877F2] hover:bg-[#1877F2]/5 transition-all disabled:opacity-50"
                      title="Continue with Facebook"
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#1877F2">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border-light"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-4 bg-white text-muted">Or sign in with OTP</span>
                  </div>
                </div>

                {/* Contact Method Toggle */}
                <div className="flex gap-2 mb-6 p-1 bg-bg rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setContactMethod("email");
                      setContactValue("");
                      setError("");
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      contactMethod === "email"
                        ? "bg-white text-text shadow-sm"
                        : "text-muted hover:text-text"
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setContactMethod("phone");
                      setContactValue("");
                      setError("");
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      contactMethod === "phone"
                        ? "bg-white text-text shadow-sm"
                        : "text-muted hover:text-text"
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    Phone
                  </button>
                </div>

                <form onSubmit={handleSendOTP} className="space-y-4">
                  <div>
                    <label htmlFor="contact" className="block text-sm font-medium text-text mb-2">
                      {contactMethod === "email" ? "Email Address" : "Phone Number"}
                    </label>
                    <div className="relative">
                      {contactMethod === "email" ? (
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                      ) : (
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                      )}
                      <input
                        id="contact"
                        type={contactMethod === "email" ? "email" : "tel"}
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        placeholder={
                          contactMethod === "email"
                            ? "you@example.com"
                            : "+1 (555) 000-0000"
                        }
                        required
                        className="w-full pl-11 pr-4 py-3 text-sm border border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                      />
                    </div>
                    {error && (
                      <p className="mt-2 text-xs text-error">{error}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !contactValue}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cta text-white font-semibold hover:bg-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      "Sending OTP..."
                    ) : (
                      <>
                        Send OTP
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Demo Info */}
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex gap-2">
                    <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div className="text-xs text-blue-900">
                      <p className="font-medium mb-1">Demo Mode</p>
                      <p className="text-blue-700">
                        Use OTP code: <span className="font-mono font-bold">{HARDCODED_OTP}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Enter OTP */}
            {step === "otp" && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Back Button */}
                <button
                  onClick={() => {
                    setStep("contact");
                    setOtp(["", "", "", "", "", ""]);
                    setError("");
                  }}
                  className="flex items-center gap-2 text-sm text-muted hover:text-text transition-colors mb-6"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change {contactMethod}
                </button>

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-cta/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {contactMethod === "email" ? (
                      <Mail className="w-8 h-8 text-cta" />
                    ) : (
                      <Phone className="w-8 h-8 text-cta" />
                    )}
                  </div>
                  <h2 className="font-heading text-xl font-semibold text-text mb-2">
                    Verify Your {contactMethod === "email" ? "Email" : "Phone"}
                  </h2>
                  <p className="text-sm text-muted">
                    We sent a 6-digit code to
                  </p>
                  <p className="text-sm font-medium text-text mt-1">
                    {maskContact(contactValue, contactMethod)}
                  </p>
                </div>

                {/* OTP Input */}
                <div className="flex gap-2 justify-center mb-4" onPaste={handleOTPPaste}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpInputs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOTPChange(index, e.target.value)}
                      onKeyDown={(e) => handleOTPKeyDown(index, e)}
                      className="w-12 h-14 text-center text-xl font-semibold border-2 border-border-light rounded-xl focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
                    />
                  ))}
                </div>

                {error && (
                  <p className="text-center text-sm text-error mb-4">{error}</p>
                )}

                {/* Resend OTP */}
                <div className="text-center text-sm mb-6">
                  <span className="text-muted">Didn't receive the code? </span>
                  <button
                    onClick={handleResendOTP}
                    disabled={isLoading}
                    className="text-cta hover:text-cta-hover font-semibold transition-colors disabled:opacity-50"
                  >
                    Resend OTP
                  </button>
                </div>

                {/* Verify Button */}
                <button
                  onClick={() => handleVerifyOTP(otp.join(""))}
                  disabled={isLoading || otp.some((d) => !d)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cta text-white font-semibold hover:bg-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    "Verifying..."
                  ) : (
                    <>
                      Verify & Continue
                      <Check className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Demo Info */}
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex gap-2">
                    <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div className="text-xs text-blue-900">
                      <p className="font-medium mb-1">Demo Mode</p>
                      <p className="text-blue-700">
                        Enter OTP: <span className="font-mono font-bold">{HARDCODED_OTP}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-muted hover:text-text transition-colors inline-flex items-center gap-1"
          >
            ← Back to homepage
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
