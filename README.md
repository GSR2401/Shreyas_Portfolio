# Portfolio

Personal portfolio site for Shreyas Reddy Gaddampally — a dark, technical, single-page site built with React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Scripts

```bash
npm run dev        # start the dev server
npm run build       # tsc --noEmit, then production build to dist/
npm run preview     # preview the production build locally
npm run typecheck   # tsc --noEmit only
```

## Structure

```
src/
  components/   reusable pieces (buttons, tags, the accordion row, project card, SVG diagram dispatcher, etc.)
  data/
    portfolio.ts  all page content — profile, experience, projects, skills, education, writing, socials
  sections/     one file per page section, in page order
  App.tsx       assembles the sections
  index.css     global reset, keyframes, gradient-heading class, focus styles
```

## Editing content

Everything visible on the page — copy, links, tags, metrics, dates — lives in `src/data/portfolio.ts`. To change what the site says, edit that file only; layout and styling live in `src/sections/*` and `src/components/*` and shouldn't need to change for a content update.

## Reference files

`prd.md`, `prompt.md`, and `Shreyas Reddy Gaddampally - Portfolio.dc.html` in the project root are the original design spec and prototype this site was built from. They're kept for reference but aren't used at runtime or build time.
