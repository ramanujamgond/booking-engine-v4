"use client";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface LiveChatTriggerProps {
  className?: string;
}

export default function LiveChatTrigger({ className = "" }: LiveChatTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    // In a real app, this would open a live chat widget
    if (!isOpen) {
      console.log("Opening live chat...");
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={handleToggle}
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#2D6A4F] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all ${className}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close live chat" : "Open live chat"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Preview Tooltip */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20, y: 10 }}
            transition={{ duration: 0.3, delay: 1 }}
            className="fixed bottom-24 right-6 z-40 bg-white rounded-xl shadow-lg p-4 max-w-xs"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-text text-sm mb-1">Need help?</p>
                <p className="text-xs text-muted">Chat with our support team</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="flex-shrink-0 p-1 hover:bg-bg rounded-full transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4 text-muted" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window Placeholder */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-[#2D6A4F] text-white p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Live Chat Support</h3>
                  <p className="text-xs text-white/80">We typically reply in a few minutes</p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 h-96 bg-bg/30">
              <div className="flex flex-col items-center justify-center h-full text-center">
                <MessageCircle className="w-12 h-12 text-muted mb-3" />
                <p className="text-text font-semibold mb-2">Start a conversation</p>
                <p className="text-sm text-muted mb-4">
                  Our support team is here to help you with any questions.
                </p>
                <button className="px-4 py-2 bg-[#2D6A4F] text-white rounded-full text-sm font-semibold hover:bg-[#2D6A4F]/90 transition-colors">
                  Start Chat
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
