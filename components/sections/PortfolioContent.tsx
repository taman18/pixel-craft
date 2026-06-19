"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeUp, staggerSlow, textRevealLine } from "@/lib/motion";
import { PortfolioCard } from "@/components/ui/PortfolioCard";
import type { PortfolioItem } from "@/lib/data";

const ALL_CATEGORIES = ["All", "Web App", "Mobile + Web", "SaaS Platform", "Enterprise Platform", "E-Commerce", "HR SaaS"];

export function PortfolioContent({ items }: { items: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? items : items.filter((i) => i.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-canvas pt-28 pb-8 md:pt-36 md:pb-12 lg:pt-48" aria-labelledby="portfolio-heading">
        <div className="pointer-events-none absolute -top-20 right-0 h-[300px] w-[400px] rounded-full bg-volt opacity-[0.03] blur-[120px] md:h-[400px] md:w-[500px]" aria-hidden="true" />
        <div className="container-grid">
          <motion.p className="text-label mb-4 text-volt md:mb-6" variants={fadeUp} initial="hidden" animate="visible">
            Our Work
          </motion.p>
          <motion.h1
            id="portfolio-heading"
            className="font-display text-display-2xl text-ink"
            variants={staggerSlow}
            initial="hidden"
            animate="visible"
          >
            {["Real Projects,", "Real Results."].map((line, i) => (
              <span key={i} className="clip-text block">
                <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.p
            className="mt-4 max-w-lg text-body-md text-ink-muted md:mt-6 md:text-body-lg"
            variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.6 }}
          >
            {items.length} projects shipped. Zero missed deadlines. Every client still with us.
          </motion.p>
        </div>
      </section>

      {/* Filter tabs — scrollable on mobile */}
      <section className="bg-canvas pb-6 md:pb-8" aria-label="Filter portfolio by category">
        <div className="container-grid">
          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full border px-3.5 py-2 font-sans text-[0.75rem] font-medium transition-all duration-200 md:px-4 md:text-[0.8rem] ${
                  activeCategory === cat
                    ? "border-volt bg-volt text-canvas"
                    : "border-ink/15 text-ink-muted hover:border-ink/30 hover:text-ink"
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-canvas pb-24 md:pb-32" aria-live="polite" aria-label="Portfolio items">
        <div className="container-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >
              {filtered.map((item) => (
                <motion.div key={item.id} variants={fadeUp}>
                  <PortfolioCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="py-20 text-center text-body-lg text-ink-muted">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
