---
name: ui-ux-design
description: >-
  Use this skill whenever designing, building, refactoring, or visually auditing
  pages, layouts, or UI components for this portfolio website to prevent generic
  AI aesthetics and enforce editorial visual craft.
---

# UI/UX Design & Anti-Slop Skill

Follow this workflow before writing or modifying any UI code for this portfolio.

## 1. Design Direction First
Before writing HTML or CSS, state and verify the four pillars of the design:
- **Aesthetic**: Full-Screen Dark Crimson Editorial — spacious, calm, cinematic chapters (`min-height: 100svh` per tab: Home, Projects, Skills, Process, Contact) rather than dense multi-panel infographics.
- **Font Pairing**: `Newsreader` (editorial display serif, regular & italic), `Plus Jakarta Sans` (body & UI), `IBM Plex Mono` (chapter numbers, indices, technical tags).
- **Restrained Palette**: Obsidian canvas (`#090707`) and elevated surface (`#120D0E`) with the 4-stop crimson/terracotta/amber/blush palette (`#8E1523`, `#CE4F2F`, `#E29B6A`, `#F3B6B6`) and warm ivory primary text (`#F7EFEA`).
- **Continuous Full-Screen Rhythm**: Compact single-row fixed header (`4rem`), right-edge chapter progress rail, scroll-spy active navigation (`aria-current="location"`), and generous negative space in every section.

## 2. Anti-Slop & Anti-Infographic Guardrails
- **No infographic crowding**: Never squeeze multiple unrelated sections (Education + Skills + Process + Quote) into one dense multi-column strip; give each major tab its own full-viewport (`min-height: 100svh`) chapter with open negative space.
- **No AI stock or pasted cutouts**: Avoid AI-generated placeholder portraits or stock desk photos; rely on typography, negative space, and subtle architectural SVG geometry. If a real photo is used later, place it inside an intentional monochrome/crimson-tinted framed crop.
- **No fake miniature card boxes**: Prefer clean full-width typographic project index rows paired with on-demand native `<dialog closedby="any">` dossiers over cramped miniature UI mockups.
- **No generic AI gradients or glows**: Never use purple/indigo SaaS gradients, neon cyberpunk glows, or glassmorphism (`backdrop-filter: blur()` cards).
- **No fake metrics or emoji icons**: Never use skill percentage bars (`Python 90%`) or decorative emoji icons in headings or lists.
- **No generic AI marketing clichés**: Avoid filler phrases like *"Passionate developer crafting seamless digital experiences"*, *"Supercharge"*, or *"Unleash"*.

## 3. Modern Web Platform & Token Discipline
- Follow [Design Tokens & Reference Patterns](./references/design-tokens.md) for all spacing, typography, and component patterns.
- Use native scroll-driven `view()` reveals strictly behind `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (animation-range: entry))`, animating only `opacity` and `transform`.
- Apply `fetchpriority="high"` (without `loading="lazy"`) on the hero LCP portrait and `loading="lazy"` on below-the-fold imagery.
- Use native `<dialog closedby="any">` opened via `showModal()` with explicit close button and coordinate-based light-dismiss fallback.

## 4. UX Completeness Checklist
Every UI change must satisfy all of the following:
- **Interactive states**: Explicit `hover`, `active`, `focus-visible`, and `disabled` styles on all buttons, nav links, chapter rail controls, filter tabs, and modal controls.
- **Edge & feedback states**: Hidden-until-needed empty state for filtered projects, active scroll-spy indicator (`01 / 05` .. `05 / 05`), and inline clipboard confirmation (`Copied ✓`) with `aria-live="polite"`.
- **Keyboard & screen-reader accessibility**: Native `<button>`, `<a>`, and `<dialog>` elements, `aria-current="location"` on active nav items, `aria-pressed` on filter tabs, and `Esc`/backdrop/button dismissal.
- **Responsive fidelity**: Verified down to `390px` mobile with zero horizontal overflow (`scrollWidth <= innerWidth`) and clean scroll without aggressive mobile snap trapping.

## 5. Visual Self-Critique Loop
Never evaluate UI purely by reading source files:
1. Serve the site locally (`python3 -m http.server 4173`) and inspect desktop (`1440×900`) and mobile (`390×844`) viewports.
2. Audit portrait edge blending into `#090707`, vertical breathing room inside each `100svh` chapter, contrast (`#F7EFEA`, `#E29B6A`, `#F3B6B6` on `#090707`), `<dialog>` open/close behavior, and zero horizontal overflow.
3. Fix any visual flaws found and re-verify before finishing.
