"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, staggerSlow, textRevealLine } from "@/lib/motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const STATS = [
  { value: 140, suffix: "+", label: "Projects Shipped", note: "across 18 industries" },
  { value: 98, suffix: "%", label: "On-Time Delivery", note: "over five years" },
  { value: 4.9, suffix: "/5", label: "Client Rating", note: "avg. across 60 reviews", decimals: 1 },
  { value: 12, suffix: "×", label: "Avg. ROI", note: "measured at 12 months post-launch" },
];

export function Stats() {
  return (
    <section id="stats" className="border-y border-ink/10 bg-surface py-20 md:py-32 lg:py-48" aria-labelledby="stats-heading">
      <div className="container-grid">
        <motion.h2
          id="stats-heading"
          className="mb-12 font-display text-display-xl text-ink md:mb-20"
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {["Proof In", "Production."].map((line, i) => (
            <span key={i} className="clip-text block">
              <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
            </span>
          ))}
        </motion.h2>

        {/* 2-col on mobile, 4-col on lg */}
        <motion.div
          className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {STATS.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="flex flex-col gap-1.5">
              <div className="font-display text-display-xl leading-none text-volt">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                  aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
                />
              </div>
              <p className="text-[0.9rem] font-medium text-ink md:text-body-md">{stat.label}</p>
              <p className="text-[0.75rem] text-ink-muted md:text-body-sm">{stat.note}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 h-[1px] w-full bg-ink/8 md:mt-24"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        />
      </div>
    </section>
  );
}
