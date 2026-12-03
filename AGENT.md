# AGENT.md — jaigansa.github.io

Single-file portfolio (`index.html` + `data.js`). Orbit-style navigation hub.

## Orbit system (index.html)

- `.orbit-system` — container (`#orbit-system`), holds ring + center core + satellite nodes.
- `.orbit-ring` — dashed ring behind the satellites.
- `.core-circle` — center button (Home / profile photo).
- Satellite nodes (3): `.node-circle` with modifiers `.node-work`, `.node-skills`, `.node-social` (angles 210° / 330° / 90°).
  - `data-panel="work"` | `"skills"` | `"social"` → routed by `openPanel()`.
- Orbit circle buttons (≤6 rules total): `.node-circle` (×3: base / hover / icons) + `.orbit-circle` (×3: base / hover+active / img). Shared by work / skills / social inner circles via class `.orbit-circle` inside `#work-orbit-nodes`.
- `openOrbitMode(mode)` builds inner circles into `#work-orbit-nodes` using `.work-orbit-wrap` + `.orbit-circle` buttons.
  - `work`: `data-work-idx`, shows project images (`<img>` sized by `.orbit-circle img`).
  - `skills`: `data-skill-idx`, lucide icons, `.active` toggling.
  - `social`: `data-social-url`, opens `window.open(url, '_blank')` on click; lucide icons.

## data.js

`portfolioConfig` — `profile` (name/role/bio/image/email/socials), `contact.formspreeId`, `links` (projects/skills/email).

## Notes

- `lightbox`: only close button + image + count removed (no prev/next); close btn sits on image top-right border.
- No build step; edit `index.html` and `data.js` directly.
