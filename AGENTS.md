# AGENTS.md — jaigansa.github.io

Single source of truth for **rules**, **architecture**, and **skills** for this repository.
Read this fully before editing. If anything here conflicts with an ad-hoc request, stop and confirm.

This is a single-page, single-viewport portfolio for Jai Ganesh (Designer & Fabricator).
**Zero scroll. Zero build step. Visual-first. One-touch only.**

---

## 1. What This Is

- Static portfolio deployed on GitHub Pages from `main`.
- One page: `index.html` (structure + inline CSS + inline vanilla JS) plus `config.js` (all content).
- Center-core "orbit" navigation hub with three satellites: Work, Skills, Social.
- Icons are rendered by a **local Lucide JS library** (no CDN, no build step).
- Everything must fit in one viewport. No scrolling, ever.

---

## 2. Core Rules (must follow)

### 2.1 No Scroll
- The page is `overflow: hidden` with `height: 100svh`.
- All content must fit within one viewport. No scroll-reveal animations.
- New content replaces existing content inline (orbit modes), never appends below the fold.

### 2.2 One-Touch Only
- Every interaction is a single click/tap. No double-click, long-press, or drag-to-reveal.
- Touch targets are a minimum of 44×44px (orbit circles are `clamp(72px, 12vmin, 102px)`).
- No hover-critical paths. Hover enhances but never gates functionality.
- `Escape` closes any open lightbox or orbit mode.
- **Exception — mobile social links:** on coarse-pointer (touch) devices, social orbit links use a deliberate two-tap: the first tap selects/highlights the link, the second tap on the same link opens it. This prevents accidental navigation. Desktop (fine pointer) keeps single-click open. Selected state clears on any other tap, Escape, or closing the orbit.

### 2.3 Icons & Images Only (Visual-First)
- Prefer Lucide icons over text labels wherever possible.
- Project nodes show images/icons, not text. Skills show icons. Socials show icons.
- **Orbit satellites (work/skills/social): icons only, no text labels.** The icon language *is* the site's specialty — users understand by seeing the icon. Never add visible text under or beside satellite circles.
- **No inline SVG.** Never hand-write `<svg>` markup in `index.html`, CSS, or JS. Icons come only from the local Lucide JS library: markup uses a placeholder like `<i data-lucide="camera"></i>`, then `lucide.createIcons()` renders it. Runtime-generated Lucide SVG is fine; authoring SVG by hand is not.
- **No emoji.** Never use emoji as icons, bullets, status markers, decoration, or labels anywhere in the UI or content. Use Lucide icons instead.
- Text is permitted only for: brand name, role, bio (one line), project titles in `title`/alt/aria, and lightbox alt text.
- No paragraphs of body copy. No "read more" links. No article-style content.

### 2.4 Architecture (Do Not Change)
- `index.html` — single file, inline CSS, inline vanilla JS. No framework, no build step.
- `config.js` — single config source (`portfolioConfig`). All content lives here.
- `assets/` — local only: Lucide library, project images, `profile.webp`.
- No external CDNs. No `npm install`. No Tailwind. No React. No bundler.

### 2.5 Orbit Navigation Hub
- Center `.core-circle` (profile image, or Lucide `user` fallback).
- Three satellites: `.node-work` (210°), `.node-skills` (330°), `.node-social` (90°).
- Clicking a satellite (`data-panel`) calls `openOrbitMode(mode)`; inner circles render into `#work-orbit-nodes`.
- Inner circles: project images (work), skill icons (skills), social icons (social).
- Clicking the core returns home (satellites scale, core scales up, 220ms).
- Lightbox opens project images on tap; closes with Escape or backdrop tap.
- Lightbox images are circular (`border-radius: 50%`) to match the orbit aesthetic.

### 2.6 Animations (Respect Reduced Motion)
- Existing keyframes: `node-dots-spin` (14s), `orbit-ring-spin` (24s), `core-breathe` (5s), `skill-pulse` (0.7s).
- Transitions use `--ease: 0.22s cubic-bezier(0.16, 1, 0.3, 1)`.
- `@media (prefers-reduced-motion: reduce)` disables ALL animations/transitions. Never override.
- New animations: keep under 300ms, stagger 60–120ms max.
- See **§4 Skill: animate-css** for the animation selection workflow.

### 2.7 Owner & Contact Rules
- The topbar status pill is driven by `profile.status` in `config.js`: `true` → "Available", `false` → "Busy" (amber dot). Never hardcode the pill text.
- **No CV download, no resume link, no "Download CV" button anywhere.**
- **No contact form.** No email form or message-submission UI.
- Contact is through direct social links only (GitHub, Signal, Email, YouTube, Instagram, Blog) from the social orbit and bottombar.

### 2.8 Colors & Theme
- Light/dark via `prefers-color-scheme`. CSS variables: `--bg`, `--surface`, `--border`, `--border-strong`, `--text`, `--muted`, `--primary`, `--primary-inverse`.
- `--primary` is near-black `#17171a` (light) / near-white `#ededf0` (dark).
- Do not introduce new brand colors without updating both themes.

### 2.9 Files & Edits
- Edit `index.html` for structure, styles, and interaction logic.
- Edit `config.js` for all content (profile, projects, skills, links).
- Do not add new HTML files. Do not create a build pipeline.
- Test locally with `python3 -m http.server 8080` (or any static server).

### 2.10 Hard NO List
- No scrolling, scroll-based triggers, or IntersectionObserver for scroll position.
- No pagination or "next page" flows.
- No hand-written inline `<svg>` markup — use Lucide.
- No emoji anywhere.
- No text labels on orbit satellites.
- No contact form, email form, or message-submission UI.
- No CV/resume download link.
- No remote fonts, icons, or images from CDNs.
- No touch target smaller than 44px.
- No new HTML files, no build step, no framework.

---

## 3. Architecture Detail

### 3.1 `index.html`
- `<head>`: meta, theme-color (light/dark), favicon + preload of `profile.webp`, `manifest.json`.
- `<style>`: all CSS, organized as — variables/themes → base → topbar → orbit system → satellites → orbit wraps/circles → subview (dormant) → lightbox → bottombar → reduced-motion → mobile media query.
- `<body>`:
  - `.topbar` — brand name/role (filled from `config.js`) + status pill.
  - `main.stage` — `.orbit-system` (core + 3 satellites + `#work-orbit-nodes`) and a dormant `.stage-subview`.
  - `.orbit-system` is `position: fixed; top/left 50%; transform: translate(-50%,-50%)` — locked to the **viewport middle** so topbar/bottombar height changes (e.g. longer bio text) never move it.
  - `.bottombar` — `#hero-bio` (bio or hovered item description).
  - `.lightbox-overlay` — close button + `#lightbox-img`.
  - Scripts: `assets/lib/lucide.min.js`, then `config.js` (`defer`), then inline JS on `DOMContentLoaded`.

### 3.2 `config.js` — `portfolioConfig` schema
```js
{
  profile: { name, role, bio, image, status },   // status: true=Available, false=Busy
  orbit:   { work: { icon }, skills: { icon }, social: { icon } },  // main-hub satellite icons (lucide names)
  projects: [ { id, title, description, image } ],   // no url, no icon field
  skills:   [ { id, icon, name, detail } ],           // icon = lucide name
  links:    [ { id, icon, label, url } ]              // icon = lucide name
}
```
- `orbit.*.icon` sets the three main-hub satellite icons (`#sat-work-icon`, `#sat-skills-icon`, `#sat-social-icon`); markup keeps defaults (`camera`, `graduation-cap`, `external-link`) as fallback if omitted.
- Project orbit falls back to `camera-off` if a project image fails to load.
- Skills/social icons come from Lucide names (e.g. `box`, `hammer`, `code-2`).

### 3.3 Icon System (Lucide — house procedure)
1. Markup: empty placeholder `<i data-lucide="icon-name"></i>` (never inline `<svg>`).
2. Dynamic content: build HTML strings with `<i data-lucide="${...}"></i>`.
3. After **every** dynamic DOM insertion (orbit render, innerHTML swap, image error fallback), call `lucide.createIcons()`.
4. Guard optional: only call `lucide.createIcons()` if `window.lucide` exists, so a missing lib never breaks init.
5. Sizing is controlled by CSS: `.node-circle svg, .node-circle i { width:24px; height:24px }` and `.orbit-circle svg, .orbit-circle i { ... }`. Apply the same rule to any new icon container.

### 3.4 Lightbox
- Opens via `.project-media[data-gallery]` (delegated document click) and per-button handlers.
- Shape: image is a fixed circular size — `width: min(74vh, 92vw); height: min(74vh, 92vw)` (equal so it is a perfect circle), `object-fit: cover`, `border-radius: 50%`. Scales/fades on open.
- Closes on Escape, close button, or backdrop click; focus returns to trigger.
- Fallback: on image error, hide `<img>` and append `<i data-lucide="camera-off">`.

### 3.5 Orbit internals
- `.work-orbit-wrap` positions each inner circle around `.orbit-system` via `--angle` and `translate(var(--orbit-r))`.
- Angles computed as `i * (360 / count) - 90`.
- `pop-in` class + staggered `transitionDelay` (60ms) animates entrance.
- Every inner `.orbit-circle` also carries an orbiting `.orbit-dots` / `.orbit-dot` (same 14s `node-dots-spin` as the satellites), riding on the circle border (`translateY(--node-size/2)`). `.orbit-circle` uses `overflow: visible`; project images stay circular via `border-radius: 50%` on the `<img>` itself.
- Social links (`data-social-url`) use two-tap on touch: `isCoarsePointer = matchMedia('(pointer: coarse)')`. First tap adds `.selected` and shows the link name in the bottombar; second tap on the same link calls `window.open(url, '_blank', 'noopener')`. Desktop opens on first click.
- Selected state visuals (both `.orbit-circle.active` for skills and `.orbit-circle.selected` for social links): fill `--primary`, invert to `--primary-inverse`, `scale(1.08)`, **no border** (`border-color: transparent`) and **no outer ring** — selection is shown by the inverted fill alone. Hover/focus still keep the primary border. (The `.orbit-circle.active::after` pulse ring remains.)
- `activeOrbitMode` tracks open mode; Escape and core click close it (which also wipes inner circles, clearing any `.selected`).

---

## 4. Skills

### 4.1 Skill: animate-css (Animate.css v4.1.1)

**Location:** `.claude/skills/animate-css/` (local, gitignored)
- `SKILL.md` — full instructions and decision logic.
- `assets/animate.min.css` — bundled Animate.css v4.1.1 library (offline, no CDN).

**When to use:** any request to add CSS animations/transitions, entrance/exit effects, attention-seekers, or "make it feel alive."

**Project adaptation (IMPORTANT):** this site has **no scroll**. Ignore the skill's scroll-trigger / IntersectionObserver templates — they do not apply. Use **page-load / class-based animations only**, applied to above-the-fold elements already in the single viewport. All motion must respect the global reduced-motion rule in §2.6.

**Animation selection guide (condensed):**

| Element | Recommended |
|---|---|
| Hero / H1 | `fadeInDown`, `backInDown` |
| Headings H2–H4 | `fadeInUp`, `fadeInLeft` |
| Body text | `fadeIn`, `fadeInUp` |
| Buttons / CTAs | `pulse` (hover), `bounceIn` (entrance) |
| Cards / panels | `zoomIn`, `fadeInUp`, `backInUp` |
| Modal / dialog in | `zoomIn`, `bounceIn` |
| Modal / dialog out | `zoomOut`, `bounceOut` |
| Images / media | `zoomIn`, `fadeIn` |
| Icons / badges | `heartBeat`, `tada`, `rubberBand` |
| List items | `fadeInLeft` + staggered delays |

**Speed modifiers:** default 1s · `animate__faster` 500ms (tooltips/small UI) · `animate__fast` 800ms (cards/modals) · `animate__slow` 2s · `animate__slower` 3s.

**Stagger:** `animate__delay-1s`…`-5s`, or JS `transitionDelay`/`animationDelay` at 60–120ms steps.

**RTL:** when `dir="rtl"`, flip directional animations (e.g. `fadeInLeft` ↔ `fadeInRight`, `slideInLeft` ↔ `slideInRight`). Vertical/zoom/attention animations are direction-neutral.

**Reduced motion:** the bundled CSS includes `@media (prefers-reduced-motion: reduce)`. This project also forces `animation: none !important; transition: none !important` globally — do not override.

**Output process (adapted for this repo):**
1. Add classes to the relevant markup (or generate via JS template strings).
2. Extract only the needed `@keyframes` + `.animate__*` blocks from `assets/animate.min.css`.
3. Paste the extracted CSS **into the inline `<style>` block** in `index.html` (single-file, no CDN).
4. Keep durations under 300ms for micro-interactions; stagger 60–120ms.

**Best practices:**
- Never animate `<html>` or `<body>`; animate a container/child.
- Avoid `animate__infinite` except genuine loaders.
- One entrance animation per element; attention-seekers sparingly.
- Inline elements cannot animate — make them `inline-block`/`block`.
- Respect reduced motion in both CSS and JS.

**Quick reference — available animations:**
- Attention: bounce, flash, pulse, rubberBand, shakeX/Y, headShake, swing, tada, wobble, jello, heartBeat
- Back: backIn*/backOut*
- Bounce: bounceIn*/bounceOut*
- Fade: fadeIn*/fadeOut*
- Flip: flip, flipInX/Y, flipOutX/Y
- Lightspeed: lightSpeedIn/OutLeft/Right
- Rotate: rotateIn*/rotateOut*
- Specials: hinge, jackInTheBox, rollIn/Out
- Zoom: zoomIn*/zoomOut*
- Slide: slideIn*/slideOut*
- Utility: `animate__delay-1s`…`-5s`, `animate__slow/slower/fast/faster`, `animate__repeat-1/2/3`, `animate__infinite`

### 4.2 Skill: Lucide icons
See **§3.3** (house procedure). Summary: `<i data-lucide="name">` → `lucide.createIcons()` after every DOM update; never inline `<svg>`; size via CSS container rules; local library only.

---

## 5. Workflows

### Local preview
```bash
python3 -m http.server 8080
# open http://localhost:8080
```

### Verify before shipping
- Load the page in a real browser (or headless Chromium `--dump-dom`) and confirm icons render as `<svg class="lucide ...">`.
- Check light/dark themes, reduced-motion, mobile width (`<=640px`), and Escape behavior.
- Confirm no inline `<svg>` and no emoji slipped in.
- Confirm no `profile.jpg` / dead asset references remain.

### Deploy
- Commit to `main` and `git push origin main` — GitHub Pages publishes automatically.
- Keep commits focused; describe the user-visible change.

---

## 6. Known Gotchas
- **Malformed markup breaks Lucide.** A misplaced `<i data-lucide>` or missing `data-panel` can make Lucide replace the wrong element. Keep `<i>` a clean child of its button.
- **`skill-pulse`** — `.orbit-circle` is now `position: relative` and `overflow: visible`, so the `::after` ring is no longer clipped. Note the keyframe only animates *to* `opacity: 0` while the base is also `opacity: 0`, so it can still be invisible — add a visible `from` state if you rely on it.
- **Duplicate project click handlers** currently exist (per-button in `openOrbitMode` + delegated document listener). Avoid adding a third; consolidate if refactoring.
- **`window.open(url, '_blank')`** for socials should add `noopener` (or use real `<a href>` elements) to avoid opener access.
- **Escape/emit attribute values** (`title`, `aria-label`, `data-gallery`) when content could contain quotes. Today content is author-controlled; keep it escaped if it ever becomes dynamic.
