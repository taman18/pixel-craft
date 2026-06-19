"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A two-layer custom cursor: a small dot that follows exactly,
 * and a larger ring that springs behind it.
 * Grows and blends on hover over interactive elements.
 */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springConfig = { stiffness: 300, damping: 28, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const dotX = useSpring(rawX, { stiffness: 2000, damping: 60 });
  const dotY = useSpring(rawY, { stiffness: 2000, damping: 60 });

  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (reduced) return;

    document.body.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const enter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor-hover]")) setHovered(true);
    };
    const leave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor-hover]")) setHovered(false);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", enter, { passive: true });
    window.addEventListener("mouseout", leave, { passive: true });

    const frameId = frameRef.current;
    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", enter);
      window.removeEventListener("mouseout", leave);
      cancelAnimationFrame(frameId);
    };
  }, [reduced, rawX, rawY, visible]);

  if (reduced) return null;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full border border-ink/40 mix-blend-difference"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: hovered ? 48 : 24,
          height: hovered ? 48 : 24,
          borderColor: hovered ? "rgba(232,255,71,0.8)" : "rgba(245,245,240,0.4)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      />
      {/* Precise dot */}
      <motion.div
        className="pointer-events-none fixed z-[9999] h-1.5 w-1.5 rounded-full bg-volt"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
