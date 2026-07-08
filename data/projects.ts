export type Category = "Branding" | "Web" | "Motion" | "Spatial";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  year: number;
  /** One-line description shown in plaques and the catalogue. */
  blurb: string;
  services: string[];
  /** Hangs in the Long Room (horizontal gallery). */
  featured?: boolean;
  /** Real cover artwork, 1400 × 956. */
  cover?: { src: string; alt: string };
  /** Art-directed typographic cover for archive projects without photography. */
  art?: { bg: string; fg: string; glyph: string; note: string };
}

/** Shared aspect ratio of all cover artwork. */
export const COVER_RATIO = "1400 / 956";

export const projects: Project[] = [
  {
    slug: "calibre-01",
    title: "Calibre-01",
    category: "Motion",
    year: 2025,
    featured: true,
    blurb: "Launch film and product site for a keyboard that grew a second screen.",
    services: ["Art direction", "CGI & launch film", "Product site"],
    cover: {
      src: "/covers/calibre-01.webp",
      alt: "Calibre-01 mechanical keyboard with a built-in touchscreen strip of app icons, held up in one hand against a lilac backdrop.",
    },
  },
  {
    slug: "finova",
    title: "Finova",
    category: "Web",
    year: 2025,
    featured: true,
    blurb: "A financial architecture platform, dressed for the dark.",
    services: ["Design system", "Marketing site", "Motion design"],
    cover: {
      src: "/covers/finova.webp",
      alt: "Finova landing page on a floating tablet in a deep indigo scene, beside a panel of real-time event webhooks.",
    },
  },
  {
    slug: "krool",
    title: "Krool",
    category: "Web",
    year: 2024,
    featured: true,
    blurb: "An agentic CRM where the busywork does itself.",
    services: ["Product design", "Design system", "AI patterns"],
    cover: {
      src: "/covers/krool.webp",
      alt: "Krool CRM dashboard on a tablet held up to the light — cream interface, lead analytics, and an amber assistant panel.",
    },
  },
  {
    slug: "boxify",
    title: "Boxify",
    category: "Web",
    year: 2024,
    featured: true,
    blurb: "Self-storage, rebooked as a consumer app.",
    services: ["Mobile app design", "Booking flows", "Campaign design"],
    cover: {
      src: "/covers/boxify.webp",
      alt: "Boxify storage app on a phone in hand — search bar, service shortcuts and a green holiday promo card.",
    },
  },
  {
    slug: "findmentor",
    title: "FindMentor",
    category: "Web",
    year: 2023,
    featured: true,
    blurb: "A mentorship platform that keeps score of your streaks.",
    services: ["Web app design", "Design system", "Brand refresh"],
    cover: {
      src: "/covers/findmentor.webp",
      alt: "FindMentor dashboard on a laptop — assignments, a five-day learning streak and recommended mentors, set on a lavender desk.",
    },
  },
  {
    slug: "vitrine",
    title: "Vitrine",
    category: "Branding",
    year: 2023,
    blurb: "Identity for a Paris vintage-furniture dealer with museum ambitions.",
    services: ["Identity", "Art direction", "Print"],
    art: {
      bg: "#582f24",
      fg: "#ede4d7",
      glyph: "Vi.",
      note: "an oxblood field with a cropped serif monogram",
    },
  },
  {
    slug: "halcyon-days",
    title: "Halcyon Days",
    category: "Motion",
    year: 2023,
    blurb: "Title sequence and stings for a conference on designing slowly.",
    services: ["Title design", "Animation", "Sound direction"],
    art: {
      bg: "#5e6c77",
      fg: "#f2efe7",
      glyph: "Hal.",
      note: "a slate-blue field, titles set like end credits",
    },
  },
  {
    slug: "terra-firma",
    title: "Terra Firma",
    category: "Spatial",
    year: 2022,
    blurb: "A walk-through WebGL archive for a landscape photographer.",
    services: ["WebGL", "Interaction design", "3D"],
    art: {
      bg: "#49523f",
      fg: "#e9e5d8",
      glyph: "T.F.",
      note: "a moss-green field with surveyor's initials",
    },
  },
  {
    slug: "mono-no-aware",
    title: "Mono no Aware",
    category: "Branding",
    year: 2022,
    blurb: "A type foundry identity that drifts with the seasons.",
    services: ["Identity", "Type design", "Web"],
    art: {
      bg: "#17140f",
      fg: "#ede9e0",
      glyph: "Aware.",
      note: "an ink field, wordmark caught mid-fade",
    },
  },
  {
    slug: "ninefold",
    title: "Ninefold",
    category: "Spatial",
    year: 2021,
    blurb: "Nine rooms, one continuous fold — wayfinding for a gallery week.",
    services: ["Wayfinding", "Environmental graphics", "Identity"],
    art: {
      bg: "#776027",
      fg: "#f0eadb",
      glyph: "IX.",
      note: "an ochre field with a roman numeral nine",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const pad = (n: number) => String(n).padStart(2, "0");
