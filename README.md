# RHine. — Personal Website

A personal website built with **React 18 + Vite**. It was converted from a
single-file React-via-CDN page into a real project with JSX components and a
local build, with no visible changes: same content, same design, same effects.

## Run it

```bash
npm install   # install dependencies (first time only)
npm run dev   # start the dev server (hot reload)
npm run build # production build into dist/
npm run preview # serve the production build locally to check it
```

## Project layout

```
index.html                  Entry page (root div + font/icon stylesheets)
vite.config.js              Vite config — base './' for the custom domain
public/
  avatar.jpg                Profile picture (served at /avatar.jpg)
src/
  main.jsx                  Entry point — mounts <App /> into #root
  App.jsx                   Page shell: hero, skills section, footer
  index.css                 All site styles (glass, glow, marquee, effects)
  data.js                   The 20 code snippets, 19 languages, helpers
  components/
    Avatar.jsx              Profile picture with the springy "boing"
    NameRunner.jsx          Interactive `>_ RHine.` name + code window
    LangMarquee.jsx         The two draggable endless language rows
  hooks/
    usePageEffects.js       Text reveal, pointer glow, click-scramble fx
```

## Deploy

`npm run build` produces a static `dist/` folder. Publish its contents to
GitHub Pages (or any static host) — for `rhineix.online` the site is served
from the repository root with the custom domain set in Pages settings.
