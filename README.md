# 3D Portfolio

A single-page, scroll-driven 3D portfolio built with **Vite + React 18 + TypeScript (strict)**,
**three.js / React Three Fiber / drei / postprocessing**, **GSAP + ScrollTrigger**, **Lenis** and **Tailwind CSS v4**.

One persistent WebGL canvas sits behind the page. As you scroll, the camera and the shapes
move between a keyframe for each section; the mouse adds parallax.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
npm run lint       # ESLint
npm run format     # Prettier
```

Requires Node 20+.

> **Linux tip:** if `npm run dev` prints `ENOSPC: System limit for number of file watchers reached`,
> hot reload silently stops working. Raise the limit with
> `echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p`.

## Editing your content (no component changes needed)

Everything lives in `src/data/`. All sample content is placeholder text – replace it.

| File                     | What it controls                                                               |
| ------------------------ | ------------------------------------------------------------------------------ |
| `src/data/profile.ts`    | Name, role, tagline, bio paragraphs, highlight numbers                         |
| `src/data/skills.ts`     | Skill chips in About (and the number of nodes on the 3D skill ring)            |
| `src/data/projects.ts`   | Project cards + modal: title, text, tech, live/GitHub links, cover gradient    |
| `src/data/experience.ts` | Timeline entries                                                               |
| `src/data/contact.ts`    | Email, social links, optional Formspree id                                     |
| `index.html`             | `<title>`, meta description, Open Graph / Twitter tags, JSON-LD, canonical URL |
| `public/`                | `favicon.svg`, `og-image.png` (1200×630), `robots.txt`, `sitemap.xml`          |

After choosing your domain, replace `https://example.com` in `index.html`, `public/robots.txt` and
`public/sitemap.xml`, and replace `public/og-image.png` with your own image.

### Contact form

- **Default:** the form opens the visitor's mail app via `mailto:` (address from `src/data/contact.ts`).
- **Formspree:** create a form at [formspree.io](https://formspree.io), copy `.env.example` to `.env`
  and set `VITE_FORMSPREE_ID=yourFormId`. The form then posts via `fetch` and shows a success / error message.
  On Vercel/Netlify add the same variable in the project's environment settings.

### Colors and theme

Design tokens are CSS variables at the top of `src/index.css` (dark values in `:root`, light values in
`[data-theme='light']`). The 3D colors for each theme are in `src/three/palette.ts`.
Dark is the default; the toggle in the navbar saves the choice to `localStorage`.

### Changing the 3D scroll choreography

`src/three/rig.ts` holds one keyframe per section (shape position, scale, camera distance, bloom,
dimming…). Edit the numbers to change how the scene moves while scrolling.

## Project structure

```
src/
  components/  Navbar, Footer, Loader, ProjectCard, ProjectModal, ThemeToggle, …
  three/       Scene, Core, Orbiters, SkillRing, Particles, Effects, rig (scroll keyframes)
  sections/    Hero, About, Projects, Experience, Contact
  hooks/       smooth scroll (Lenis), stage tracking (ScrollTrigger), theme, reduced motion, GPU tier
  data/        all editable content
  assets/      (reserved for images you add)
```

## Performance & accessibility notes

- The whole 3D bundle (three, fiber, drei) is a **lazy chunk** loaded after first paint; post-processing is a
  further lazy chunk only fetched on capable, dark-theme devices. A loading screen shows progress.
- **Device tiers** (`src/hooks/usePerformanceTier.ts`): touch devices, small screens, ≤2 cores / ≤2 GB RAM or
  data-saver get DPR 1, fewer particles/orbiters, a cheaper material, and no bloom or shadows.
  `PerformanceMonitor` also lowers the pixel ratio automatically if the frame rate drops.
- **No usable GPU:** if WebGL is missing or software-rendered (SwiftShader / llvmpipe, e.g. in VMs, CI and
  Lighthouse/PageSpeed runs) the page shows a lightweight CSS background instead of the canvas. Append
  `?3d=1` to the URL to force the 3D scene anyway.
- **`prefers-reduced-motion`:** Lenis smooth scrolling, reveal animations, idle rotation and mouse parallax are
  disabled, and the canvas only redraws when you scroll.
- Semantic landmarks, a skip link, keyboard-operable menu and modal (native `<dialog>` with focus trap and
  focus restore), visible focus rings and AA contrast in both themes.
- Fonts are self-hosted (latin subset, SIL OFL, in `public/fonts/`) and preloaded.

Measured with Lighthouse 13 on the production build (software-rendered Chrome, so the CSS fallback path):
mobile preset Performance 93 / Accessibility 100 / Best Practices 100 / SEO 100; desktop Performance 95 / 100 / 100 / 100.
Real devices with a GPU render the full 3D scene; run Lighthouse in your own browser to see your numbers.

## Deploy

The build output is a static site in `dist/`.

### Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel choose **Add New → Project**, import the repo. Framework preset **Vite** is detected automatically
   (build command `npm run build`, output directory `dist`).
3. (Optional) add `VITE_FORMSPREE_ID` under **Settings → Environment Variables**, then deploy.

Or with the CLI: `npx vercel` (preview) / `npx vercel --prod`.

### Netlify

1. Push the repo and choose **Add new site → Import an existing project**.
2. Build command `npm run build`, publish directory `dist` (Node 20+).
3. (Optional) add `VITE_FORMSPREE_ID` under **Site configuration → Environment variables**, then deploy.

Or drag the `dist/` folder onto <https://app.netlify.com/drop> after running `npm run build`.

This is a single page with hash anchors, so no SPA rewrite rules are required.

## Credits

All 3D geometry is procedural (no external models). Fonts: Inter and Space Grotesk (SIL Open Font License).
