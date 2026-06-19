"use client";

import { useScroll, useSpring, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A thin volt-yellow bar at the very top of the viewport
 * that fills as the user scrolls down the page.
 */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      className="fixed left-0 top-0 z-[9998] h-[2px] w-full origin-left bg-volt will-change-transform"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
