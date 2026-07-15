"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Faq } from "@/constants/faq";
import { EASE_EXPO, fadeUpFast } from "@/lib/motion";

interface FaqItemProps { faq: Faq; isOpen: boolean; onToggle: () => void; index: number; }

export function FaqItem({ faq, isOpen, onToggle, index }: FaqItemProps) {
  const answerId = `faq-answer-${index}`;
  return (
    <motion.article variants={fadeUpFast} className={`overflow-hidden rounded-2xl border transition-colors duration-350 ${isOpen ? "border-volt/35 bg-surface-2" : "border-ink/10 bg-surface hover:border-ink/20"}`}>
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={isOpen} aria-controls={answerId} className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7 sm:py-6">
          <span className="font-sans text-[0.95rem] font-medium leading-snug text-ink sm:text-[1.05rem]">{faq.question}</span>
          <span className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${isOpen ? "border-volt bg-volt text-canvas" : "border-ink/15 text-ink-muted"}`} aria-hidden="true">
            <span className="absolute h-px w-3 bg-current" />
            <span className={`absolute h-3 w-px bg-current transition-transform duration-350 ${isOpen ? "rotate-90" : ""}`} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div id={answerId} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE_EXPO }}>
            <p className="max-w-3xl px-5 pb-6 pr-16 text-body-sm text-ink-muted sm:px-7 sm:pb-7 sm:pr-20 sm:text-body-md">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
