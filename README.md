# Jai Ganesh — Portfolio

A minimal, professional single-page portfolio. Zero build step, zero external CDNs — just static HTML, CSS, and JavaScript, all content driven from one config file.

## Features

- **Single page, no framework** — pure HTML5 + CSS3 + vanilla JS
- **Data-driven** — all content lives in [config.js](config.js)
- **Fully local** — Lucide icons bundled in `assets/`
- **Light & dark mode** — follows the system `prefers-color-scheme`
- **Photo lightbox** — project galleries with keyboard navigation

## Sections

- **Hero** — avatar, socials, role, tagline
- **Selected Work** — project cards; click the image for a gallery lightbox
- **Expertise** — skill tags
- **Social** — direct links to GitHub, Signal, Email, YouTube, Instagram, Blog

## Content Management

Edit [config.js](config.js):

```js
const portfolioConfig = {
    profile: {
        name: "Jai Ganesh",
        role: "Designer & Fabricator",
        bio: "...",
        image: "./assets/images/profile.webp",
        status: true
    },
    projects: [
        {
            id: "design",
            icon: "image",
            title: "Design",
            description: "...",
            image: "./assets/images/projects/....webp"
        }
    ],
    skills: [
        { id: "cad", icon: "box", name: "3D CAD", detail: "..." }
    ],
    links: [
        { id: "github", icon: "code-2", label: "GitHub", url: "https://github.com/..." }
    ]
};
```

Add `robots.txt` and `sitemap.xml` if you host under the default `https://jaigansa.github.io` URL.

## File Structure

```
├── index.html            # page, inline styles & scripts
├── config.js               # all content & config
├── robots.txt
├── sitemap.xml
├── manifest.json         # PWA manifest
└── assets/
    ├── images/
    │   ├── profile.webp
    │   └── projects/     # project cover photos
    └── lib/              # third-party libraries (icon.js loader)
```

## Run Locally

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
