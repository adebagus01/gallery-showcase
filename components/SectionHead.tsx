"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

interface Props {
  index: string;
  name: string;
  children?: React.ReactNode;
  className?: string;
}

/** Numbered exhibition plaque that opens each section. */
export default function SectionHead({ index, name, children, className }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className={className}
    >
      <p className="border-t border-ink/15 pt-3 text-meta uppercase tracking-[0.14em] text-umber">
        <span className="text-oxide">({index})</span>
        <span className="ml-3">{name}</span>
      </p>
      {children ? (
        <h2 className="mt-8 max-w-[16em] font-display text-display">
          {children}
        </h2>
      ) : null}
    </motion.header>
  );
}
