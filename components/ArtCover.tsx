import type { Project } from "@/data/projects";

/**
 * Art-directed typographic cover for archive projects without photography —
 * a flat colour field with a plaque row and a cropped display glyph.
 */
export default function ArtCover({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const art = project.art!;
  return (
    <div
      role="img"
      aria-label={`${project.title} — ${art.note}.`}
      style={{ backgroundColor: art.bg, color: art.fg }}
      className={`@container relative flex aspect-[1400/956] flex-col justify-between overflow-hidden p-[5%] ${className}`}
    >
      <div className="flex items-baseline justify-between text-[3cqw] uppercase tracking-[0.16em]">
        <span>{project.title}</span>
        <span>{project.year}</span>
      </div>
      <div>
        <div className="h-px w-full bg-current opacity-30" />
        <p
          aria-hidden="true"
          className="wonk -mb-[0.26em] mt-[0.05em] font-display text-[26cqw] italic leading-none tracking-[-0.02em]"
        >
          {art.glyph}
        </p>
      </div>
    </div>
  );
}
