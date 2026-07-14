"use client";

import { motion } from "framer-motion";
import { cardHover } from "@/lib/motion";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features?: string[];
}

export function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  return (
    <motion.article
      className="premium-panel group flex h-full flex-col gap-4 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-volt/25 hover:shadow-card-hover md:p-6"
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardHover}
    >
      {/* Icon */}
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-volt/25 bg-volt/10 font-sans text-[0.72rem] font-bold uppercase tracking-wider text-volt md:h-12 md:w-12">
        {String(icon).slice(0, 2)}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1.5 md:gap-2">
        <h3 className="font-display text-display-md text-ink">{title}</h3>
        <p className="text-[0.8rem] text-ink-muted md:text-body-sm">{description}</p>
      </div>

      {/* Features */}
      {features && features.length > 0 && (
        <ul className="mt-auto flex flex-col gap-1.5">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-[0.75rem] text-ink-muted">
              <span className="mt-1 h-px w-3 shrink-0 bg-volt/80" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Hover CTA */}
      <div className="mt-2 flex items-center gap-1 text-[0.78rem] font-semibold text-volt opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        Explore service <span aria-hidden="true">→</span>
      </div>
    </motion.article>
  );
}
