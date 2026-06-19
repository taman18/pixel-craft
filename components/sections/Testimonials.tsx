"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, staggerSlow, textRevealLine } from "@/lib/motion";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-canvas py-20 md:py-32 lg:py-48" aria-labelledby="testimonials-heading">
      <div className="container-grid">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <motion.h2
            id="testimonials-heading"
            className="font-display text-display-xl text-ink"
            variants={staggerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            {["Clients Who", "Trust Us."].map((line, i) => (
              <span key={i} className="clip-text block">
                <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col gap-1"
          >
            <div className="flex gap-0.5" aria-label="4.9 average rating">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="text-volt text-lg md:text-xl" aria-hidden="true">★</span>
              ))}
            </div>
            <p className="text-[0.78rem] text-ink-muted md:text-body-sm">4.9/5 from 60+ verified reviews</p>
          </motion.div>
        </div>

        {/* Cards: 1-col mobile, 2-col sm, 4-col lg */}
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
