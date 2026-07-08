"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { useStage } from "@/lib/Stage";
import { useSmoothScroll } from "@/lib/SmoothScroll";

const LINKS = [
  { label: "Room", href: "#room" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Wall text", href: "#wall-text", quiet: true },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const { ready } = useStage();
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-ink/10 bg-bone" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="flex h-14 items-center justify-between px-gutter"
      >
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="font-display text-lg tracking-tight"
        >
          Atelier<span className="text-oxide">®</span>
        </a>
        <ul className="flex items-center gap-5 sm:gap-8">
          {LINKS.map((l) => (
            <li key={l.href} className={l.quiet ? "hidden sm:block" : ""}>
              <a
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="relative text-meta uppercase tracking-[0.14em] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-(--ease-gallery) hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
