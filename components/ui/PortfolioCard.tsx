"use client";

import { motion } from "framer-motion";
import { cardHover, imageZoom } from "@/lib/motion";
import type { PortfolioItem } from "@/lib/data";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-xl border border-ink/10 bg-surface"
      initial="rest"
      whileHover="hover"
      animate="rest"
      aria-label={item.title}
    >
      {/* Image frame */}
      <motion.div
        className="relative aspect-[4/3] overflow-hidden bg-surface"
        variants={cardHover}
      >
        <motion.div className="absolute inset-0 flex items-center justify-center" variants={imageZoom}>
          <PortfolioVisual id={item.id} title={item.title} />
        </motion.div>

        {/* Hover overlay — pointer-events-none on touch to keep accessible */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-canvas/88 opacity-0 backdrop-blur-sm transition-opacity duration-250 group-hover:opacity-100 md:gap-3">
          <span className="font-display text-display-md text-ink">{item.title}</span>
          <span className="text-label text-ink-muted">{item.category}</span>
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 rounded-full border border-volt/70 px-4 py-1.5 font-sans text-[0.78rem] font-semibold text-volt transition-colors hover:bg-volt hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt md:mt-2 md:px-5 md:py-2 md:text-[0.8rem]"
          >
            View Live →
          </a>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="flex items-start justify-between gap-2 border-t border-ink/10 bg-surface p-3.5 md:p-4">
        <div>
          <h3 className="text-[0.88rem] font-semibold text-ink md:text-[0.95rem]">{item.title}</h3>
          <p className="text-[0.75rem] text-ink-muted md:text-body-sm">{item.description}</p>
        </div>
        <span className="shrink-0 rounded-full border border-ink/10 bg-ink/[0.03] px-2 py-0.5 text-[0.62rem] font-medium uppercase tracking-wider text-ink-muted md:px-2.5 md:py-1">
          {item.category}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 bg-surface px-3.5 pb-3.5 md:px-4 md:pb-4">
        {item.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-ink/10 bg-surface-2 px-2 py-0.5 text-[0.62rem] font-medium text-ink-muted md:px-2.5 md:py-1">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function PortfolioVisual({ id, title }: { id: string; title: string }) {
  const colors = ["#D8B76A", "#F8F4EA", "#9BA3AF", "#D8B76A", "#F8F4EA", "#9BA3AF"];
  const accent = colors[(parseInt(id) - 1) % colors.length];
  const initials = title.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="flex h-full w-full items-center justify-center bg-surface-2">
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <pattern id={`grid-${id}`} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke={accent} strokeWidth="0.4" opacity="0.2" />
        </pattern>
        <rect width="400" height="300" fill={`url(#grid-${id})`} />
        <circle cx="200" cy="150" r="60" fill={accent} opacity="0.08" />
        <circle cx="200" cy="150" r="40" fill={accent} opacity="0.12" />
        <text x="200" y="158" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="36" fill={accent} opacity="0.6">
          {initials}
        </text>
      </svg>
    </div>
  );
}
