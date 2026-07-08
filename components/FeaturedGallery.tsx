"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import SectionHead from "@/components/SectionHead";
import { pad, type Project } from "@/data/projects";
import { EASE } from "@/lib/motion";

/**
 * The Long Room — the signature moment. On desktop the section pins and the
 * five covers travel horizontally, edge to edge, like canvases in a corridor.
 * On mobile (or with reduced motion) it hangs them as a quiet vertical stack.
 */
export default function FeaturedGallery({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();
  const [room, setRoom] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setRoom(mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  return (
    <section id="room" className="scroll-mt-14">
      <div className="px-gutter pb-12 pt-section sm:pb-16">
        <SectionHead index="01" name="The Long Room">
          Five works, hung edge to&nbsp;edge.
        </SectionHead>
      </div>
      {room ? (
        <HorizontalRoom projects={projects} />
      ) : (
        <StackedRoom projects={projects} />
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */

function HorizontalRoom({ projects }: { projects: Project[] }) {
  const runway = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setShift(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: runway,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift]);

  return (
    <div
      ref={runway}
      style={{ height: shift ? `calc(100vh + ${shift}px)` : "420vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-linen">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex h-full items-center gap-[6vw] px-[7vw] will-change-transform"
        >
          {projects.map((p, i) => (
            <RoomPanel key={p.slug} project={p} i={i} progress={scrollYProgress} />
          ))}
          <EndPlaque />
        </motion.div>

        {/* room progress */}
        <div className="absolute inset-x-[7vw] bottom-8 h-px bg-ink/15">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full origin-left bg-ink"
          />
        </div>
      </div>
    </div>
  );
}

function RoomPanel({
  project: p,
  i,
  progress,
}: {
  project: Project;
  i: number;
  progress: MotionValue<number>;
}) {
  // Gentle counter-drift inside the frame while the room travels (~7% total).
  const drift = useTransform(progress, [0, 1], ["-3.5%", "3.5%"]);

  return (
    <figure className="w-[min(74vw,88vh)] shrink-0">
      <div className="relative aspect-[1400/956] overflow-hidden bg-bone">
        <motion.div
          style={{ x: drift }}
          initial={{ scale: 1.14 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.3, ease: EASE }}
          className="absolute -inset-[6%] will-change-transform"
        >
          <Image
            src={p.cover!.src}
            alt={p.cover!.alt}
            fill
            sizes="(min-width: 1024px) 74vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
      <Plaque project={p} i={i} />
    </figure>
  );
}

function Plaque({ project: p, i }: { project: Project; i: number }) {
  return (
    <figcaption className="mt-5 border-t border-ink/15 pt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-display text-plaque">
          <span className="mr-3 text-meta uppercase tracking-[0.14em] text-oxide align-middle">
            No. {pad(i + 1)}
          </span>
          {p.title}
        </p>
        <p className="text-meta uppercase tracking-[0.14em] text-umber">
          {p.category}, {p.year}
        </p>
      </div>
      <p className="mt-2 max-w-md text-body text-umber">{p.blurb}</p>
    </figcaption>
  );
}

function EndPlaque() {
  return (
    <div className="flex w-[30vw] shrink-0 flex-col justify-center pr-[4vw]">
      <p className="font-display text-display text-ink">
        End of<br />
        <em className="wonk italic text-umber">the room.</em>
      </p>
      <p className="mt-6 text-meta uppercase tracking-[0.14em] text-umber">
        The full catalogue continues below ↓
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function StackedRoom({ projects }: { projects: Project[] }) {
  return (
    <div className="space-y-14 bg-linen px-gutter py-14 sm:space-y-20 sm:py-20">
      {projects.map((p, i) => (
        <figure key={p.slug}>
          <div className="relative aspect-[1400/956] overflow-hidden bg-bone">
            <motion.div
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.1, ease: EASE }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={p.cover!.src}
                alt={p.cover!.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <Plaque project={p} i={i} />
        </figure>
      ))}
    </div>
  );
}
