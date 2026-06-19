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
      className="group flex h-full flex-col gap-3 rounded-2xl border border-ink/8 bg-surface p-5 transition-shadow duration-300 hover:shadow-card-hover md:gap-4 md:p-6"
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardHover}
    >
      {/* Icon */}
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt/10 text-xl md:h-12 md:w-12 md:text-2xl">
        {icon}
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
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-volt" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Hover CTA */}
      <div className="mt-2 flex items-center gap-1 text-[0.78rem] font-medium text-volt opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        Learn more <span aria-hidden="true">→</span>
      </div>
    </motion.article>
  );
}
