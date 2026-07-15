"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HERO_IMAGES } from "@/constants/hero";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8, rotateY: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

const VOLT_GLOW = "rgba(216, 183, 106,";

export function HeroShowcase() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="relative h-[22rem] sm:h-[26rem] md:h-[30rem] lg:h-[34rem]"
      initial={reduced ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <div className="relative flex h-full w-full items-center justify-center">
        {/* Glow behind the showcase */}
        <motion.div
          className="absolute h-[20rem] w-[20rem] rounded-full bg-volt/10 blur-3xl sm:h-[24rem] sm:w-[24rem] lg:h-[26rem] lg:w-[26rem]"
          animate={reduced ? undefined : { scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Large Desktop Screen */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          whileHover={reduced ? undefined : { scale: 1.02 }}
          className="relative z-10 aspect-[16/10] w-full max-w-md overflow-hidden rounded-2xl border border-volt/20 bg-surface shadow-2xl lg:max-w-xl"
        >
          {/* Browser top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex h-7 items-center gap-1.5 border-b border-white/10 bg-white/5 px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          </div>
          <Image
            src={HERO_IMAGES.desktop.src}
            alt={HERO_IMAGES.desktop.alt}
            fill
            className="object-cover pt-7"
            sizes="(max-width: 768px) 100vw, 576px"
            priority
          />
          <motion.div
            animate={
              reduced
                ? undefined
                : {
                    boxShadow: [
                      `inset 0 0 20px ${VOLT_GLOW} 0)`,
                      `inset 0 0 40px ${VOLT_GLOW} 0.3)`,
                      `inset 0 0 20px ${VOLT_GLOW} 0)`,
                    ],
                  }
            }
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0"
          />
        </motion.div>

        {/* Floating Mobile Screen */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute -bottom-8 -right-4 z-20 sm:-bottom-10 sm:-right-6 lg:-right-10"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -16, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={reduced ? undefined : { scale: 1.06, zIndex: 40 }}
            className="relative aspect-[9/16] w-32 overflow-hidden rounded-[1.75rem] border-2 border-volt/30 bg-surface shadow-2xl sm:w-40"
          >
            <Image
              src={HERO_IMAGES.mobile.src}
              alt={HERO_IMAGES.mobile.alt}
              width={720}
              height={1520}
              className="absolute inset-x-0 top-0 h-auto w-full max-w-none"
              sizes="(max-width: 640px) 128px, 160px"
            />
            <motion.div
              animate={
                reduced
                  ? undefined
                  : {
                      boxShadow: [
                        `inset 0 0 16px ${VOLT_GLOW} 0)`,
                        `inset 0 0 28px ${VOLT_GLOW} 0.35)`,
                        `inset 0 0 16px ${VOLT_GLOW} 0)`,
                      ],
                    }
              }
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute inset-0"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
