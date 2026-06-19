/**
 * lib/motion.ts
 * Shared Framer Motion variants for PixelCraft.
 *
 * Usage:
 *   import { fadeUp, staggerContainer } from "@/lib/motion";
 *   <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" ...>
 *     <motion.p variants={fadeUp}>...</motion.p>
 *   </motion.div>
 *
 * Timing cheat-sheet:
 *   micro: 150–300ms  |  enter: 500–800ms  |  reveal: ~1s
 * Easing: spring or cubic-bezier [0.16, 1, 0.3, 1] ("expo out"). No linear.
 */

import type { Variants, Transition } from "framer-motion";

// ─── Shared easings ──────────────────────────────────────────────────────────

export const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_CIRC: [number, number, number, number] = [0, 0.55, 0.45, 1];

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 80,
  damping: 20,
  mass: 1,
};

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 0.8,
};

export const SPRING_MAGNETIC: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 18,
  mass: 0.5,
};

// ─── Fade + translate up (scroll reveal) ─────────────────────────────────────
// Use as child of staggerContainer, or standalone with whileInView.

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_EXPO,
    },
  },
};

// Lighter, faster variant for small elements
export const fadeUpFast: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_EXPO },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_EXPO },
  },
};

// ─── Stagger containers ───────────────────────────────────────────────────────

/** Wrap a list/grid of motion children to stagger them. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

/** Tighter stagger for nav items or small lists. */
export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0,
    },
  },
};

/** Wider stagger for hero word/line reveals. */
export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// ─── Text line/word reveal (mask slide-up) ────────────────────────────────────
// Each word/line is wrapped in overflow-hidden; this slides it up from below.

export const textRevealLine: Variants = {
  hidden: {
    y: "110%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.85,
      ease: EASE_EXPO,
    },
  },
};

// Slightly faster for subheads
export const textRevealWord: Variants = {
  hidden: { y: "105%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.65, ease: EASE_EXPO },
  },
};

// ─── Scale reveal (cards, images) ────────────────────────────────────────────

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_EXPO },
  },
};

// ─── Slide in from left / right ───────────────────────────────────────────────

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE_EXPO },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE_EXPO },
  },
};

// ─── Card hover ───────────────────────────────────────────────────────────────

export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.02,
    y: -6,
    transition: SPRING_GENTLE,
  },
};

export const imageZoom = {
  rest: { scale: 1 },
  hover: {
    scale: 1.06,
    transition: { duration: 0.6, ease: EASE_EXPO },
  },
};

// ─── Page / section transition (used in layout) ───────────────────────────────

export const pageEnter: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_EXPO },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.3, ease: EASE_CIRC },
  },
};

// ─── Nav item ─────────────────────────────────────────────────────────────────

export const navItem: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_EXPO },
  },
};

// ─── Counter (used by AnimatedCounter) ───────────────────────────────────────
// Not a Variants object — exported for useTransform/useSpring use in component.
export const COUNTER_SPRING: Transition = {
  type: "spring",
  stiffness: 60,
  damping: 18,
  mass: 1,
};
