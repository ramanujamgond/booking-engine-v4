"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviews, hotel } from "@/lib/mock-data";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-bg-dark py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-semibold">
              Guest Reviews
            </h2>
            <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-accent fill-accent" />
                ))}
              </div>
              {hotel.rating}/5 · {hotel.reviewCount.toLocaleString()} verified reviews
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl p-4 shadow-sm"
            >
              <Quote className="w-5 h-5 text-accent mb-2" />
              <p className="text-sm text-text mb-3 leading-relaxed line-clamp-3">{review.text}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-cta text-white flex items-center justify-center text-[10px] font-semibold">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-medium">{review.name}</p>
                    <p className="text-[10px] text-muted">{review.country} · {review.date}</p>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-2.5 h-2.5 text-accent fill-accent" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
