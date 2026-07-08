"use client";

import { useEffect, useState } from "react";
import MagneticButton from "@/components/MagneticButton";
import { useSmoothScroll } from "@/lib/SmoothScroll";

const FLOOR_PLAN = [
  { label: "The Long Room", href: "#room" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Wall text", href: "#wall-text" },
];

const ELSEWHERE = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Are.na", href: "https://are.na" },
  { label: "Read.cv", href: "https://read.cv" },
];

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer id="contact" className="scroll-mt-14 bg-ink text-bone">
      <div className="px-gutter pt-20 sm:pt-28">
        <div className="flex flex-col justify-between gap-12 border-b border-bone/15 pb-16 lg:flex-row lg:items-end">
          <h2 className="max-w-[11em] font-display text-display">
            Have a wall that needs&nbsp;work?
          </h2>
          <MagneticButton href="mailto:hello@zerolab.studio">
            Start a<br />
            project ↗
          </MagneticButton>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-3">
          <nav aria-label="Floor plan">
            <p className="text-meta uppercase tracking-[0.14em] text-bone/60">
              Floor plan
            </p>
            <ul className="mt-4 space-y-2">
              {FLOOR_PLAN.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(l.href);
                    }}
                    className="relative text-body after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-(--ease-gallery) hover:after:scale-x-100 focus-visible:after:scale-x-100"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-meta uppercase tracking-[0.14em] text-bone/60">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2">
              {ELSEWHERE.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="relative text-body after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-(--ease-gallery) hover:after:scale-x-100 focus-visible:after:scale-x-100"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:text-right">
            <p className="text-meta uppercase tracking-[0.14em] text-bone/60">
              The studio clock
            </p>
            <p className="mt-4 text-body tabular-nums" suppressHydrationWarning>
              Jakarta — {time ?? "··:··:··"} <span className="text-bone/60">GMT+7</span>
            </p>
            <p className="mt-2 max-w-xs text-body text-bone/60 sm:ml-auto">
              Every project shown here is a fiction, hung with care.
            </p>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, cropped at the floor line */}
      <div aria-hidden="true" className="overflow-hidden px-gutter">
        <p className="translate-y-[13%] select-none font-display text-[clamp(4.5rem,19.5vw,24rem)] leading-[0.8] tracking-[-0.03em]">
          Zerolab
          <span className="align-top text-[0.4em] leading-none text-oxide">®</span>
        </p>
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t border-bone/10 px-gutter py-5 text-meta uppercase tracking-[0.14em] text-bone/60">
        <span>© 2026 Zerolab — a fictional studio</span>
        <span>Jakarta & remote</span>
      </div>
    </footer>
  );
}
