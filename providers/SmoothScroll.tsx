"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type WindowWithLenis = typeof window & { __lenis?: Lenis };

/**
 * Initialises Lenis smooth scroll and ties it to the browser's RAF loop.
 * Wraps the app — place in layout.tsx above everything else.
 *
 * When prefers-reduced-motion is set, Lenis is not initialised (native scroll).
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number>(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    (window as WindowWithLenis).__lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }
    rafRef.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafRef.current);
      lenis.destroy();
      (window as WindowWithLenis).__lenis = undefined;
    };
  }, [reduced]);

  return <>{children}</>;
}
