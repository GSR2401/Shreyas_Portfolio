# Build prompt — Claude Code

Paste this into Claude Code from the project root. Keep `prd.md` and the reference file next to it.

---

## Prompt

Build a production-quality personal portfolio site from the spec in **`prd.md`**. Read it fully before writing any code.

There is a working single-file HTML prototype in this folder: **`Shreyas Reddy Gaddampally - Portfolio.dc.html`**. It is the visual source of truth — open and read it. Every color, size, spacing value, SVG diagram, animation, and every word of copy already exists there. Port it, don't reinvent it. Where `prd.md` and the prototype disagree, `prd.md` wins.

**Stack:** Vite + React 18 + TypeScript (strict) + Tailwind CSS + Framer Motion + Lucide React. No other runtime dependencies. No Three.js. No UI kit.

### File structure

```
src/
  components/
    AnimatedText.tsx
    ExperienceItem.tsx
    FadeIn.tsx
    GhostButton.tsx
    GradientButton.tsx
    Magnet.tsx
    Metric.tsx
    Navbar.tsx
    ProjectCard.tsx
    SystemDiagram.tsx
    TechTag.tsx
  data/
    portfolio.ts
  sections/
    AboutSection.tsx
    ContactSection.tsx
    EducationSection.tsx
    ExperienceSection.tsx
    FeaturedProjectsSection.tsx
    Footer.tsx
    HeroSection.tsx
    MoreProjectsSection.tsx
    SkillsSection.tsx
    SystemsMarqueeSection.tsx
    WritingSection.tsx
  App.tsx
  main.tsx
  index.css
index.html
tailwind.config.ts
```

There is **no** `PrivateRecallCaseStudySection` — PrivateRecall is Featured Project 03 only.

### How to work

1. Scaffold Vite + React + TS, wire Tailwind, extend the theme with the color tokens and the Kanit font from `prd.md`. Put the reset, `.system-heading`, `::selection`, keyframes, and focus styles in `index.css`.
2. Write `src/data/portfolio.ts` first — all copy, links, tags, bullets, coursework, publications — with explicit interfaces and no `any`. Copy the strings verbatim from the prototype; do not paraphrase, shorten, or invent anything.
3. Build the reusable components, then the sections in page order.
4. Port each SVG diagram from the prototype into `SystemDiagram.tsx` (dispatch on `visualType`) and into the section files for the hero and decorative objects. Keep the viewBox coordinates — they are already collision-free.
5. Run `tsc --noEmit` and `vite build` and fix everything before you report done.

### Non-negotiables

- No resume section, button, link, or download anywhere on the site.
- No profile photograph. The hero centerpiece is the animated distributed-system SVG.
- No invented content: no fake metrics, dates, companies, testimonials, screenshots, read counts, or demo links. Only TrafficLens has a demo URL.
- Every metric shown must name the work it came from.
- Respect `prefers-reduced-motion`; with it enabled, all content renders visible and static.
- No horizontal overflow between 320px and ultra-wide.
- All interactive elements keyboard accessible with a visible focus ring; icon-only links get `aria-label`; external links get `target="_blank" rel="noopener noreferrer"`.
- Clean up every scroll/pointer/resize listener on unmount; use passive listeners.
- Zero console errors, zero TypeScript errors, no dead links, no non-functional buttons.

### Things that are easy to get wrong — get them right the first time

- **Hero name lines.** Each of `SHREYAS` / `REDDY` / `GADDAMPALLY` sits in an `overflow-hidden` wrapper and animates up from `y: 60/60/40` at delays `0.1/0.18/0.26`. Set the line box to `leading-[1.05]` and pull the lines together with negative bottom margins. A `leading-[0.78]` line box clips the glyphs.
- **Hero HUD readouts.** `CONSENSUS HEALTHY`, `P95 750 MS`, `REPLICAS 5/5` must be drawn **inside** the SVG in viewBox coordinates. Absolutely positioned DOM chips over the SVG collide with the node and panel labels at some widths.
- **About decorations.** The four floating objects must disappear entirely below ~1400px viewport width, not shrink into the text.
- **Sticky project stack.** Each card pins at `top: clamp(84px,10vh,116px)` plus `index * 14px`, inside a ~`94vh` wrapper, and scales to `targetScale = 1 - (total - 1 - index) * 0.025` with a slight `rotateX` as later cards scroll over it. Disable pinning below `md`.
- **Experience accordion.** Header row shows only index, role, org, dates, location, and a chevron; the bullets and stack tags live in the collapsible panel. Entry 01 open by default. Real `<button>` elements, animated height, correct `aria-expanded` / `aria-controls`.
- **Section overlap.** Dark→light→dark transitions use rounded top corners plus a negative top margin so sections overlap; keep the `z-index` order from the prototype.
- **Marquee.** Two rows moving in opposite directions driven by page scroll, arrays duplicated for seamless motion, `will-change: transform`, passive listener.

### Deliverable

A running `npm run dev` site that matches the prototype visually, plus a short `README.md` covering scripts, structure, and where to edit content (`src/data/portfolio.ts`).

---

## Follow-up prompts

**Deploy:** `Add a GitHub Actions workflow that builds this Vite site and deploys it to GitHub Pages on push to main, with the correct base path.`

**Audit:** `Audit the built site: run tsc --noEmit, check for horizontal overflow at 320/375/768/1024/1440/1920, verify every external link has target="_blank" rel="noopener noreferrer", verify every nav anchor resolves, and confirm all content renders with prefers-reduced-motion: reduce. Fix what you find.`

**Content edit:** `In src/data/portfolio.ts, <change>. Do not touch layout, styling, or any other content.`
