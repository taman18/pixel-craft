import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Override defaults — everything goes through our scale
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      // ─── Color palette ───────────────────────────────────────────
      colors: {
        // Backgrounds
        canvas: "#07090D",       // executive near-black page bg
        surface: "#10141B",      // card/section surface
        "surface-2": "#171D26", // elevated surface
        // Foregrounds
        ink: "#F8F4EA",          // primary text (warm white)
        "ink-muted": "#9BA3AF",  // secondary / muted text
        // Accents
        volt: "#D8B76A",         // champagne primary accent
        "volt-dim": "#B99445",   // hover/dim accent
      },

      // ─── Typography ───────────────────────────────────────────────
      fontFamily: {
        display: ["var(--font-bebas)", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display scale — set via CSS clamp in globals.css
        // These are fallbacks; the real scale uses clamp utilities
        "display-2xl": ["clamp(4rem,10vw,10rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(3rem,7vw,7rem)", { lineHeight: "0.92", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem,5vw,5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem,3.5vw,3.5rem)", { lineHeight: "1", letterSpacing: "-0.015em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        "body-md": ["1rem", { lineHeight: "1.65" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        "label": ["0.75rem", { lineHeight: "1", letterSpacing: "0.12em" }],
      },

      // ─── Spacing (8px base) ───────────────────────────────────────
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
        "38": "9.5rem",
        "42": "10.5rem",
        "46": "11.5rem",
        "50": "12.5rem",
        "section": "clamp(5rem, 10vw, 10rem)",
      },

      // ─── Animation ────────────────────────────────────────────────
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "circ-out": "cubic-bezier(0, 0.55, 0.45, 1)",
      },
      transitionDuration: {
        "250": "250ms",
        "350": "350ms",
        "600": "600ms",
        "800": "800ms",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 30s) linear infinite",
        "fade-in": "fade-in 0.6s ease-expo-out both",
      },

      // ─── Box shadow ───────────────────────────────────────────────
      boxShadow: {
        "card-hover": "0 24px 70px rgba(0,0,0,0.42), 0 0 0 1px rgba(216,183,106,0.14)",
        "volt-glow": "0 22px 70px rgba(216,183,106,0.12)",
      },

      // ─── Border radius ────────────────────────────────────────────
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [
    // Utility to hide scrollbar
    plugin(({ addUtilities }) => {
      addUtilities({
        ".scrollbar-none": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
          "&::-webkit-scrollbar": { display: "none" },
        },
        ".text-balance": { "text-wrap": "balance" },
        ".will-change-transform": { "will-change": "transform" },
      });
    }),
  ],
};

export default config;
