# Prerna — 3D Developer Portfolio

An interactive personal portfolio for **Prerna**, an AI/ML and full-stack developer. Built with React, TypeScript, Vite and React Three Fiber, the site pairs a restrained editorial layout with lightweight 3D scenes, smooth scrolling and motion that respects `prefers-reduced-motion`.

## Overview

- **Hero** — portrait, short bio and quick links to projects and GitHub.
- **Skills ticker** — the signature tilted gold-on-black marquee.
- **About & Skills** — background, focus areas and a 3D keyboard of the stack.
- **Projects** — filterable card grid (`All work`, `AI & ML`, `FinTech`, `AgriTech`, `Product`) with previews, roles, tech stacks and source/live links. Each project opens a details dialog with a 3D preview card.
- **Milestones** — hackathons and recognition.
- **Contact** — direct email plus LinkedIn and GitHub.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | React 19, TypeScript |
| Build | Vite 8 |
| 3D | three.js, @react-three/fiber, @react-three/drei |
| Motion | GSAP, Locomotive Scroll v5, IntersectionObserver reveals |
| Linting | oxlint |

## Getting started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev       # http://localhost:5173
```

## Scripts

```bash
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Project structure

```
public/
  images/         profile photo and project previews
  favicon.svg     gold "P" monogram
src/
  App.tsx         page sections, navigation, project grid and dialog
  data.ts         profile, projects, skills and milestone content
  hooks.ts        smooth scrolling, reveal observers, cursor helpers
  styles.css      design tokens, layout and responsive rules
  three/          particle background and 3D project preview card
  components/     split-text and preloader
```

## Content and customization

- Personal details, projects, skills and milestones live in `src/data.ts`.
- The profile photo is `public/images/prerna.jpg`.
- Project previews are optimized JPEGs in `public/images/`.
- Colors and spacing are defined as CSS custom properties at the top of `src/styles.css`.

## Deployment

`npm run build` emits a static site in `dist/`, deployable to Vercel, Netlify, Cloudflare Pages or any static host.

## License

Personal portfolio content © Prerna. Code is shared for reference; please don't republish the profile photo or personal copy as your own.
