"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import SectionHead from "@/components/SectionHead";

/* Words wrapped in *asterisks* render as oxide emphasis. */
const TEXT =
  "Most software is made to be used and forgotten. We make *the* *other* *kind* — interfaces with a point of view, motion with manners, typography that can hold a wall. If a screen cannot be *hung,* it is not finished.";

const WORDS = TEXT.split(" ").map((raw) => ({
  word: raw.replaceAll("*", ""),
  italic: raw.startsWith("*"),
}));

/** Wall text — a statement revealed word by word as it is read into view. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.45"],
  });

  return (
    <section id="wall-text" className="scroll-mt-14 px-gutter pt-section pb-section">
      <SectionHead index="03" name="Wall Text" />
      <p
        ref={ref}
        className="mt-12 max-w-[26ch] font-display font-medium text-wall sm:mt-16"
      >
        <span className="sr-only">{TEXT.replaceAll("*", "")}</span>
        <span aria-hidden="true">
          {WORDS.map((w, i) => (
            <Word
              key={i}
              index={i}
              total={WORDS.length}
              progress={scrollYProgress}
              reduced={!!reduced}
              {...w}
            />
          ))}
        </span>
      </p>
      <p className="mt-12 text-meta uppercase tracking-[0.14em] text-umber">
        — Zerolab, wall text · set in Bricolage Grotesque & Archivo
      </p>
    </section>
  );
}

function Word({
  word,
  italic,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  italic: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  // Rest at 0 (not dim grey): axe audits visual contrast of half-revealed
  // words, and the writing-itself-in effect reads better anyway.
  const start = (index / total) * 0.88;
  const opacity = useTransform(progress, [start, start + 0.1], [0, 1]);
  return (
    <motion.span
      style={{ opacity: reduced ? 1 : opacity }}
      className={italic ? "text-oxide" : undefined}
    >
      {word}{" "}
    </motion.span>
  );
}
