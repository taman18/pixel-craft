"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { LeadForm } from "@/components/ui/LeadForm";
import { SERVICES } from "@/lib/data";

export function ServicesContent() {
  return (
    <>
      {/* Services grid */}
      <section className="bg-canvas pb-20 md:pb-32" aria-label="All services">
        <div className="container-grid">
          <motion.div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            {SERVICES.map((service) => (
              <motion.div key={service.title} variants={fadeUp}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Inline lead form */}
      <section className="bg-surface py-16 md:py-24" aria-labelledby="services-form-heading">
        <div className="container-grid grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Copy */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            <p className="text-label mb-3 text-volt md:mb-4">Ready to Start?</p>
            <h2 id="services-form-heading" className="font-display text-display-lg text-ink">
              Tell Us What You Need
            </h2>
            <p className="mt-3 text-body-md text-ink-muted md:mt-4 md:text-body-lg">
              Fill in the form and we&apos;ll get back to you with a custom quote within 24 hours. No commitment required.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5 md:mt-8 md:gap-3">
              {["Free consultation call", "Custom quote in 24 hrs", "No hidden charges", "Money-back guarantee"].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-body-sm text-ink md:text-body-md">
                  <span className="text-volt" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Form */}
          <motion.div
            className="rounded-2xl border border-ink/10 bg-surface-2 p-5 md:p-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.15 }}
          >
            <LeadForm />
          </motion.div>
        </div>
      </section>
    </>
  );
}
