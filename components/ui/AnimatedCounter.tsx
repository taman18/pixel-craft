"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimatedCounterProps {
  /** The target number to count up to */
  value: number;
  /** Prefix displayed before the number, e.g. "$" */
  prefix?: string;
  /** Suffix displayed after the number, e.g. "+" or "K" */
  suffix?: string;
  /** Number of decimal places. Default: 0 */
  decimals?: number;
  className?: string;
}

/**
 * Counts from 0 to `value` when it enters the viewport.
 * Uses a spring so it eases in and overshoots slightly before landing.
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, {
    stiffness: 55,
    damping: 16,
    mass: 1,
  });

  useEffect(() => {
    if (inView) {
      motionVal.set(reduced ? value : value);
    }
  }, [inView, value, motionVal, reduced]);

  // Update DOM directly to avoid React re-render on every RAF tick
  useEffect(() => {
    if (reduced) return;
    const unsubscribe = spring.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent =
          prefix + v.toFixed(decimals) + suffix;
      }
    });
    return unsubscribe;
  }, [spring, prefix, suffix, decimals, reduced]);

  if (reduced) {
    return (
      <span className={className}>
        {prefix}{value.toFixed(decimals)}{suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}0{suffix}
    </span>
  );
}
