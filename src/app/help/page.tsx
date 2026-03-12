"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  HelpSearchBar,
  CategoryTabs,
  FAQAccordion,
  ContactSupportButton,
  LiveChatTrigger,
} from "@/components/help";
import { mockFAQs, type FAQ } from "@/lib/mock-data";

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FAQ["category"] | "all">("all");

  // Filter FAQs based on search query and category
  const filteredFAQs = useMemo(() => {
    let filtered = mockFAQs;

    // Filter by category
    if (activeCategory !== "all") {
      filtered = filtered.filter((faq) => faq.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, activeCategory]);

  // Get popular FAQs for the active category
  const popularFAQs = useMemo(() => {
    const faqs = activeCategory === "all" 
      ? mockFAQs 
      : mockFAQs.filter((faq) => faq.category === activeCategory);
    
    return faqs.filter((faq) => faq.popular);
  }, [activeCategory]);

  // Count FAQs per category
  const categoryCounts = useMemo(() => {
    return {
      booking: mockFAQs.filter((faq) => faq.category === "booking").length,
      payment: mockFAQs.filter((faq) => faq.category === "payment").length,
      cancellation: mockFAQs.filter((faq) => faq.category === "cancellation").length,
      checkin: mockFAQs.filter((faq) => faq.category === "checkin").length,
    };
  }, []);

  // Determine which FAQs to display
  const displayFAQs = searchQuery.trim() ? filteredFAQs : (activeCategory === "all" ? popularFAQs : filteredFAQs);

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center mb-8"
          >
            <h1 className="font-heading text-4xl font-bold text-text mb-3">
              How can we help you?
            </h1>
            <p className="text-lg text-muted">
              Find answers to common questions or reach out to our support team
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mb-6"
          >
            <HelpSearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Type your question..."
            />
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-8"
          >
            <CategoryTabs
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              counts={categoryCounts}
            />
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-sm mb-6"
          >
            <h2 className="font-heading text-2xl font-semibold text-text mb-6">
              {searchQuery.trim() 
                ? `Search Results (${displayFAQs.length})`
                : activeCategory === "all"
                ? "Popular Questions"
                : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Questions`
              }
            </h2>
            <FAQAccordion 
              faqs={displayFAQs} 
              searchQuery={searchQuery.trim()}
            />
          </motion.div>

          {/* Still Need Help Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="bg-white rounded-xl p-8 shadow-sm text-center"
          >
            <h3 className="font-heading text-2xl font-semibold text-text mb-3">
              Still need help?
            </h3>
            <p className="text-muted mb-6">
              Our support team is available 24/7 to assist you with any questions or concerns
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <ContactSupportButton />
            </div>
          </motion.div>

          {/* Additional Help Resources */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="mt-6 bg-white rounded-xl p-6 shadow-sm"
          >
            <h3 className="font-heading text-lg font-semibold text-text mb-4">
              Other Ways to Get Help
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-bg/50">
                <div className="flex-shrink-0 w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">📞</span>
                </div>
                <div>
                  <h4 className="font-semibold text-text mb-1">Phone Support</h4>
                  <p className="text-sm text-muted mb-2">
                    Call us at +1 (555) 123-4567
                  </p>
                  <p className="text-xs text-muted">Available 24/7</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-bg/50">
                <div className="flex-shrink-0 w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">💬</span>
                </div>
                <div>
                  <h4 className="font-semibold text-text mb-1">Live Chat</h4>
                  <p className="text-sm text-muted mb-2">
                    Chat with our support team
                  </p>
                  <p className="text-xs text-muted">Typically reply in minutes</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Live Chat Button */}
      <LiveChatTrigger />
    </div>
  );
}
