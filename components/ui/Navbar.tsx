"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { staggerFast, navItem } from "@/lib/motion";
import { whatsappHref } from "@/lib/contact";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <motion.header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-ink/10 bg-canvas/88 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
    >
      <div className="container-grid flex h-16 items-center justify-between lg:h-20">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-[1.45rem] leading-none tracking-wide text-ink"
          aria-label="PixelCraft home"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-volt shadow-[0_0_18px_rgba(216,183,106,0.45)]" aria-hidden="true" />
          PIXEL<span className="text-volt">CRAFT</span>
        </Link>

        {/* Desktop nav — lg+ only */}
        <motion.nav
          className="hidden items-center gap-8 lg:flex"
          variants={staggerFast}
          initial="hidden"
          animate="visible"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <motion.div key={link.label} variants={navItem}>
              <Link
                href={link.href}
                className={`link-underline text-body-sm font-medium transition-colors ${
                  pathname === link.href ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        {/* Desktop CTAs — lg+ only */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-5 py-2.5 font-sans text-[0.85rem] font-semibold text-ink transition-colors hover:border-volt/50 hover:text-volt"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon />
            Talk to us
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-volt px-6 py-2.5 font-sans text-[0.85rem] font-semibold text-canvas shadow-[0_12px_32px_rgba(216,183,106,0.18)] transition-colors hover:bg-volt-dim"
          >
            Start a Build
          </Link>
        </div>

        {/* Hamburger — visible on mobile + tablet (below lg) */}
        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className={`block h-[1.5px] w-6 bg-ink transition-transform duration-300 ${menuOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-ink transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-ink transition-transform duration-300 ${menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Drawer menu — mobile + tablet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="absolute left-0 top-16 w-full border-b border-ink/10 bg-canvas/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="container-grid flex flex-col gap-4 py-8 md:gap-5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-display text-[2rem] leading-none transition-colors md:text-[2.5rem] ${
                    pathname === link.href ? "text-volt" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-6 py-3 font-sans font-semibold text-ink sm:w-auto"
                >
                  <WhatsAppIcon /> Talk to us
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center justify-center rounded-full bg-volt px-6 py-3 font-sans font-semibold text-canvas sm:w-auto"
                >
                  Start a Build
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
