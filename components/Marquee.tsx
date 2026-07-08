const ITEMS = ["Branding", "Web", "Motion", "Spatial"];

/** Continuous category ticker. Pure CSS; pauses under reduced motion. */
export default function Marquee() {
  // Each half must outsize ultra-wide viewports for a seamless -50% loop.
  const strip = Array.from({ length: 6 }, () => ITEMS).flat();
  return (
    <div className="overflow-hidden border-y border-ink/10 py-3.5">
      <p className="sr-only">Disciplines: {ITEMS.join(", ")}.</p>
      <div aria-hidden="true" className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {strip.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center text-meta uppercase tracking-[0.2em] text-umber"
              >
                <span className="px-5 text-oxide sm:px-8" aria-hidden="true">
                  ✳
                </span>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
