# Portfolio Site — Agent Rules

This is a single-page, single-viewport portfolio for Jai Ganesh (Designer & Fabricator).
**Zero scroll. Zero build step. Visual-first. One-touch only.**

## Core Constraints

### 1. No Scroll
- The page is `overflow: hidden` with `height: 100svh`.
- All content must fit within one viewport. No scroll-reveal animations.
- If new content is added, it must replace existing content inline (orbit modes, subview panel), not append below the fold.

### 2. One-Touch Only
- Every interaction is a single click/tap. No double-click, no long-press, no drag-to-reveal.
- Touch targets minimum 44×44px (orbit circles are `clamp(72px, 12vmin, 102px)`).
- No hover-critical paths. Hover enhances but never gates functionality.
- Escape key closes any open panel/lightbox/orbit mode.

### 3. Icons & Images Only (Visual-First)
- Prefer Lucide icons over text labels wherever possible.
- Project nodes show icons, not text. Skills show icons. Socials show icons.
- **Orbit satellites (work/skills/social): icons only, no text labels.** The icon language is the site's specialty — users understand by seeing the icon, not reading a label. Never add visible text under or beside satellite circles.
- **No inline SVG.** Never hand-write `<svg>` markup in `index.html`, CSS, or JS. Icons come only from the local Lucide JS library: markup uses an empty placeholder like `<i data-lucide="camera"></i>`, then `lucide.createIcons()` renders it. (Runtime-generated Lucide SVG is fine; authoring SVG by hand is not.)
- **No emoji.** Never use emoji as icons, bullets, status markers, decoration, or labels anywhere in the UI or content. Use Lucide icons instead.
- Text is permitted only for: brand name, role, bio (one line), and lightbox alt text.
- No paragraphs of body copy. No "read more" links. No article-style content.

### 4. Architecture (Do Not Change)
- `index.html` — single file, inline CSS, inline vanilla JS. No framework, no build step.
- `config.js` — single config source (`portfolioConfig`). All content lives here.
- `assets/` — local only: Inter font, Lucide icons, project images, profile.webp.
- No external CDNs. No npm install. No Tailwind. No React.

### 5. Orbit Navigation Hub
- Center `.core-circle` (profile image or Lucide `user` fallback).
- Three satellites: `.node-work`, `.node-skills`, `.node-social`.
- Clicking a satellite opens its orbit mode (inner circles) in `#work-orbit-nodes`.
- Inner circles show project images (work), skill icons (skills), social icons (social).
- Clicking core returns home (satellites scale down, core scales up, 220ms).
- Lightbox opens project images on tap; closes with Escape or backdrop tap.
- Lightbox images use circular shape (`border-radius: 50%`), matching the orbit hub's circular aesthetic.

### 6. Animations (Respect Reduced Motion)
- Existing keyframes: `node-dots-spin` (14s), `orbit-ring-spin` (24s), `core-breathe` (5s), `skill-pulse` (0.7s).
- Transitions use `--ease: 0.22s cubic-bezier(0.16, 1, 0.3, 1)`.
- `@media (prefers-reduced-motion: reduce)` disables ALL animations/transitions. Never override.
- New animations: keep under 300ms, stagger 60–120ms max.

### 7. Owner & Contact Rules
- The topbar status pill is driven by `profile.status` in `config.js`: `true` → "Available", `false` → "Busy" (amber dot). Never hardcode the pill text.
- **No CV download, no resume link, no "Download CV" button anywhere.** The owner does not share a CV.
- **No contact form.** Do not add or keep a contact form, email form, or message submission UI.
- Contact is through direct social links only (GitHub, Signal, Email, YouTube, Instagram, Blog) from the social satellite and bottombar.

### 8. Colors & Theme
- Light/dark via `prefers-color-scheme`. CSS variables: `--bg`, `--surface`, `--border`, `--text`, `--muted`, `--primary`.
- `--primary` is near-black `#17171a` (light) / near-white `#ededf0` (dark).
- Do not introduce new brand colors without updating both themes.

### 9. Files & Edits
- Edit `index.html` for structure, styles, and interaction logic.
- Edit `config.js` for all content (profile, projects, skills, links).
- Do not add new HTML files. Do not create a build pipeline.
- Test locally: `python3 -m http.server 8080`.

## What to Never Do
- Never hand-write inline `<svg>` markup — use `<i data-lucide="name"></i>` + the local Lucide library.
- Never use emoji anywhere (icons, bullets, labels, decoration) — use Lucide icons.
- Never add a `<nav>` with scrollable links.
- Never paginate or paginate-like "next page" flows.
- Never rely on text to convey the primary message.
- Never load remote fonts, icons, or images from CDNs.
- Never add scroll-based triggers (Intersection Observer for scroll position).
- Never make touch targets smaller than 44px.
- Never add a contact form, email form, or message submission UI. Contact is social links only.
