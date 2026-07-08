"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { useStage } from "@/lib/Stage";
import { useSmoothScroll } from "@/lib/SmoothScroll";

const SEEN_KEY = "atelier:intro-seen";
const COUNT_MS = 700;

type Phase = "counting" | "exiting" | "done";

export default function Preloader() {
  const { setReady } = useStage();
  const { stop, start } = useSmoothScroll();
  const reduced = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("counting");
  const [count, setCount] = useState(0);
  const rafRef = useRef(0);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    cancelAnimationFrame(rafRef.current);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private browsing */
    }
    setCount(100);
    setPhase("exiting");
    setReady(true); // hero lines rise while the curtain lifts
  }, [setReady]);

  // Returning visitors skip the moment entirely.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (seen) {
      finishedRef.current = true;
      setPhase("done");
      setReady(true);
    }
  }, [setReady]);

  // Counter
  useEffect(() => {
    if (phase !== "counting" || finishedRef.current) return;
    if (reduced) {
      const t = setTimeout(finish, 350);
      return () => clearTimeout(t);
    }
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / COUNT_MS);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, reduced, finish]);

  // Hold the page still while the curtain is down.
  useEffect(() => {
    if (phase === "counting") {
      stop();
      return () => start();
    }
    if (phase === "exiting") start();
  }, [phase, stop, start]);

  // Skippable: click or Escape.
  useEffect(() => {
    if (phase !== "counting") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, finish]);

  if (phase === "done") return null;

  return (
    <motion.div
      id="preloader"
      role="status"
      aria-label="Atelier is opening"
      onClick={finish}
      initial={false}
      animate={
        phase === "exiting" ? (reduced ? { opacity: 0 } : { y: "-100%" }) : {}
      }
      transition={{ duration: 0.65, ease: EASE }}
      onAnimationComplete={() => phase === "exiting" && setPhase("done")}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between bg-ink px-gutter py-8 text-bone will-change-transform"
    >
      <p className="text-meta uppercase text-bone/60">
        A gallery of digital work
      </p>
      <p className="font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-none tracking-[-0.02em]">
        Atelier
        <span className="align-top text-[0.45em] leading-none text-oxide">®</span>
      </p>
      <div className="flex items-end justify-between">
        <span className="text-meta uppercase text-bone/60">
          Click to skip
        </span>
        <span
          aria-hidden="true"
          className="font-display text-4xl tabular-nums sm:text-5xl"
        >
          {String(count).padStart(3, "0")}
        </span>
      </div>
    </motion.div>
  );
}
