"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";

const suggestions = [
  "Best room for a honeymoon?",
  "What's included with breakfast?",
  "Can I get a late checkout?",
  "Family-friendly room options?",
];

export default function AiConcierge() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([
    { role: "ai" as const, text: "Hi! I'm your AI concierge. Ask me anything about the hotel, rooms, or your upcoming stay. I can help you find the perfect room, explain policies, or suggest experiences." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user" as const, text: msg },
      { role: "ai" as const, text: "Thanks for your question! In a live environment, I'd connect to the hotel's real-time data to give you personalized answers about availability, pricing, and recommendations. For now, I'm a demo of the AI concierge experience." },
    ]);
    setInput("");
  };

  return (
    <>
      {/* FAB */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-4 right-4 z-50 w-14 h-14 rounded-full bg-cta text-white shadow-float flex items-center justify-center hover:bg-cta-hover transition-colors"
            aria-label="Open AI Concierge"
          >
            <Bot className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 right-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
            style={{ height: "500px", maxHeight: "calc(100vh - 2rem)" }}
          >
            {/* Header */}
            <div className="bg-cta text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">AI Concierge</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full">Beta</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] text-sm px-3 py-2 rounded-xl ${
                      msg.role === "user"
                        ? "bg-cta text-white rounded-br-sm"
                        : "bg-bg text-text rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-xs bg-bg text-text px-2.5 py-1.5 rounded-full hover:bg-tag-bg transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-border-light shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 text-sm px-3 py-2 bg-bg rounded-xl border border-border-light focus:outline-none focus:ring-2 focus:ring-cta/30"
                />
                <button
                  onClick={() => handleSend()}
                  className="w-9 h-9 rounded-full bg-cta text-white flex items-center justify-center hover:bg-cta-hover transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
