"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import type { PricingPlan } from "@/lib/data";

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <motion.article
      variants={fadeUp}
      className={`relative flex flex-col rounded-xl border p-5 transition-all duration-300 md:p-6 ${
        plan.highlight
          ? "border-volt/55 bg-surface-2 shadow-volt-glow sm:scale-[1.02]"
          : "border-ink/10 bg-surface hover:border-volt/25"
      }`}
    >
      {/* Most popular badge */}
      {plan.highlight && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="rounded-full border border-volt/40 bg-canvas px-4 py-1 font-sans text-[0.7rem] font-bold uppercase tracking-wider text-volt">
            Best Value
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-5 md:mb-6">
        <p className="text-label text-ink-muted">{plan.planName}</p>
        <div className="mt-2 flex items-end gap-1">
          <span className={`font-display leading-none text-display-xl ${plan.highlight ? "text-volt" : "text-ink"}`}>
            {plan.price}
          </span>
          <span className="mb-1.5 text-body-sm text-ink-muted">/ {plan.period}</span>
        </div>
        <p className="mt-2.5 text-[0.8rem] text-ink-muted md:mt-3 md:text-body-sm">{plan.description}</p>
      </div>

      {/* Features */}
      <ul className="mb-6 flex flex-col gap-2 md:mb-8 md:gap-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[0.8rem] text-ink md:text-body-sm">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-volt/15 text-volt text-[0.6rem]" aria-hidden="true">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-auto">
        <Link
          href="/contact"
          className={`block w-full rounded-xl py-3 text-center font-sans text-[0.88rem] font-bold transition-all duration-200 md:py-3.5 ${
            plan.highlight
              ? "bg-volt text-canvas shadow-[0_14px_34px_rgba(216,183,106,0.16)] hover:bg-volt-dim"
              : "border border-ink/15 bg-ink/[0.03] text-ink hover:border-volt/60 hover:text-volt"
          }`}
        >
          {plan.cta}
        </Link>
      </div>
    </motion.article>
  );
}
