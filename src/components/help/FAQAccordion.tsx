"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { useState } from "react";
import type { FAQ } from "@/lib/mock-data";

interface FAQAccordionProps {
  faqs: FAQ[];
  searchQuery?: string;
}

interface FAQItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
  searchQuery?: string;
}

function FAQItem({ faq, isOpen, onToggle, searchQuery }: FAQItemProps) {
  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} className="bg-[#FFE44D] text-[#1A1A1A]">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="border-b border-border-light last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-3 py-4 text-left hover:bg-bg/50 transition-colors px-4 -mx-4 rounded-lg"
        aria-expanded={isOpen}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            {faq.popular && (
              <Star className="w-4 h-4 text-[#FFE44D] fill-[#FFE44D]" />
            )}
            <h3 className="font-semibold text-text">
              {searchQuery ? highlightText(faq.question, searchQuery) : faq.question}
            </h3>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 mt-1"
        >
          <ChevronDown className="w-5 h-5 text-muted" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-4 px-4 -mx-4">
              <p className="text-muted leading-relaxed">
                {searchQuery ? highlightText(faq.answer, searchQuery) : faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQAccordion({ faqs, searchQuery }: FAQAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (faqs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted">No questions found matching your search.</p>
        <p className="text-sm text-muted mt-2">Try different keywords or browse by category.</p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {faqs.map((faq) => (
        <FAQItem
          key={faq.id}
          faq={faq}
          isOpen={openItems.has(faq.id)}
          onToggle={() => toggleItem(faq.id)}
          searchQuery={searchQuery}
        />
      ))}
    </div>
  );
}
