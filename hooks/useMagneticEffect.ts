"use client";

import { useRef, useCallback } from "react";
import { useSpring, useMotionValue } from "framer-motion";
import { SPRING_MAGNETIC } from "@/lib/motion";

interface MagneticOptions {
  /** How far (in px) the element can travel toward the pointer. Default: 0.35 */
  strength?: number;
}

/**
 * Returns refs and motion values to attach magnetic behavior to an element.
 * The element follows the cursor on hover and springs back on leave.
 *
 * Usage:
 *   const { ref, x, y } = useMagneticEffect();
 *   <motion.button ref={ref} style={{ x, y }}>...</motion.button>
 */
export function useMagneticEffect({ strength = 0.35 }: MagneticOptions = {}) {
  const ref = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, SPRING_MAGNETIC);
  const y = useSpring(rawY, SPRING_MAGNETIC);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      rawX.set((e.clientX - cx) * strength);
      rawY.set((e.clientY - cy) * strength);
    },
    [rawX, rawY, strength]
  );

  const onMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const magneticProps = {
    onMouseMove: onMouseMove as unknown as React.MouseEventHandler,
    onMouseLeave: onMouseLeave as unknown as React.MouseEventHandler,
  };

  return { ref, x, y, magneticProps };
}
