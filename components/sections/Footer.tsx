"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { CONTACT_EMAIL, mailtoHref } from "@/lib/contact";

const FOOTER_LINKS = {
  Services: ["Product Strategy", "Design Systems", "Frontend Engineering", "Full-Stack Development", "Growth & Analytics", "DevOps & Platform"],
  Company: ["About", "Work", "Process", "Careers", "Blog"],
  Connect: ["Twitter / X", "LinkedIn", "GitHub", "Dribbble"],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas pb-10 pt-16 md:pt-24 md:pb-12" aria-label="Site footer">
      <div className="container-grid">
        {/* Top grid: brand + 3 link columns */}
        <div className="grid grid-cols-2 gap-10 border-t border-ink/10 pt-12 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-16 md:pt-16">
          {/* Brand — spans full width on mobile */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="font-display text-[2rem] leading-none tracking-wide text-ink md:text-[2.5rem]"
              aria-label="PixelCraft home"
            >
              PIXEL<span className="text-volt">CRAFT</span>
            </Link>
            <p className="mt-3 max-w-[260px] text-body-sm text-ink-muted md:mt-4">
              A digital studio crafting exceptional products since 2019. Remote-first, globally delivered.
            </p>
            <a
              href={mailtoHref()}
              className="link-underline mt-4 inline-block text-body-sm font-medium text-ink transition-colors hover:text-volt md:mt-6"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          {/* Link columns — each in its own cell */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <motion.div
              key={category}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
            >
              <p className="text-label mb-4 text-ink-muted md:mb-5">{category}</p>
              <ul className="flex flex-col gap-2.5 md:gap-3">
                {links.map((link) => (
                  <motion.li key={link} variants={fadeUp}>
                    <a href="#" className="link-underline text-[0.8rem] text-ink-muted transition-colors hover:text-ink md:text-body-sm">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Watermark wordmark */}
        <div className="pointer-events-none mt-12 select-none overflow-hidden md:mt-20" aria-hidden="true">
          <p className="font-display text-[clamp(3rem,12vw,14rem)] leading-none tracking-tight text-ink/[0.03]">
            PIXELCRAFT
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col gap-3 border-t border-ink/8 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-8 md:pt-8">
          <p className="text-[0.75rem] text-ink-muted md:text-body-sm">
            © {year} PixelCraft Studio. All rights reserved.
          </p>
          <div className="flex gap-4 md:gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a key={item} href="#" className="link-underline text-[0.75rem] text-ink-muted transition-colors hover:text-ink md:text-body-sm">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
