"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FAQ_BADGE_TEXT, FAQ_CONTACT_LABEL, FAQ_HEADING, FAQ_HELP_TEXT, FAQS } from "@/constants/faq";
import { FaqItem } from "@/components/ui/FaqItem";
import { fadeUp, staggerContainer, staggerSlow, textRevealLine } from "@/lib/motion";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);
  return (
    <section className="relative overflow-hidden bg-canvas pb-20 pt-28 md:pb-32 md:pt-36 lg:pb-48 lg:pt-48" aria-labelledby="faq-heading">
      <div className="fine-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" aria-hidden="true" />
      <div className="container-grid relative z-10"><div className="mx-auto max-w-4xl">
        <motion.div className="mb-10 text-center md:mb-16" variants={staggerSlow} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }}>
          <motion.p className="text-label mb-5 text-volt" variants={fadeUp}>{FAQ_BADGE_TEXT}</motion.p>
          <h2 id="faq-heading" className="font-display text-display-xl text-ink">
            <span className="clip-text block"><motion.span className="block" variants={textRevealLine}>{FAQ_HEADING.rest}</motion.span></span>
            <span className="clip-text block text-volt"><motion.span className="block" variants={textRevealLine}>{FAQ_HEADING.highlighted}</motion.span></span>
          </h2>
        </motion.div>
        <motion.div className="space-y-3" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-8%" }}>
          {FAQS.map((faq, index) => <FaqItem key={faq.question} faq={faq} index={index} isOpen={openIndex === index} onToggle={() => setOpenIndex(openIndex === index ? -1 : index)} />)}
        </motion.div>
        <motion.div className="mt-12 flex flex-col items-center text-center md:mt-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }}>
          <p className="mb-5 max-w-xl text-body-md text-ink-muted">{FAQ_HELP_TEXT}</p>
          <Link href="/contact" className="rounded-full bg-volt px-8 py-3.5 font-sans text-[0.9rem] font-semibold text-canvas shadow-volt-glow transition-colors hover:bg-volt-dim">{FAQ_CONTACT_LABEL} →</Link>
        </motion.div>
      </div></div>
    </section>
  );
}
