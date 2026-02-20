"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, X, Check } from "lucide-react";

interface Theme {
  id: string;
  name: string;
  description: string;
  preview: [string, string, string]; // 3 swatch colors
  vars: Record<string, string>;
}

const themes: Theme[] = [
  {
    id: "default",
    name: "Default",
    description: "Warm & earthy Cloudbeds style",
    preview: ["#F5F0E8", "#2D6A4F", "#FFE44D"],
    vars: {
      "--color-bg": "#F5F0E8",
      "--color-bg-dark": "#EDE8DF",
      "--color-text": "#1A1A1A",
      "--color-muted": "#5C5C5C",
      "--color-accent": "#FFE44D",
      "--color-cta": "#2D6A4F",
      "--color-cta-hover": "#245A42",
      "--color-white": "#FFFFFF",
      "--color-border-light": "#E0DBD1",
      "--color-tag-bg": "#E8E3DA",
      "--color-card": "#FFFFFF",
      "--color-warning": "#E8A838",
      "--font-sans": "'Inter', system-ui, sans-serif",
      "--font-heading": "'Outfit', system-ui, sans-serif",
      "--radius-sm": "4px",
      "--radius-md": "8px",
      "--radius-lg": "12px",
      "--radius-xl": "16px",
      "--radius-2xl": "20px",
      "--radius-pill": "9999px",
      "--shadow-sm": "0 2px 8px rgba(0,0,0,0.06)",
      "--shadow-md": "0 4px 16px rgba(0,0,0,0.08)",
    },
  },
  {
    id: "traditional",
    name: "Traditional",
    description: "Classic elegance with serif fonts",
    preview: ["#FAF7F2", "#8B4513", "#D4A574"],
    vars: {
      "--color-bg": "#FAF7F2",
      "--color-bg-dark": "#F0EBE1",
      "--color-text": "#2C1810",
      "--color-muted": "#6B5B4F",
      "--color-accent": "#D4A574",
      "--color-cta": "#8B4513",
      "--color-cta-hover": "#723A10",
      "--color-white": "#FFFFFF",
      "--color-border-light": "#DDD5C8",
      "--color-tag-bg": "#EDE6DA",
      "--color-card": "#FFFFFF",
      "--color-warning": "#C8963E",
      "--font-sans": "'Cormorant Garamond', Georgia, serif",
      "--font-heading": "'Playfair Display', Georgia, serif",
      "--radius-sm": "2px",
      "--radius-md": "4px",
      "--radius-lg": "6px",
      "--radius-xl": "8px",
      "--radius-2xl": "10px",
      "--radius-pill": "4px",
      "--shadow-sm": "0 1px 4px rgba(0,0,0,0.08)",
      "--shadow-md": "0 2px 8px rgba(0,0,0,0.10)",
    },
  },
  {
    id: "indian",
    name: "Indian Vibe",
    description: "Rich jewel tones & ornate warmth",
    preview: ["#FFF8F0", "#B5451B", "#E8A838"],
    vars: {
      "--color-bg": "#FFF8F0",
      "--color-bg-dark": "#F5EDE3",
      "--color-text": "#2D1B0E",
      "--color-muted": "#7A5C47",
      "--color-accent": "#E8A838",
      "--color-cta": "#B5451B",
      "--color-cta-hover": "#963A16",
      "--color-white": "#FFFFFF",
      "--color-border-light": "#E8D5C0",
      "--color-tag-bg": "#F0E0CC",
      "--color-card": "#FFFFFF",
      "--color-warning": "#D4942E",
      "--font-sans": "'Mukta', system-ui, sans-serif",
      "--font-heading": "'DM Serif Display', Georgia, serif",
      "--radius-sm": "3px",
      "--radius-md": "6px",
      "--radius-lg": "10px",
      "--radius-xl": "14px",
      "--radius-2xl": "18px",
      "--radius-pill": "9999px",
      "--shadow-sm": "0 2px 10px rgba(120,60,0,0.08)",
      "--shadow-md": "0 4px 18px rgba(120,60,0,0.10)",
    },
  },
  {
    id: "coral",
    name: "Coral Reef",
    description: "Tropical ocean & coral palette",
    preview: ["#F0F7F7", "#0E7C7B", "#FF6B6B"],
    vars: {
      "--color-bg": "#F0F7F7",
      "--color-bg-dark": "#E3EDED",
      "--color-text": "#1A2E35",
      "--color-muted": "#4A6670",
      "--color-accent": "#FF6B6B",
      "--color-cta": "#0E7C7B",
      "--color-cta-hover": "#0B6665",
      "--color-white": "#FFFFFF",
      "--color-border-light": "#C8DEDE",
      "--color-tag-bg": "#D8EAEA",
      "--color-card": "#FFFFFF",
      "--color-warning": "#F0A030",
      "--font-sans": "'Poppins', system-ui, sans-serif",
      "--font-heading": "'Poppins', system-ui, sans-serif",
      "--radius-sm": "6px",
      "--radius-md": "12px",
      "--radius-lg": "18px",
      "--radius-xl": "24px",
      "--radius-2xl": "28px",
      "--radius-pill": "9999px",
      "--shadow-sm": "0 2px 12px rgba(14,124,123,0.08)",
      "--shadow-md": "0 4px 20px rgba(14,124,123,0.10)",
    },
  },
  {
    id: "luxury",
    name: "Dark Luxury",
    description: "Moody dark with gold accents",
    preview: ["#1A1A2E", "#C9A84C", "#F5F5F5"],
    vars: {
      "--color-bg": "#1A1A2E",
      "--color-bg-dark": "#141425",
      "--color-text": "#F5F5F5",
      "--color-muted": "#9A9AB0",
      "--color-accent": "#C9A84C",
      "--color-cta": "#C9A84C",
      "--color-cta-hover": "#B8973F",
      "--color-white": "#242440",
      "--color-border-light": "#2E2E4A",
      "--color-tag-bg": "#2A2A45",
      "--color-card": "#242440",
      "--color-warning": "#C9A84C",
      "--font-sans": "'Inter', system-ui, sans-serif",
      "--font-heading": "'Playfair Display', Georgia, serif",
      "--radius-sm": "0px",
      "--radius-md": "2px",
      "--radius-lg": "4px",
      "--radius-xl": "6px",
      "--radius-2xl": "8px",
      "--radius-pill": "2px",
      "--shadow-sm": "0 2px 12px rgba(0,0,0,0.3)",
      "--shadow-md": "0 4px 24px rgba(0,0,0,0.4)",
    },
  },
  {
    id: "nordic",
    name: "Nordic Minimal",
    description: "Clean Scandinavian simplicity",
    preview: ["#F8F8F6", "#2C3E50", "#7DAFB0"],
    vars: {
      "--color-bg": "#F8F8F6",
      "--color-bg-dark": "#EEEEEB",
      "--color-text": "#2C3E50",
      "--color-muted": "#6B7D8D",
      "--color-accent": "#7DAFB0",
      "--color-cta": "#2C3E50",
      "--color-cta-hover": "#1F2E3D",
      "--color-white": "#FFFFFF",
      "--color-border-light": "#D8D8D3",
      "--color-tag-bg": "#E8E8E3",
      "--color-card": "#FFFFFF",
      "--color-warning": "#D4A84C",
      "--font-sans": "'Josefin Sans', system-ui, sans-serif",
      "--font-heading": "'Josefin Sans', system-ui, sans-serif",
      "--radius-sm": "2px",
      "--radius-md": "4px",
      "--radius-lg": "8px",
      "--radius-xl": "10px",
      "--radius-2xl": "12px",
      "--radius-pill": "9999px",
      "--shadow-sm": "0 1px 6px rgba(0,0,0,0.05)",
      "--shadow-md": "0 2px 10px rgba(0,0,0,0.06)",
    },
  },
];

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("default");

  useEffect(() => {
    const saved = localStorage.getItem("hotel-theme");
    if (saved && themes.find((t) => t.id === saved)) {
      applyTheme(saved);
    } else {
      applyTheme("default");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function applyTheme(id: string) {
    const theme = themes.find((t) => t.id === id);
    if (!theme) return;
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    setActive(id);
    localStorage.setItem("hotel-theme", id);
  }

  return (
    <>
      {/* Floating trigger — middle left */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-50 bg-cta text-white p-2.5 rounded-r-xl shadow-float hover:scale-105 transition-transform"
        aria-label="Change theme"
      >
        <Palette className="w-4 h-4" />
      </button>

      {/* Side panel */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/20"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[260px] bg-white shadow-lg flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border-light">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-cta" />
                  <span className="text-sm font-semibold font-heading">Themes</span>
                </div>
                <button onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-bg transition-colors">
                  <X className="w-4 h-4 text-muted" />
                </button>
              </div>

              {/* Theme list */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => applyTheme(theme.id)}
                    className={`w-full text-left rounded-xl p-3 transition-all border-2 ${
                      active === theme.id
                        ? "border-cta bg-bg"
                        : "border-transparent hover:bg-bg/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold">{theme.name}</span>
                      {active === theme.id && (
                        <div className="w-4 h-4 rounded-full bg-cta flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-[10px] text-muted mb-2">{theme.description}</p>
                    {/* Color swatches */}
                    <div className="flex gap-1.5">
                      {theme.preview.map((color, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-lg border border-black/10"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 border-t border-border-light">
                <p className="text-[10px] text-muted text-center">
                  Theme changes apply instantly across the entire booking engine
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
