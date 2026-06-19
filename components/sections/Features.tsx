"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUp, textRevealLine, staggerSlow } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SERVICES = [
  {
    number: "01",
    title: "Product Strategy",
    description: "We map your users, market, and constraints into a clear product vision — then validate it before a single line of code is written.",
    tags: ["Discovery", "Roadmap", "UX Research"],
  },
  {
    number: "02",
    title: "Design Systems",
    description: "Scalable component libraries built in Figma and code simultaneously. One source of truth, zero drift between design and production.",
    tags: ["Figma", "Tokens", "Storybook"],
  },
  {
    number: "03",
    title: "Frontend Engineering",
    description: "Performant, accessible, beautifully animated interfaces. We write the kind of code that scores 100 on Lighthouse and wins Awwwards.",
    tags: ["React", "Next.js", "Motion"],
  },
  {
    number: "04",
    title: "Full-Stack Development",
    description: "End-to-end delivery — APIs, databases, auth, payments, real-time — architected to scale without rewriting everything next year.",
    tags: ["Node.js", "PostgreSQL", "Cloud"],
  },
  {
    number: "05",
    title: "Growth & Analytics",
    description: "Instrumentation, A/B testing, and conversion optimisation baked in from day one — not bolted on after launch.",
    tags: ["Analytics", "A/B Testing", "SEO"],
  },
  {
    number: "06",
    title: "DevOps & Platform",
    description: "CI/CD pipelines, container orchestration, and zero-downtime deployments. Ship faster, break less.",
    tags: ["Docker", "Kubernetes", "Terraform"],
  },
];

export function Features() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.8", "end end"] });
  const headingY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-canvas py-20 md:py-32 lg:py-48"
      aria-labelledby="services-heading"
    >
      <div className="container-grid">
        <motion.p
          className="text-label mb-10 text-volt md:mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          What We Do
        </motion.p>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
          {/* Left: heading — sticky only on lg+ */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <motion.h2
              id="services-heading"
              className="font-display text-display-xl text-ink"
              style={{ y: headingY }}
              variants={staggerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
            >
              {["Our", "Services"].map((line, i) => (
                <span key={i} className="clip-text block">
                  <motion.span className="block" variants={textRevealLine}>
                    {line}{i === 1 && <span className="text-volt">.</span>}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            <motion.p
              className="mt-4 max-w-xs text-body-md text-ink-muted md:mt-6"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.3 }}
            >
              Six disciplines, one team. We embed deep in your product and stay until it ships — and beyond.
            </motion.p>
          </div>

          {/* Right: service rows */}
          <motion.div
            className="flex flex-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.number} service={service} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: (typeof SERVICES)[number];
  index: number;
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      className="group relative border-t border-ink/10 py-6 transition-colors duration-300 last:border-b hover:border-ink/20 md:py-8"
    >
      {/* Number + content grid — tighter on mobile */}
      <div className="grid grid-cols-[2.5rem_1fr] gap-4 md:grid-cols-[3rem_1fr] md:gap-6">
        <span className="text-label pt-1 text-ink-muted/40 transition-colors duration-300 group-hover:text-volt">
          {service.number}
        </span>
        <div>
          <h3 className="font-display text-display-md text-ink transition-colors duration-300 group-hover:text-volt">
            {service.title}
          </h3>
          <p className="mt-2 text-body-sm text-ink-muted md:mt-3 md:text-body-md">
            {service.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 md:mt-4 md:gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink/10 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-ink-muted md:px-3 md:py-1 md:text-[0.7rem]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <motion.div
        className="absolute left-0 top-0 h-[1px] w-full origin-left bg-volt"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />
    </motion.article>
  );
}
