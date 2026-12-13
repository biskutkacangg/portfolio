# Workspace Rules — Personal Portfolio Website

> Note: This project lives in `fim-project` (repurposed in place as a personal portfolio website for **Luqmanul Hakim**). Keep all files zero-dependency static HTML5, CSS3, and vanilla JavaScript previewed via `python3 -m http.server`.

## Non-Negotiable Aesthetic Identity
- **Style**: Full-Screen Dark Crimson Editorial — 5 continuous full-viewport (`100svh`) chapters (`Home`, `Projects`, `Skills`, `Process`, `Contact`) with generous breathing room, active scroll-spy navigation, and zero infographic crowding.
- **Color Palette**:
  - Obsidian canvas: `#090707`
  - Elevated surface: `#120D0E`
  - Deep Crimson: `#8E1523`
  - Burnt Terracotta: `#CE4F2F`
  - Warm Amber: `#E29B6A`
  - Soft Blush Rose: `#F3B6B6`
  - Warm Ivory Primary Ink: `#F7EFEA`
  - Hairline border: `rgba(243, 182, 182, 0.14)`
- **Typography**:
  - Editorial display serif: `Newsreader` (regular & italic)
  - Body & UI copy: `Plus Jakarta Sans`
  - Chapter numbers, metadata & technical tags: `IBM Plex Mono`
- **Imagery & Visuals**: Rely on editorial typography, hairline geometry, and subtle SVG lattice artwork rather than AI-generated or generic stock placeholder photos. If a real personal portrait is added later, frame it deliberately (monochrome with a subtle crimson tint and crisp `1px` border) rather than feathering edges.

## Accessibility & UX Standards
- Maintain WCAG AA contrast for all body text, metadata, and interactive controls across dark obsidian and elevated surfaces.
- Provide visible `:focus-visible` outlines using `#E29B6A` / `#CE4F2F`.
- Use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), native `<dialog closedby="any">` for modal dossiers (with light-dismiss fallback), and a skip-to-content link.
- Respect `@media (prefers-reduced-motion: reduce)` for all transitions and scroll-driven animations.
- Ensure zero horizontal overflow (`scrollWidth <= innerWidth`) down to `390px` mobile viewports.

## Code Conventions
- Define all colors, type sizes, radii, and spacing tokens as CSS custom properties in `:root`.
- Treat `script.js` as progressive enhancement: core content must remain readable and navigable without JavaScript.
- Never introduce build tools, CSS frameworks, or generic "AI slop" patterns defined in `.agents/skills/ui-ux-design/SKILL.md`.
