"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import type { Testimonial } from "@/lib/data";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.article
      variants={fadeUp}
      className="flex flex-col gap-3 rounded-2xl border border-ink/8 bg-surface p-5 md:gap-4 md:p-6"
    >
      {/* Stars */}
      <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }, (_, i) => (
          <span key={i} className="text-sm text-volt" aria-hidden="true">★</span>
        ))}
      </div>

      {/* Review */}
      <blockquote className="text-[0.82rem] text-ink-muted md:text-body-md">
        &ldquo;{testimonial.review}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="mt-auto flex items-center gap-3 border-t border-ink/8 pt-3 md:pt-4">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-volt/15 font-display text-[1rem] text-volt md:h-10 md:w-10 md:text-[1.1rem]"
          aria-hidden="true"
        >
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-[0.85rem] font-semibold text-ink md:text-[0.9rem]">{testimonial.name}</p>
          <p className="text-[0.72rem] text-ink-muted md:text-body-sm">{testimonial.business}</p>
        </div>
      </div>
    </motion.article>
  );
}
