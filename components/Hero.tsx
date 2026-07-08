"use client";

import { motion } from "framer-motion";
import Marquee from "@/components/Marquee";
import { EASE } from "@/lib/motion";
import { useStage } from "@/lib/Stage";

const LINES = [
  { text: "Software,", indent: "" },
  { text: "hung like", indent: "pl-[0.55em]" },
  { text: "paintings.", indent: "", italic: true },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const line = {
  hidden: { y: "115%" },
  visible: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

const fade = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay },
  }),
};

export default function Hero() {
  const { ready } = useStage();
  const state = ready ? "visible" : "hidden";

  return (
    <section aria-label="Introduction" className="flex min-h-svh flex-col justify-end pt-24">
      <div className="px-gutter">
        <motion.p
          variants={fade}
          custom={0.4}
          initial="hidden"
          animate={state}
          className="mb-10 text-meta uppercase tracking-[0.14em] text-umber sm:mb-14"
        >
          Atelier — a digital design studio
          <span className="hidden sm:inline"> · est. 2019, Jakarta & remote</span>
        </motion.p>

        <motion.h1
          variants={container}
          initial="hidden"
          animate={state}
          aria-label="Software, hung like paintings."
          className="font-display text-hero"
        >
          {LINES.map((l) => (
            <span
              key={l.text}
              aria-hidden="true"
              className="block overflow-hidden pb-[0.09em] -mb-[0.09em]"
            >
              <motion.span
                variants={line}
                className={`block will-change-transform ${l.indent} ${
                  l.italic ? "wonk italic pr-[0.06em] text-umber" : ""
                }`}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className="mt-12 flex flex-col justify-between gap-8 pb-14 sm:mt-16 sm:flex-row sm:items-end sm:pb-16">
          <motion.p
            variants={fade}
            custom={0.75}
            initial="hidden"
            animate={state}
            className="max-w-xs text-body text-umber"
          >
            Ten selected works in branding, web, motion and spatial design —
            curated, framed and hung in one long room.
          </motion.p>
          <motion.p
            variants={fade}
            custom={0.85}
            initial="hidden"
            animate={state}
            className="text-meta uppercase tracking-[0.14em] text-umber"
          >
            Scroll — the room is long
          </motion.p>
        </div>
      </div>

      <motion.div variants={fade} custom={0.95} initial="hidden" animate={state}>
        <Marquee />
      </motion.div>
    </section>
  );
}
