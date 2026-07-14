"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { useMagneticEffect } from "@/hooks/useMagneticEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: React.ReactNode;
  /** Visual variant. Default: "primary" */
  variant?: "primary" | "outline" | "ghost";
  /** How strongly it follows the cursor. Default: 0.35 */
  strength?: number;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
}

/**
 * A button that magnetically follows the cursor on hover.
 * Use variant="primary" for the main CTA (volt background).
 */
export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, variant = "primary", strength = 0.35, className = "", onClick, type = "button", disabled, ...ariaProps }) => {
    const reduced = useReducedMotion();
    const { ref, x, y, magneticProps } = useMagneticEffect({ strength: reduced ? 0 : strength });

    const baseClasses =
      "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-sans font-semibold text-[0.88rem] tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas select-none";

    const variantClasses: Record<string, string> = {
      primary: "bg-volt text-canvas px-8 py-3.5 shadow-[0_16px_40px_rgba(216,183,106,0.18)] hover:bg-volt-dim",
      outline: "border border-ink/15 bg-ink/[0.03] text-ink px-8 py-3.5 hover:border-volt/60 hover:text-volt",
      ghost: "text-ink px-4 py-2 hover:text-volt",
    };

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        style={{ x, y }}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        onMouseMove={magneticProps.onMouseMove as React.MouseEventHandler<HTMLButtonElement>}
        onMouseLeave={magneticProps.onMouseLeave as React.MouseEventHandler<HTMLButtonElement>}
        onClick={onClick}
        type={type}
        disabled={disabled}
        {...ariaProps}
      >
        {children}
      </motion.button>
    );
  }
);

MagneticButton.displayName = "MagneticButton";
