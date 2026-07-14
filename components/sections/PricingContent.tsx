"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, staggerSlow, textRevealLine } from "@/lib/motion";
import { PricingCard } from "@/components/ui/PricingCard";
import { PRICING_PLANS } from "@/lib/data";

const FAQS = [
  { q: "Do prices include hosting?", a: "The Growth and Scale plans include free hosting setup on a fast Indian CDN. Domain registration costs extra (₹800–1500/yr)." },
  { q: "How long does delivery take?", a: "Starter: 7 days. Growth: 14–21 days. Scale: 4–8 weeks depending on scope." },
  { q: "Can I upgrade my plan later?", a: "Yes — you only pay the difference. We've designed plans to grow with your business." },
  { q: "Do you offer EMI?", a: "Yes. All plans can be split into 3 interest-free instalments. Ask us on WhatsApp." },
];

export function PricingContent() {
  return (
    <>
      {/* Hero */}
      <section className="bg-canvas pt-28 pb-12 md:pt-36 md:pb-16 lg:pt-48" aria-labelledby="pricing-heading">
        <div className="container-grid text-center">
          <motion.p className="text-label mb-4 text-volt md:mb-6" variants={fadeUp} initial="hidden" animate="visible">
            Investment Plans
          </motion.p>
          <motion.h1
            id="pricing-heading"
            className="font-display text-display-2xl text-ink"
            variants={staggerSlow}
            initial="hidden"
            animate="visible"
          >
            {["Clear Scope,", "Premium Delivery."].map((line, i) => (
              <span key={i} className="clip-text block">
                <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.p
            className="mx-auto mt-4 max-w-xl text-body-md text-ink-muted md:mt-6 md:text-body-lg"
            variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.6 }}
          >
            Fixed-scope packages for teams that want polished execution, clean handoff, and no vague agency surprises.
          </motion.p>
        </div>
      </section>

      {/* Cards — single col on mobile, 3-col on md+ */}
      <section className="bg-canvas pb-16 md:pb-24" aria-label="Pricing plans">
        <div className="container-grid">
          <motion.div
            className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:items-start"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.planName} plan={plan} />
            ))}
          </motion.div>

          {/* Guarantee */}
          <motion.div
            className="mt-10 flex flex-col items-center gap-2.5 text-center md:mt-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-volt/30 bg-volt/10 text-[0.78rem] font-bold text-volt md:h-11 md:w-11" aria-hidden="true">OK</span>
            <p className="text-[0.9rem] font-semibold text-ink md:text-body-md">7-Day Satisfaction Guarantee</p>
            <p className="max-w-sm text-[0.78rem] text-ink-muted md:max-w-md md:text-body-sm">
              Not happy within the first 7 days? Full refund, no questions asked.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-grid mx-auto max-w-2xl">
          <motion.h2
            id="faq-heading"
            className="mb-8 text-center font-display text-display-lg text-ink md:mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Common Questions
          </motion.h2>
          <motion.div
            className="flex flex-col gap-5 md:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {FAQS.map((faq) => (
              <motion.div key={faq.q} variants={fadeUp} className="border-b border-ink/10 pb-5 md:pb-6">
                <h3 className="text-[0.9rem] font-semibold text-ink md:text-[1rem]">{faq.q}</h3>
                <p className="mt-1.5 text-[0.78rem] text-ink-muted md:mt-2 md:text-body-sm">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
