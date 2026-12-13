# Design Tokens & Reference Patterns

## Color Tokens (`:root`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#090707` | Primary obsidian canvas |
| `--bg-elevated` | `#120D0E` | Native modal `<dialog>` & subtle hover surface |
| `--crimson` | `#8E1523` | Deep crimson ambient glow, gradient accents |
| `--terracotta` | `#CE4F2F` | Active accent borders, role subtitle, hover highlights |
| `--amber` | `#E29B6A` | Secondary highlights, focus outlines, inline feedback |
| `--blush` | `#F3B6B6` | Soft blush italics, muted labels, chapter indices |
| `--ink` | `#F7EFEA` | Warm ivory primary headings & body copy |
| `--ink-muted` | `rgba(243, 182, 182, 0.74)` | Secondary readable copy on obsidian |
| `--border` | `rgba(243, 182, 182, 0.14)` | 1px structural hairline dividers |
| `--border-strong` | `rgba(226, 155, 106, 0.36)` | Hover/active hairlines and modal borders |

## Typography Scale
- **Font Families**:
  - `--font-display`: `'Newsreader', Georgia, 'Times New Roman', serif`
  - `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - `--font-mono`: `'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
- **Chapter & Display Scale**:
  - Hero `<h1>` (`Luqmanul Hakim.`): `clamp(3.25rem, 6.4vw, 5.5rem)` · line-height `0.98` · tracking `-0.025em`
  - Section headings (`Selected Projects`, `Engineered from first principles.`): `clamp(2.15rem, 4vw, 3.25rem)` · line-height `1.08`
  - Approach quote statement: `clamp(1.85rem, 3.4vw, 2.85rem)` · line-height `1.22`
  - Chapter eyebrow (`02 / SELECTED WORK`): `0.72rem` mono · uppercase · tracking `0.12em`
  - Body copy: `0.98rem` (`15.7px`) · line-height `1.68`

## Full-Screen Chapter Layout Tokens
- **Container Max Width**: `1160px` centered with `clamp(1.25rem, 4.5vw, 3.5rem)` horizontal padding.
- **Top Bar Height**: `4rem` compact single-row fixed header (`<header class="site-header">`).
- **Full-Viewport Chapters (`.screen`)**: `min-height: 100svh`, vertically centered flex column, desktop `scroll-snap-type: y proximity` (disabled below `960px`).
- **Right-Edge Chapter Rail**: Minimal fixed vertical `01`–`05` indicator rail on desktop (`display: none` below `1180px`).

## Canonical Component Patterns
1. **Architectural Geometric Lattice (`.lattice-stage`)**:
   - Minimal inline SVG combining `0.75px` hairlines, concentric crimson/terracotta rings, subtle intersection nodes, and a `LH` monogram over a soft low-opacity `#8E1523` radial wash.
2. **Full-Width Editorial Project Row**:
   - Horizontal hairline-separated button row (`01`, title, concise summary, stack metadata, `Read Dossier →`), revealing full details on click inside a native `<dialog closedby="any">`.
3. **Native Light-Dismiss Project Dossier (`<dialog id="project-dialog" closedby="any">`)**:
   - Opened via `showModal()`, styled on `--bg-elevated` with explicit `Close ×` control, `Esc` support, and coordinate-checked backdrop fallback.
