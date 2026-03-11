"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { experiences } from "@/lib/mock-data";
import { Clock, DollarSign, ArrowLeft, ArrowRight, Filter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "Adventure", "Wellness", "Dining"];

export default function ExperiencesPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? experiences : experiences.filter((e) => e.category === filter);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text mb-4 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to rooms
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-semibold">Experiences</h1>
            <p className="text-sm text-muted mt-1">Book unforgettable day experiences — no overnight stay required.</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-muted" />
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`text-[11px] font-medium px-3 py-1.5 rounded-full transition-colors ${
                  filter === cat ? "bg-cta text-white" : "bg-tag-bg text-text hover:bg-border-light"
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((exp, i) => {
            const soldOut = !exp.available;
            return (
              <motion.div key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className={`bg-white rounded-xl overflow-hidden shadow-sm transition-all flex flex-col cursor-pointer ${
                  soldOut ? "opacity-60 grayscale" : "hover:shadow-md"
                }`}
                onClick={() => !soldOut && router.push(`/experiences/${exp.id}`)}
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={exp.image} alt={exp.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[10px] font-medium px-2 py-0.5 rounded-full text-text">
                    {exp.category}
                  </div>
                  {soldOut && (
                    <div className="absolute top-2 right-2 bg-text/80 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                      Sold Out
                    </div>
                  )}
                  {exp.time && !soldOut && (
                    <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" /> {exp.time}
                    </div>
                  )}
                </div>

                <div className="p-3 flex-1 flex flex-col">
                  <h3 className="font-heading text-sm font-semibold mb-1">{exp.name}</h3>
                  <p className="text-[11px] text-muted mb-3 line-clamp-2">{exp.description}</p>

                  <div className="flex items-center gap-3 text-[10px] text-muted mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {exp.duration}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> per {exp.per}</span>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-border-light">
                    <div>
                      <span className="text-lg font-semibold">${exp.price}</span>
                      <span className="text-[10px] text-muted ml-1">/{exp.per}</span>
                    </div>
                    {!soldOut && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-cta">
                        View Details <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                    {soldOut && (
                      <div className="text-xs font-semibold text-muted">Sold Out</div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Footer />
      <div className="h-16 bg-text" />
    </div>
  );
}
