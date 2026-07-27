# PRD — Shreyas Reddy Gaddampally, Portfolio Site

**Page title:** `Shreyas Reddy Gaddampally — AI & Distributed Systems Engineer`
**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide React
**Reference design:** `Shreyas Reddy Gaddampally - Portfolio.dc.html` in this project (single-file HTML prototype — use it as the visual source of truth).

---

## 1. Goal

A dark, technical, cinematic single-page portfolio that positions Shreyas as an **AI infrastructure / distributed systems engineer** — not a generic full-stack dev. Recruiters must be able to scan it in 60 seconds; engineers must find it technically credible.

### Hard constraints
- No resume section, button, link, or download anywhere.
- No profile photograph. The hero visual is an abstract animated distributed-system diagram.
- No Three.js. Depth comes from CSS 3D (`perspective`, `rotateX/Y`, layered planes).
- No fabricated content: no invented metrics, dates, testimonials, screenshots, read counts, or demo links.
- No Matrix rain, glowing binary, or neon-hacker clichés.

---

## 2. Design system

### Color
| Token | Value | Use |
|---|---|---|
| `bg` | `#0C0C0C` | primary dark background |
| `surface` | `#121416` / `#111315` | cards, panels |
| `panel` | `#0C0E10` | diagram wells inside cards |
| `light` | `#F2F5F7` | Experience section background |
| `white` | `#FFFFFF` | Skills section background |
| `text` | `#D7E2EA` | body text on dark |
| `muted` | `rgba(215,226,234,0.58)` | secondary text on dark |
| `ink` | `#0C0C0C` | text on light |
| `accent` | `#8EA7FF` | primary accent (blue) |
| `accent2` | `#79E0C3` | secondary accent (green) |
| `accent3` | `#D997FF` | warm accent (violet) |
| `borderDark` | `rgba(215,226,234,0.18)` | borders on dark |
| `borderLight` | `rgba(12,12,12,0.15)` | borders on light |

Max two background colors per screen. Accents are used sparingly, for state and emphasis only.

### Type
- Google Font **Kanit**, weights 300–900. Headings 800/900, uppercase, `tracking-[-0.045em]`.
- Technical readouts, labels, dates, indices use a **monospace system stack**: `ui-monospace, SFMono-Regular, Menlo, monospace`, uppercase, `letter-spacing: .16–.2em`, 0.55–0.62rem.
- All display sizes use `clamp()`. Never below 12px anywhere.

### Gradient heading
```css
.system-heading {
  background: linear-gradient(180deg, #646973 0%, #bbccd7 55%, #eef6fa 100%);
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent;
}
```
Applied to: Shreyas / Reddy / Gaddampally, About, Featured Projects, More Projects, Education & Research, Technical Writing, Let's Build Reliable Systems.

### Global reset
```css
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #root { min-height: 100%; background: #0c0c0c; font-family: "Kanit", sans-serif; }
html { scroll-behavior: smooth; }
body { overflow-x: hidden; }
::selection { background: #8ea7ff; color: #0c0c0c; }
```
Main wrapper: `overflow-x: clip; background: #0c0c0c;`

### Surfaces & shape
- Section transitions between dark and light use `rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]` plus a negative top margin (`-mt-10 … -mt-14`) so the next section overlaps the previous one.
- Cards: `rounded-[30px]`–`rounded-[60px]`, 1px borders, no drop shadows except on the gradient button.
- Primary button gradient:
  `linear-gradient(123deg,#142541 7%,#485cc7 38%,#6557b8 70%,#157d72 100%)`
  `box-shadow: 0 4px 18px rgba(72,92,199,.26), 4px 4px 14px rgba(121,224,195,.14) inset;`
- Secondary button: transparent pill, 2px border, `rgba(215,226,234,.26)`.

---

## 3. Page structure (exact order)

1. HeroSection (with Navbar)
2. SystemsMarqueeSection
3. AboutSection
4. ExperienceSection — light
5. FeaturedProjectsSection — sticky card stack
6. MoreProjectsSection
7. SkillsSection — white
8. EducationSection
9. WritingSection
10. ContactSection
11. Footer

> There is **no** PrivateRecall case-study section. PrivateRecall appears only as Featured Project 03.

### 3.1 Hero
- Sticky navbar, `rgba(12,12,12,.74)` + `backdrop-blur`, bottom hairline. Left: `SR` monogram tile + "Shreyas Reddy". Right: About / Experience / Projects / Skills / Contact, uppercase, `tracking-[.14em]`, hover `opacity: .7`. Fades in from `y: -20`.
- Eyebrow: `SOFTWARE ENGINEER · AI INFRASTRUCTURE · DISTRIBUTED SYSTEMS`, `#79E0C3`, `tracking-[.24em]`.
- Name in three overflow-hidden lines, each animating up independently (delays 0.1 / 0.18 / 0.26, `y: 60/60/40`):
  `SHREYAS` `REDDY` at `clamp(3.5rem, 13.4vw, 13.5rem)`, `GADDAMPALLY` at `clamp(2rem, 6.6vw, 6.6rem)`.
  Line boxes must be `line-height: 1.05` with negative bottom margins — a `0.78` line-height clips the glyphs inside the overflow wrapper.
- Two-column row: left = tagline (`Building reliable AI and distributed systems`), description, "Currently exploring" status badge with a pulsing green dot, and the two buttons (`Explore Projects` → `#projects`, `Contact Me` → `#contact`). Right = the system visual.
- Bottom bar: location (`Sunnyvale, California / United States`) left; three metrics right — `60%` retrieval cost reduction (EchoStar), `3×` analytics throughput (PoliTech Labs), `99.9%` observed uptime (EchoStar). Each metric names its employer so it never reads as a site-wide claim.

**Hero visual (no photo).** SVG `viewBox="0 0 600 500"` inside a `Magnet` wrapper (padding 150, strength 4), on a container carrying `perspective(1100px) rotateX(~6deg) rotateY(~-4.5deg)`, above a CSS grid "floor" plane (`rotateX(66deg)` + radial mask). Contents:
- 1 primary/coordinator node (`PRIMARY`, `TERM 42`) with a rotating arc,
- 4 follower replicas + 1 API ingress node + 1 R5 node = 7 nodes total,
- curved dashed edges with `dashFlow` animation and small packets travelling along them,
- a vector-store cluster panel (`512-D · COSINE`) and a replicated-log panel (`COMMIT INDEX 1284`) with sequentially committing entries,
- three HUD readouts **drawn inside the SVG** (not absolutely-positioned DOM chips, which collide with the SVG labels): `CONSENSUS HEALTHY`, `P95 750 MS`, `REPLICAS 5/5`.

### 3.2 Systems marquee
Two rows of tiles that translate with page scroll — row 1 rightward, row 2 leftward. Tiles: `min-w-[240–390px]`, `h-[160–240px]`, `rounded-3xl`, 1px border, subtle grid texture, index, label, and one of four motifs (scatter+path, bars, ring, flow lines) tinted `#8EA7FF` (row 1) / `#79E0C3` (row 2). Arrays duplicated for seamless motion. `will-change: transform`, passive scroll listener.

Row 1: AI Infrastructure, Retrieval-Augmented Generation, LLM Inference, Vector Search, Agent Memory, Multimodal AI, Production Observability, Cloud Infrastructure, Backend Systems, Semantic Retrieval, Model Evaluation.
Row 2: Paxos, PBFT, Raft, Two-Phase Commit, Sharding, Replication, Leader Election, Write-Ahead Logging, Linearizability, Fault Tolerance, Distributed Transactions.

### 3.3 About
Centered, min-height 100vh. Heading `About` at `clamp(3rem,12vw,160px)`. Three paragraphs revealed on scroll (character-by-character `AnimatedText`, offset `["start 0.8","end 0.2"]`, per-char opacity 0.2 → 1).

Copy is **deliberately generic** — no employer names, no metrics (those live in Experience):

> I am a software engineer and recent Master of Science in Computer Science graduate focused on building reliable AI, backend, and distributed systems. I work across the full lifecycle of data-intensive software: designing APIs and distributed services, improving performance, deploying cloud infrastructure, and measuring reliability through production observability.

> My work spans production retrieval systems and AI infrastructure, event-driven backend services, and consensus-based distributed systems. I care about the parts that decide whether software holds up in production: latency budgets, failure modes, recovery paths, and the telemetry that makes all three visible.

> I am currently a Visiting Scholar in academic research, evaluating retrieval-augmented generation approaches for spatial and geographic data.

Four decorative 3D-tilted objects float at the corners — `EMBEDDINGS 500K+` vector cluster, `RAFT LOG COMMITTED`, `QUERY → RETRIEVE → RERANK`, `QUORUM 4/5`. They must be **hidden below ~1400px viewport width** so they never overlap the text.

### 3.4 Experience — accordion
Light `#F2F5F7`, rounded top. Heading `Experience` at `clamp(3rem,11vw,150px)`.

Each entry is a **collapsible row**. The always-visible header is a full-width `<button>` containing: index (`01`–`04`), role, organization, dates, location, and a 40px circular chevron that rotates 180° when open. Clicking or activating by keyboard expands a two-column panel: left = stack tags (+ any extra meta), right = impact bullets. Entry 01 is open by default; `aria-expanded` tracks state; rows are separated by `border-t border-black/15`.

| # | Role | Org | Location | Dates |
|---|---|---|---|---|
| 01 | Visiting Scholar | Stony Brook University — Department of Computer Science | Stony Brook, New York | July 2026 – Present |
| 02 | Software Engineer Intern | EchoStar Corporation — Boost Mobile 5G | Littleton, Colorado, United States | May 2025 – August 2025 |
| 03 | Graduate Research Assistant — PoliTech Labs | Stony Brook University | Stony Brook, New York | August 2024 – May 2026 |
| 04 | Software Engineer | Marvel Geospatial Solutions | — | June 2023 – June 2024 |

**01** meta: full-time research, non-salaried visiting position; Supervisor: Professor Fusheng Wang.
Bullets: run experiments evaluating RAG approaches on spatial and geographic data; analyze results and compare retrieval strategies for geographic information retrieval use cases.
Tags: RAG, Geographic Data, Spatial Retrieval, Experimentation, Retrieval Evaluation.

**02** bullets: cut RAG retrieval cost 60% (~$15,000 annualized) at 750 ms p95 by re-architecting the retrieval layer and migrating 500,000+ embeddings to Amazon S3 Vectors with Amazon Bedrock; shipped production full-stack tooling in Python, TypeScript, Go and React serving 20,000+ reports and cutting operational overhead 70%+ via Docker and CI; implemented telemetry supporting 99.9% uptime with CloudWatch metrics, structured logging, alerting and dashboards across EC2 and Lambda.
Tags: Python, Go, TypeScript, React, Amazon Bedrock, Amazon S3 Vectors, AWS Lambda, EC2, CloudWatch, Docker, CI/CD.

**03** bullets: improved REST API query performance 40% across 100,000+ records with Spring Boot services, PostgreSQL indexing, caching and transactional consistency; built a distributed analytics platform (Java, Spring Boot, PostgreSQL) at 3× throughput across 20,000+ records on HPC clusters; built Grafana dashboards for latency, throughput, errors and p50/p90/p99 and automated regression testing and CI/CD gates with GitHub Actions.
Tags: Java, Spring Boot, PostgreSQL, REST APIs, Grafana, GitHub Actions, HPC, Distributed Analytics.

**04** bullets: architected event-driven backend services and ETL pipelines in Java, Kafka, PostgreSQL and AWS, scaling throughput from 1K to 16K events/sec by migrating to horizontally scaled services on Docker and Kubernetes; cut API p95 latency from 1.4 s to 280 ms by profiling slow paths, tuning PostgreSQL queries and indexes, adding Redis caching and optimizing hot data flows; improved production reliability with idempotent processing, retries, dead-letter queues, health checks and automated recovery, plus Grafana monitoring and alerting that cut recurring failures 70% and maintained 99.95% availability; owned customer-facing backend services across implementation, testing, CI/CD, Kubernetes deployment, monitoring and incident response, partnering with engineers and PMs on architectural trade-offs.
Tags: Java, Kafka, PostgreSQL, AWS, Docker, Kubernetes, Redis, ETL, Event-Driven Architecture, Grafana, CI/CD.

### 3.5 Featured projects — sticky stack
Dark, rounded top, `id="projects"`. Intro line: *Systems built around consensus, retrieval, privacy, automation, and interactive data exploration.*

Five cards. Each wrapper is ~`94vh`; each card is `position: sticky` at `top: clamp(84px,10vh,116px) + index*14px` and scales/recedes (`rotateX(6deg) scale(.9)`, `brightness(.45)`) as the next card scrolls over it — `targetScale = 1 - (total - 1 - index) * 0.025`. Below `md`, cards behave as normal stacked cards (no pinning).

Card content: number · type chip · title · Problem / Implementation / Result (Result emphasised) · tags · GitHub button · Demo button only where a demo exists · a bespoke SVG/CSS technical visualization. **No screenshots.**

| # | Title | Type | GitHub | Demo |
|---|---|---|---|---|
| 01 | ShardVault | Distributed Systems | `GSR2401/ShardVault---Byzantine-Fault-Tolerant-Distributed-Banking` | none |
| 02 | TrafficLens | Interactive Analytics | `GSR2401/Traffic-Lens` | `https://youtu.be/sLerU2EOjVk` |
| 03 | PrivateRecall | Local Multimodal AI | `GSR2401/PrivateRecall` | none |
| 04 | JobHunt AI | Automation | `GSR2401/linkedin-job-bot` | none |
| 05 | WebWeaveAI | Retrieval-Augmented Generation | `GSR2401/WebWeaveAI` | none |

Visualizations:
- **ShardVault** — `PREPARE → CONSENSUS → COMMIT` rail with a packet, three shard clusters of four replicas, one blinking Byzantine node (`BYZANTINE NODE ISOLATED`), footer `ATOMIC COMMIT · WAL FLUSHED · f = 1 TOLERATED`.
- **TrafficLens** — coordinated dashboard: filter chips, abstract geographic point density with a dashed selected region, radial summary rings, incidents/hour time series drawn on scroll, parallel coordinates.
- **PrivateRecall** — on-device pipeline inside a dashed device boundary: screenshots / voice notes / text notes → BLIP + Whisper (or direct text) → SentenceTransformers → FAISS + SQLite → local recall, with a lock icon and `DATA NEVER LEAVES DEVICE`.
- **JobHunt AI** — `5 × 17 = 85` config maths, an 85-cell grid, `PLAYWRIGHT → DEDUPLICATION → GOOGLE SHEETS` with a travelling packet, `GITHUB ACTIONS · RUNS EVERY 4 HOURS`, `NO LOGIN`, and the documented example run (312 listings, ~342 s).
- **WebWeaveAI** — vertical `URL → CRAWL → MARKDOWN → CHUNK + EMBED → CHROMADB → RETRIEVE → ANSWER` with a routing branch to `OPENAI MODELS` **or** `LOCAL OLLAMA`, plus a persistent-index strip.

Copy for each card (problem / implementation / result) is in the reference HTML — reuse verbatim.

### 3.6 More projects
Dark. Three compact cards in `grid-cols-1 md:grid-cols-2 xl:grid-cols-3`, each with number, small animated diagram, title, problem, implementation, result (left accent rule), tags, GitHub link.
- 06 Distributed Banking System — Paxos and 2PC → `GSR2401/Distributed-Banking-System---Paxos-2PC-Implementation`
- 07 Linear PBFT Consensus → `GSR2401/Linear-Pbft-Consensus`
- 08 Fault-Tolerant Raft Key-Value Store → `GSR2401/FaultTolerant-raft-key-value-store`

### 3.7 Skills — `id="skills"`
White, rounded top. Heading `Systems Toolkit`. Seven categories, each a row: large muted index, category name, wrapped tag pills that invert to black on hover; row shifts right slightly on hover.
01 Languages · 02 AI and Agents · 03 Distributed Systems · 04 Backend and Data · 05 Frontend · 06 Cloud and Infrastructure · 07 Observability and Testing. (Full tag lists in the reference HTML.)

### 3.8 Education & Research
Dark, rounded top, overlapping the white section. Two full-width degree cards (meta column + detail column):
- **M.S. Computer Science**, Stony Brook University, Stony Brook NY, Aug 2024 – May 2026. Coursework chips; academic roles (RA — Prof. Robert Kelly, CSE 416; TA — Prof. Anita Wasilewska, CSE 581; TA — Prof. Eleanor Morrison, CSE 312).
- **B.Tech. CSE**, VNR Vignana Jyothi Institute of Engineering and Technology (JNTUH), Hyderabad, India, Aug 2020 – May 2024. Coursework chips; academic roles (Dr. Pasupuleti Venkata Siva Kumar — DAA; Dr. Malige Gangappa — deep learning, image processing/restoration, AI-generated image recognition, driver-distraction detection); **publications** listed under this card:
  - *Vehicle and Driver Based Distraction Detection Methods: An Implementation Review* — JETIR, December 2023 — `https://www.jetir.org/view?paper=JETIR2312282`
  - *Reinforcing Visual Content Integrity through Image Restoration and AI Recognition* — IJFMR, August 2024 — `https://www.ijfmr.com/research-paper.php?id=24054`

Education sits **below** professional experience in the page order.

### 3.9 Technical writing
One featured article card linking to `https://medium.com/p/03eb4f1657a7?postPublishedType=initial`: *Long-Running Agent Memory and Context Compaction*, topic chips, external-link icon, and an abstract hierarchical memory tree (raw turns → summaries → root context) with packets climbing the tree. **No dates, read counts, or reaction counts.**

### 3.10 Contact — `id="contact"`
Heading `Let's Build Reliable Systems` (gradient). Supporting paragraph + location. Three large rows (Email / LinkedIn / GitHub) with Lucide `Mail`, `Linkedin`, `Github` icons and an `ArrowUpRight`, each sliding ~14px right and tinting green on hover. Then a large gradient `Contact Me` button opening the mailto.
- `shreyasreddy.gaddampally@gmail.com`
- `https://www.linkedin.com/in/shreyasreddy-gaddampally` → shown as `shreyasreddy-gaddampally`
- `https://github.com/GSR2401` → shown as `GSR2401`

### 3.11 Footer
`SHREYAS REDDY GADDAMPALLY` / `AI · BACKEND · DISTRIBUTED SYSTEMS` (accent), "Designed and built with React, TypeScript, Tailwind CSS, and Framer Motion.", `© 2026 Shreyas Reddy Gaddampally`, and a back-to-top pill with `ArrowUp`. No resume link.

---

## 4. Components

| Component | Notes |
|---|---|
| `FadeIn<T>` | polymorphic Framer wrapper. Props `as, delay, duration = .7, x = 0, y = 30, className, children`. `initial {opacity:0,x,y}` → `whileInView {opacity:1,x:0,y:0}`, `viewport {once:true, margin:"50px", amount:0}`, ease `[0.25,0.1,0.25,1]`. Use `motion.create()`. |
| `Magnet` | pointer-following translate `translate3d(dx/strength, dy/strength, 0)` when the cursor is within `padding` of the element box; resets otherwise. Active `transform .3s ease-out`, inactive `transform .6s ease-in-out`. Disabled on touch and under reduced motion. Listener is passive and removed on unmount. |
| `AnimatedText` | per-character scroll reveal via `useScroll({ target, offset:["start 0.8","end 0.2"] })`, opacity 0.2 → 1 by normalized index. Invisible placeholder char + absolutely positioned animated char; spaces and screen-reader text preserved. |
| `GradientButton` | props `label, href, external, icon, className`. |
| `GhostButton` | same props, 2px outlined pill. |
| `TechTag` | small pill, optional accent variant, light/dark variants. |
| `ExperienceItem` | accordion row; owns `open` state (lifted to the section so only the intended entries are open), `aria-expanded`, `aria-controls`, chevron rotation, height animation. |
| `ProjectCard` | sticky-stack featured card, see interface below. |
| `SystemDiagram` | SVG visualization dispatcher keyed by `visualType`. |
| `Metric` | `value`, `label`, `context`. |
| `Navbar` | sticky, blurred, anchor links. |

```ts
interface Project {
  number: string;
  title: string;
  type: string;
  problem: string;
  implementation: string;
  result: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  visualType: 'pbft' | 'analytics' | 'multimodal' | 'automation' | 'rag';
}
```

---

## 5. Data

All content lives in `src/data/portfolio.ts` with explicit interfaces, exporting:
`profile`, `socials`, `experience`, `featuredProjects`, `additionalProjects`, `skills`, `education`, `publications`, `writing`.
No long copy hardcoded inside section components. No `any`.

---

## 6. Motion

Easing everywhere: `[0.25, 0.1, 0.25, 1]`.
Motion should explain the engineering: packets between nodes, log entries committing in sequence, retrieval paths lighting up, embedding points clustering, chart paths drawing in, consensus acknowledgements, cards stacking, text fading in per character, marquees moving with scroll.
Avoid: constant high-speed motion, flashing, large parallax, springy bounce, animating every text element separately.
Respect `prefers-reduced-motion: reduce` — disable all non-essential animation and render final states.

---

## 7. Accessibility & performance

- Semantic landmarks; one `h1`; ordered heading levels.
- Everything interactive is keyboard reachable with a visible focus ring (`2px #79E0C3`, offset 3px). Accordion headers are real `<button>`s.
- `aria-label` on every icon-only link; `aria-hidden` on decorative SVG; descriptive `role="img"` + `aria-label` on meaningful diagrams.
- External links: `target="_blank" rel="noopener noreferrer"`.
- WCAG AA contrast for all text.
- No horizontal scrolling at any width from 320px up; long technical words must not overflow.
- Passive scroll listeners, all listeners cleaned up on unmount; `will-change: transform` only on actively animated elements; lazy-load below-the-fold visuals; avoid heavy blur on mobile.
- Smooth in-page scrolling accounts for the sticky navbar (`scroll-margin-top` on targeted sections).

---

## 8. Responsive

Tailwind default breakpoints. Works 320px → ultra-wide.
On small screens: reduce decorative diagrams, stack two-column content, disable sticky card pinning, keep tap targets ≥44px, wrap tags, reduce motion.

---

## 9. SEO & assets

```html
<title>Shreyas Reddy Gaddampally — AI & Distributed Systems Engineer</title>
<meta name="description" content="Portfolio of Shreyas Reddy Gaddampally, building reliable AI, backend, and distributed systems.">
<meta property="og:title" content="Shreyas Reddy Gaddampally — AI & Distributed Systems">
<meta property="og:description" content="Software engineer building reliable AI infrastructure, backend services, retrieval systems, and fault-tolerant distributed software.">
```
Social preview image: dark, name + tagline over a subtle distributed-node pattern in the accent palette. No photo.
Favicon: inline SVG, `SR` in light type on `#0C0C0C` with a connected-node motif in `#8EA7FF` / `#79E0C3`.

---

## 10. Acceptance criteria

- [ ] Zero console errors and zero TypeScript errors; `tsc --noEmit` and `vite build` clean.
- [ ] `document.scrollWidth === document.clientWidth` at 320, 375, 768, 1024, 1440, 1920.
- [ ] No resume affordance, no photograph, no Three.js dependency.
- [ ] Every GitHub, publication and article link resolves and opens in a new tab with `rel="noopener noreferrer"`.
- [ ] Every nav anchor scrolls to its section, clear of the sticky navbar.
- [ ] Only TrafficLens shows a demo button.
- [ ] Experience rows collapse and expand by mouse and keyboard, with correct `aria-expanded`.
- [ ] Hero HUD readouts never overlap node or panel labels at any width.
- [ ] About decorations never overlap the paragraphs.
- [ ] With `prefers-reduced-motion: reduce`, all content is visible and static.
- [ ] Every metric on the page is attributed to the work it came from.
