"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LOGOS = ["Stripe", "Vercel", "Linear", "Notion", "Figma", "Shopify", "Atlassian", "Twilio", "AWS", "Cloudflare"];

export function LogoMarquee() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rawX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -60]);
  const x = useSpring(rawX, { stiffness: 40, damping: 20 });

  const duration = reduced ? "0.001s" : "28s";

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-ink/8 bg-surface py-6 md:py-8" aria-label="Trusted by leading companies">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent md:w-24" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent md:w-24" aria-hidden="true" />

      <p className="text-label mb-4 text-center text-ink-muted md:mb-6">Trusted by teams at</p>

      <motion.div className="relative" style={{ x }}>
        <div
          className="flex w-max items-center gap-8 md:gap-16"
          style={{ animation: `marquee ${duration} linear infinite`, "--marquee-duration": duration } as React.CSSProperties}
          aria-hidden="true"
        >
          {[...LOGOS, ...LOGOS].map((name, i) => (
            <span
              key={i}
              className="shrink-0 font-display text-[1.1rem] tracking-wide text-ink-muted/50 transition-colors duration-300 hover:text-ink-muted md:text-[1.5rem]"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
