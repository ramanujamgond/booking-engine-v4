"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import {
  AmountSelector,
  RecipientForm,
  PersonalMessageInput,
  DeliveryMethodSelector,
  VoucherPreview,
  PaymentSection,
} from "@/components/gift";

export default function GiftVoucherPage() {
  // Form state
  const [selectedAmount, setSelectedAmount] = useState(250);
  const [customAmount, setCustomAmount] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"email" | "physical">("email");

  // Calculate actual amount
  const actualAmount = customAmount ? parseInt(customAmount) || 0 : selectedAmount;

  // Generate voucher code
  const generateVoucherCode = () => {
    const randomNum = Math.floor(Math.random() * 99999)
      .toString()
      .padStart(5, "0");
    return `GV-2026-${randomNum}`;
  };

  // Valid until date (1 year from now)
  const validUntil = new Date();
  validUntil.setFullYear(validUntil.getFullYear() + 1);
  const validUntilString = validUntil.toISOString().split("T")[0];

  const handlePurchase = () => {
    // Mock purchase action
    alert(
      `Gift voucher purchased!\n\nAmount: $${actualAmount}\nRecipient: ${recipientName}\nDelivery: ${deliveryMethod}`
    );
  };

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
              <Gift className="w-8 h-8 text-[#1A1A1A]" />
            </div>
            <h1 className="font-heading text-4xl font-bold text-text mb-2">
              Gift a Stay at Grand Hotel Paradise
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Give the gift of an unforgettable experience. Perfect for any occasion.
            </p>
          </motion.div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column: Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="space-y-6 order-2 lg:order-1"
            >
              {/* Amount Selection */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <AmountSelector
                  selectedAmount={selectedAmount}
                  customAmount={customAmount}
                  onAmountSelect={setSelectedAmount}
                  onCustomAmountChange={setCustomAmount}
                />
              </div>

              {/* Recipient Details */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <RecipientForm
                  recipientName={recipientName}
                  recipientEmail={recipientEmail}
                  senderName={senderName}
                  onRecipientNameChange={setRecipientName}
                  onRecipientEmailChange={setRecipientEmail}
                  onSenderNameChange={setSenderName}
                />
              </div>

              {/* Personal Message */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <PersonalMessageInput
                  message={message}
                  onMessageChange={setMessage}
                />
              </div>

              {/* Delivery Method */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <DeliveryMethodSelector
                  deliveryMethod={deliveryMethod}
                  onDeliveryMethodChange={setDeliveryMethod}
                />
              </div>

              {/* Payment Section */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <PaymentSection
                  amount={actualAmount}
                  deliveryMethod={deliveryMethod}
                  onPurchase={handlePurchase}
                  disabled={actualAmount < 50}
                />
              </div>
            </motion.div>

            {/* Right Column: Live Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <VoucherPreview
                amount={actualAmount}
                recipientName={recipientName}
                senderName={senderName}
                message={message}
                validUntil={validUntilString}
                code={generateVoucherCode()}
              />
            </motion.div>
          </div>

          {/* Terms and Conditions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="mt-8 bg-white rounded-2xl shadow-sm p-6"
          >
            <h3 className="font-heading text-lg font-semibold text-text mb-4">
              Terms & Conditions
            </h3>
            <div className="space-y-2 text-sm text-muted">
              <p>
                • Gift vouchers are valid for 1 year from the date of purchase
              </p>
              <p>
                • Vouchers can be redeemed for any room type or service at Grand Hotel Paradise
              </p>
              <p>
                • Vouchers are non-refundable but can be transferred to another person
              </p>
              <p>
                • Any unused balance will remain on the voucher for future use
              </p>
              <p>
                • Physical gift cards are shipped within 5-7 business days
              </p>
              <p>
                • Email vouchers are delivered instantly to the recipient's inbox
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
