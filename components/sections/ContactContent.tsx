"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerSlow, textRevealLine, fadeUp, staggerContainer } from "@/lib/motion";
import { LeadForm } from "@/components/ui/LeadForm";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, mailtoHref, whatsappHref } from "@/lib/contact";

const CONTACT_OPTIONS = [
  {
    icon: "WA",
    label: "WhatsApp",
    value: CONTACT_PHONE_DISPLAY,
    href: whatsappHref(),
    external: true,
  },
  {
    icon: "EM",
    label: "Email",
    value: CONTACT_EMAIL,
    href: mailtoHref(),
    external: false,
  },
  {
    icon: "IN",
    label: "Location",
    value: "Remote-first. Pan-India delivery.",
    href: null,
    external: false,
  },
];

export function ContactContent() {
  return (
    <>
      {/* Hero */}
      <section className="bg-canvas pt-28 pb-0 md:pt-36 lg:pt-48" aria-labelledby="contact-heading">
        <div className="container-grid">
          <motion.p className="text-label mb-4 text-volt md:mb-6" variants={fadeUp} initial="hidden" animate="visible">
            Get In Touch
          </motion.p>
          <motion.h1
            id="contact-heading"
            className="font-display text-display-2xl text-ink"
            variants={staggerSlow}
            initial="hidden"
            animate="visible"
          >
            {["Let's Build", "Something Great."].map((line, i) => (
              <span key={i} className="clip-text block">
                <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
              </span>
            ))}
          </motion.h1>
        </div>
      </section>

      {/* Form + sidebar — stack on mobile, side-by-side on lg */}
      <section className="bg-canvas py-12 pb-24 md:py-16 md:pb-32" aria-label="Contact form and details">
        <div className="container-grid grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px] lg:gap-16 xl:grid-cols-[1fr_420px]">

          {/* Form */}
          <motion.div
            className="rounded-2xl border border-ink/10 bg-surface p-5 md:p-8 lg:p-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="mb-5 font-display text-display-md text-ink md:mb-6">
              Free Consultation Request
            </h2>
            <LeadForm />
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            className="flex flex-col gap-6 md:gap-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Contact options */}
            <motion.div variants={fadeUp}>
              <h2 className="mb-4 font-display text-display-md text-ink md:mb-6">
                Reach Us Directly
              </h2>
              <div className="flex flex-col gap-3">
                {CONTACT_OPTIONS.map((opt) => (
                  <div key={opt.label} className="flex items-start gap-3 rounded-xl border border-ink/8 bg-surface p-3.5 md:gap-4 md:p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-volt/25 bg-volt/10 text-[0.68rem] font-bold tracking-wider text-volt md:h-11 md:w-11" aria-hidden="true">{opt.icon}</span>
                    <div>
                      <p className="text-label text-ink-muted">{opt.label}</p>
                      {opt.href ? (
                        <Link
                          href={opt.href}
                          target={opt.external ? "_blank" : undefined}
                          rel={opt.external ? "noopener noreferrer" : undefined}
                          className="link-underline mt-0.5 block text-[0.88rem] font-medium text-ink hover:text-volt md:text-[0.95rem]"
                        >
                          {opt.value}
                        </Link>
                      ) : (
                        <p className="mt-0.5 text-[0.88rem] text-ink md:text-[0.95rem]">{opt.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Response guarantee */}
            <motion.div variants={fadeUp} className="rounded-xl border border-volt/20 bg-volt/5 p-4 md:p-5">
              <p className="text-[0.88rem] font-semibold text-ink md:text-[0.9rem]">Response Guarantee</p>
              <p className="mt-1.5 text-[0.78rem] text-ink-muted md:text-body-sm">
                We reply to every inquiry within <strong className="text-ink">24 hours</strong> — usually much faster. For urgent projects, WhatsApp us directly.
              </p>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUp}>
              <p className="text-label mb-3 text-ink-muted md:mb-4">Follow Our Work</p>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {["LinkedIn", "Twitter", "Dribbble", "GitHub"].map((platform) => (
                  <Link
                    key={platform}
                    href="#"
                    className="rounded-lg border border-ink/10 px-3 py-1.5 font-sans text-[0.72rem] text-ink-muted transition-colors hover:border-volt/30 hover:text-volt md:text-[0.75rem]"
                    aria-label={`PixelCraft on ${platform}`}
                  >
                    {platform}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </section>
    </>
  );
}
