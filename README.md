# Zerolab® — Software, hung like paintings

A portfolio-style gallery in the visual language of a modern digital design
studio. The site is built as a single continuous exhibition: a typographic
hero, a pinned horizontal gallery (“The Long Room”), a text-first catalogue
with cursor-following previews, a scroll-revealed manifesto, and an ink-black
footer with a live studio clock.

## Stack

- **Next.js** (App Router) · **Tailwind CSS v4** · **Framer Motion** · **Lenis**
- Type: **Bricolage Grotesque** (display grotesque, opsz/wdth axes) + **Archivo** (UI sans), via `next/font`
- Tokens: palette, fluid type scale, spacing and the shared easing curve live in
  `app/globals.css` under `@theme`

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/            layout (fonts, metadata), page, global tokens
components/     Preloader · Nav · Hero · Marquee · FeaturedGallery (The Long Room)
                ProjectIndex (Catalogue) · Manifesto (Wall Text) · Footer
                ArtCover · MagneticButton · SectionHead
data/projects.ts  all ten projects — swap in real work here
lib/            SmoothScroll (Lenis provider) · Stage (load choreography) · motion tokens
public/covers/  cover artwork (1400 × 956)
```

## Palette

| Token | Hex       | Role                          |
| ----- | --------- | ----------------------------- |
| Bone  | `#EDE9E0` | plaster base                  |
| Linen | `#E3DDD0` | room walls, raised surfaces   |
| Ink   | `#17140F` | text, dark fields             |
| Umber | `#6F675A` | secondary text                |
| Oxide | `#A84B2A` | accent — numerals, ✳, hovers |

## Notes

- All motion respects `prefers-reduced-motion` (fades only, Lenis disabled,
  the Long Room falls back to a vertical stack — as it does on mobile).
- The preloader is skippable (click / Esc / Enter) and shows once per session.
- Every project is fictional; the five real covers live in `public/covers/`.
