"use client";
import { User, Mail } from "lucide-react";

interface RecipientFormProps {
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  onRecipientNameChange: (value: string) => void;
  onRecipientEmailChange: (value: string) => void;
  onSenderNameChange: (value: string) => void;
}

export default function RecipientForm({
  recipientName,
  recipientEmail,
  senderName,
  onRecipientNameChange,
  onRecipientEmailChange,
  onSenderNameChange,
}: RecipientFormProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-text mb-3">Recipient Details</h3>

      {/* Recipient Name */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
          <User className="w-4 h-4 text-muted" />
          Recipient Name
        </label>
        <input
          type="text"
          value={recipientName}
          onChange={(e) => onRecipientNameChange(e.target.value)}
          placeholder="Enter recipient's full name"
          className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
        />
      </div>

      {/* Recipient Email */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
          <Mail className="w-4 h-4 text-muted" />
          Recipient Email
        </label>
        <input
          type="email"
          value={recipientEmail}
          onChange={(e) => onRecipientEmailChange(e.target.value)}
          placeholder="recipient@email.com"
          className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
        />
      </div>

      {/* Sender Name */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-text mb-2">
          <User className="w-4 h-4 text-muted" />
          Your Name
        </label>
        <input
          type="text"
          value={senderName}
          onChange={(e) => onSenderNameChange(e.target.value)}
          placeholder="Enter your full name"
          className="w-full px-4 py-2.5 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors"
        />
      </div>
    </div>
  );
}
