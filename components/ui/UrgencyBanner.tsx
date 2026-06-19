"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Top-of-page urgency banner.
 * Dismissible. Pushes content down — Navbar adjusts via padding in layout.
 * Converts by surfacing scarcity above the fold.
 */
export function UrgencyBanner() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          id="urgency-banner"
          className="relative z-[60] flex items-center justify-center gap-3 bg-volt px-4 py-2.5 text-center"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[0.8rem] font-semibold text-canvas">
            🔥 Only <strong>5 slots left</strong> this month —{" "}
            <Link href="/contact" className="underline underline-offset-2 hover:no-underline">
              claim yours now
            </Link>
          </span>
          <button
            onClick={() => setDismissed(true)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-canvas/60 transition-colors hover:text-canvas"
            aria-label="Dismiss banner"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
