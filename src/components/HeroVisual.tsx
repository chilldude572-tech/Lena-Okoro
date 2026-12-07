"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { heroSeal, images } from "@/data/content";

export function HeroVisual() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -50]);
  const drop = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 60]);
  const float = reduce ? undefined : { y: [0, -9, 0] };

  return (
    <div className="relative mx-auto w-full max-w-md pb-10 lg:ml-auto">
      <div aria-hidden className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-full rounded-t-[999px] border border-clay/60" />

      <motion.div style={{ y: lift }} className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-sand-deep">
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={images.portrait.src} alt={images.portrait.alt} fill priority sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: drop }}
        className="absolute -bottom-2 -left-5 h-28 w-28 overflow-hidden rounded-full border-4 border-sand bg-sand-deep sm:-left-9 sm:h-36 sm:w-36"
      >
        <Image src={images.workspace.src} alt="" fill sizes="144px" className="object-cover" />
      </motion.div>

      <motion.svg
        aria-hidden
        viewBox="0 0 120 120"
        className="absolute -right-2 top-12 h-28 w-28 rounded-full bg-clay-dark text-sand sm:-right-6 sm:h-32 sm:w-32"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id="seal-path" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
        </defs>
        <text fill="currentColor" fontSize="9.5" letterSpacing="1.5" className="font-sans uppercase">
          <textPath href="#seal-path" textLength="262" lengthAdjust="spacing">{heroSeal}</textPath>
        </text>
        <circle cx="60" cy="60" r="5" fill="currentColor" />
      </motion.svg>

      <motion.div
        animate={float}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-1 bottom-14 max-w-[13rem] bg-sand px-5 py-4 shadow-[0_18px_40px_-20px_rgba(31,28,25,0.45)] sm:-right-8"
      >
        <p className="font-serif text-3xl leading-none">140+</p>
        <p className="mt-1 text-xs text-ink-soft">founders and creators coached</p>
      </motion.div>
    </div>
  );
}
