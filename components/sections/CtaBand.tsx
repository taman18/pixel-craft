"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerSlow, textRevealLine, fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CtaBand() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-volt py-20 md:py-32 lg:py-48" aria-labelledby="cta-heading">
      {/* Parallax dot texture */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        <div className="h-full w-full" style={{ backgroundImage: "radial-gradient(circle, #0A0A0A 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      </motion.div>

      <div className="container-grid relative z-10">
        {/* Eyebrow */}
        <motion.p
          className="text-label mb-8 text-canvas/60 md:mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          Ready to build something great?
        </motion.p>

        {/* Headline */}
        <motion.h2
          id="cta-heading"
          className="font-display text-display-2xl text-canvas"
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {["Let's Make", "Something", "Legendary."].map((line, i) => (
            <span key={i} className="clip-text block">
              <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
            </span>
          ))}
        </motion.h2>

        {/* Sub-copy + CTAs */}
        <motion.div
          className="mt-8 flex flex-col gap-6 md:mt-12 md:gap-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: 0.5 }}
        >
          <p className="max-w-sm text-body-md text-canvas/70 md:text-body-lg">
            Tell us what you&apos;re building. We&apos;ll tell you how we can make it exceptional — and ship it faster than you&apos;d expect.
          </p>

          {/* Buttons: full-width on mobile, inline on sm+ */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <motion.a
              href="mailto:hello@pixelcraft.io"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-canvas px-8 py-4 font-sans text-[0.9rem] font-medium text-volt transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canvas focus-visible:ring-offset-2 focus-visible:ring-offset-volt sm:w-auto"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              Start a Project →
            </motion.a>
            <a
              href="mailto:hello@pixelcraft.io"
              className="link-underline text-center font-sans text-[0.9rem] font-medium text-canvas/70 hover:text-canvas sm:text-left"
            >
              hello@pixelcraft.io
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
