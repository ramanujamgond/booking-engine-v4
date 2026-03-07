"use client";
import { MessageSquare } from "lucide-react";

interface PersonalMessageInputProps {
  message: string;
  onMessageChange: (value: string) => void;
}

const maxLength = 250;

export default function PersonalMessageInput({
  message,
  onMessageChange,
}: PersonalMessageInputProps) {
  const remainingChars = maxLength - message.length;

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-text">
        <MessageSquare className="w-4 h-4 text-muted" />
        Personal Message
      </label>
      <textarea
        value={message}
        onChange={(e) => {
          if (e.target.value.length <= maxLength) {
            onMessageChange(e.target.value);
          }
        }}
        placeholder="Add a personal message for the recipient..."
        rows={4}
        className="w-full px-4 py-3 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20 focus:border-cta transition-colors resize-none"
      />
      <div className="flex justify-between items-center text-xs">
        <p className="text-muted">
          Make it special with a heartfelt message
        </p>
        <p className={`font-medium ${remainingChars < 20 ? "text-[#E63946]" : "text-muted"}`}>
          {remainingChars} characters left
        </p>
      </div>
    </div>
  );
}
