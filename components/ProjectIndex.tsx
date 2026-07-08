"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import ArtCover from "@/components/ArtCover";
import SectionHead from "@/components/SectionHead";
import { pad, type Project } from "@/data/projects";
import { EASE } from "@/lib/motion";

/** Text-first catalogue of the complete record. */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const fine = usePointerFine();

  return (
    <section id="catalogue" className="scroll-mt-14 px-gutter pt-section">
      <SectionHead index="02" name="Catalogue">
        The complete record, 2021 — 2025.
      </SectionHead>

      <div className="mt-14 sm:mt-20">
        <div
          aria-hidden="true"
          className="grid grid-cols-[2.75rem_1fr_3.5rem] gap-4 border-b border-ink/15 pb-3 text-meta uppercase tracking-[0.14em] text-umber sm:grid-cols-[3.5rem_1fr_10rem_4.5rem]"
        >
          <span>No.</span>
          <span>Project</span>
          <span className="hidden sm:block">Discipline</span>
          <span className="text-right">Year</span>
        </div>

        <ul onMouseLeave={() => setHovered(null)}>
          {projects.map((p, i) => (
            <Row
              key={p.slug}
              project={p}
              i={i}
              open={openSlug === p.slug}
              onToggle={() =>
                setOpenSlug((s) => (s === p.slug ? null : p.slug))
              }
              onHover={() => setHovered(p)}
            />
          ))}
        </ul>
      </div>

      {/* the open row already shows its cover — no need to trail a duplicate */}
      {fine && (
        <HoverPreview
          project={hovered && hovered.slug !== openSlug ? hovered : null}
        />
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Row({
  project: p,
  i,
  open,
  onToggle,
  onHover,
}: {
  project: Project;
  i: number;
  open: boolean;
  onToggle: () => void;
  onHover: () => void;
}) {
  const panelId = `catalogue-panel-${p.slug}`;
  return (
    <li className="border-b border-ink/15">
      <button
        type="button"
        onClick={onToggle}
        onMouseEnter={onHover}
        aria-expanded={open}
        aria-controls={panelId}
        className="group grid w-full grid-cols-[2.75rem_1fr_3.5rem] items-baseline gap-4 py-5 text-left sm:grid-cols-[3.5rem_1fr_10rem_4.5rem] sm:py-7"
      >
        <span
          aria-hidden="true"
          className="text-meta uppercase tracking-[0.14em] text-umber tabular-nums transition-colors duration-300 group-hover:text-oxide"
        >
          {pad(i + 1)}
        </span>
        <span>
          <span className="inline-block font-display text-index transition-transform duration-500 ease-(--ease-gallery) group-hover:translate-x-3">
            {p.title}
          </span>
          <span className="mt-1.5 block text-meta uppercase tracking-[0.14em] text-umber sm:hidden">
            {p.category}
          </span>
        </span>
        <span className="hidden text-meta uppercase tracking-[0.14em] text-umber sm:block">
          {p.category}
        </span>
        <span className="text-right text-meta tabular-nums tracking-[0.14em] text-umber">
          {p.year}
          <span
            aria-hidden="true"
            className={`ml-2 inline-block text-oxide transition-transform duration-500 ease-(--ease-gallery) ${
              open ? "rotate-45" : "group-hover:rotate-45"
            }`}
          >
            +
          </span>
        </span>
      </button>

      {/* Expanding dossier — CSS grid-rows keeps it dependency-free */}
      <div
        id={panelId}
        role="region"
        aria-label={`${p.title} details`}
        className="grid transition-[grid-template-rows] duration-700 ease-(--ease-gallery) motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-10 pt-1 sm:grid-cols-2 sm:gap-12">
            <div className="max-w-md">
              <p className="text-body">{p.blurb}</p>
              <ul className="mt-6 space-y-1.5">
                {p.services.map((s) => (
                  <li
                    key={s}
                    className="text-meta uppercase tracking-[0.14em] text-umber"
                  >
                    <span aria-hidden="true" className="mr-2 text-oxide">
                      ✳
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full max-w-xl sm:justify-self-end">
              {p.cover ? (
                <div className="relative aspect-[1400/956] overflow-hidden bg-linen">
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    fill
                    sizes="(min-width: 640px) 44vw, 92vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <ArtCover project={p} />
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */

/** Floating cover preview that trails the cursor over the catalogue. */
function HoverPreview({ project }: { project: Project | null }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 30, mass: 0.6 });
  const y = useSpring(my, { stiffness: 300, damping: 30, mass: 0.6 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
    >
      <motion.div style={{ x, y }} className="absolute left-0 top-0 will-change-transform">
        {/* static offset lives on this wrapper so Framer's transforms never fight it */}
        <div className="relative ml-7 w-[21rem] -translate-y-1/2 aspect-[1400/956]">
          <AnimatePresence>
            {project && (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-0"
              >
                {project.cover ? (
                  <div className="relative h-full w-full overflow-hidden bg-linen">
                    <Image
                      src={project.cover.src}
                      alt=""
                      fill
                      sizes="336px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <ArtCover project={project} className="h-full" />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function usePointerFine() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}
