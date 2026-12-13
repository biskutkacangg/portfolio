# Luqmanul Hakim bin Hanafi — Portfolio Website

Personal portfolio website built with static HTML5, CSS3, and vanilla JavaScript with zero build dependencies.

## Layout Architecture

Five continuous full-screen (`100svh`) editorial chapters with active scroll-spy navigation and a right-edge chapter rail:
1. `01 / Home` — Full-viewport introduction with bespoke geometric lattice SVG artwork (`LATTICE · INTEGRITY · 01`).
2. `02 / Projects` — Filterable horizontal project index opening native `<dialog closedby="any">` dossiers.
3. `03 / Skills` — Education ledger (`UniSZA`, `USIM`, `SM Imtiaz Yayasan Terengganu`) and core technical, language, and operational capabilities.
4. `04 / Experience` — Work experience, campus volunteering (`GPS UniSZA` & `JAKSA USIM`), awards, and leadership honors.
5. `05 / Contact` — Closing typographic statement, email clipboard action, contact ledger, and live `UTC+8` colophon.

## Preview Locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Design System & Agent Customizations

- **`AGENTS.md`**: Always-on workspace rules defining the Full-Screen Dark Crimson Editorial palette (`#090707`, `#120D0E`, `#8E1523`, `#CE4F2F`, `#E29B6A`, `#F3B6B6`, `#F7EFEA`), typography (`Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`), and accessibility baseline.
- **`.agents/skills/ui-ux-design/SKILL.md`**: UI/UX design workflow, anti-infographic & anti-slop guardrails, and visual self-critique checklist.
- **`.agents/skills/ui-ux-design/references/design-tokens.md`**: Full color, typography, chapter layout, and component pattern reference.

## Remaining Placeholders to Personalize

- `LinkedIn` profile URL in [index.html](index.html)
- Project repository/write-up links in [script.js](script.js)
