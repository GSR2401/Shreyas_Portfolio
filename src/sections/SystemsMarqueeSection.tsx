import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { AdditionalProject, Project } from '../data/portfolio';
import { additionalProjects, featuredProjects } from '../data/portfolio';
import SystemDiagram from '../components/SystemDiagram';
import MoreProjectDiagram from '../components/MoreProjectDiagram';
import aboutImg from '../data/pictures/About.jpg';
import experienceImg from '../data/pictures/work-experience.png';
import projectsImg from '../data/pictures/project.jpeg';
import skillsImg from '../data/pictures/skills.png';
import writingImg from '../data/pictures/blog.jpeg';
import contactImg from '../data/pictures/contact.jpeg';

const ROW_COLOR = { section: '#8EA7FF', project: '#79E0C3' };

interface SectionTileConfig {
  label: string;
  href: string;
  image: string;
}

// NOTE: these 6 images are placeholders (generic stock/clip-art the user
// dropped into src/data/pictures) — swap for real, rights-cleared assets
// before this site goes live. `skills.png` in particular carries a visible
// third-party "Warehouse" logo/watermark and must not ship publicly as-is.
const SECTION_TILES: SectionTileConfig[] = [
  { label: 'About', href: '#about', image: aboutImg },
  { label: 'Experience', href: '#experience', image: experienceImg },
  { label: 'Projects', href: '#projects', image: projectsImg },
  { label: 'Skills', href: '#skills', image: skillsImg },
  { label: 'Writing', href: '#writing', image: writingImg },
  { label: 'Contact', href: '#contact', image: contactImg },
];

type ProjectTileConfig =
  | { kind: 'featured'; project: Project }
  | { kind: 'more'; project: AdditionalProject };

const PROJECT_TILES: ProjectTileConfig[] = [
  ...featuredProjects.map((project): ProjectTileConfig => ({ kind: 'featured', project })),
  ...additionalProjects.map((project): ProjectTileConfig => ({ kind: 'more', project })),
];

const TILE_CLASS =
  'group relative flex h-[160px] min-w-[240px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-4 transition-colors duration-300 hover:border-white/25 sm:h-[200px] sm:min-w-[280px] sm:p-5 lg:h-[240px] lg:min-w-[390px]';

function TileChrome({ index, color }: { index: number; color: string }) {
  return (
    <div className="relative flex items-center justify-between">
      <span className="font-mono text-[0.6rem] uppercase tracking-[.18em] text-muted">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
    </div>
  );
}

function TileGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          'linear-gradient(rgba(215,226,234,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,.05) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
      }}
    />
  );
}

/**
 * A section tile: clicking it scrolls to that section of the page (not an
 * external link). The photo carries its own visible label baked in, so the
 * accessible name moves to `aria-label` on the link instead of a text node.
 */
function SectionTile({ index, config }: { index: number; config: SectionTileConfig }) {
  return (
    <a href={config.href} aria-label={config.label} className={TILE_CLASS}>
      <img src={config.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/50"
      />
      <TileChrome index={index} color={ROW_COLOR.section} />
    </a>
  );
}

/** A project tile: clicking it scrolls to that project's card on the page (not GitHub). */
function ProjectTile({ index, item }: { index: number; item: ProjectTileConfig }) {
  const href = `#project-${item.project.number}`;
  const title = item.project.title;

  return (
    <a href={href} className={TILE_CLASS}>
      <TileGrid />
      <TileChrome index={index} color={ROW_COLOR.project} />
      <div className="relative mx-auto w-[100px] sm:w-[120px] lg:w-[150px]">
        {item.kind === 'featured' ? (
          <SystemDiagram visualType={item.project.visualType} />
        ) : (
          <MoreProjectDiagram diagram={item.project.diagram} />
        )}
      </div>
      <span className="relative text-sm font-medium text-text sm:text-base">{title}</span>
    </a>
  );
}

/**
 * Two rows of clickable preview tiles, translated horizontally as this
 * section scrolls through the viewport — row 1 (site sections) rightward,
 * row 2 (projects) leftward. Progress is tracked from the moment the
 * section enters the viewport to the moment it fully exits (i.e. exactly
 * when the About section below it is about to appear), and each row's
 * travel distance is derived from its own measured tile-set width so that
 * every row completes exactly two full passes through its unique tiles
 * over that span. Progress is smoothed through a spring so the motion
 * reads as a gentle drift rather than snapping directly to scroll speed.
 */
export default function SystemsMarqueeSection() {
  const shouldReduceMotion = useReducedMotion();
  const reduce = shouldReduceMotion === true;

  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  const [unitWidth1, setUnitWidth1] = useState(0);
  const [unitWidth2, setUnitWidth2] = useState(0);

  // One "unit" is the pixel distance from the start of the first copy of the
  // unique tile set to the start of the second copy — i.e. exactly one full
  // pass through the tiles at the current breakpoint. Re-measured on resize
  // since tile widths change across breakpoints (see TILE_CLASS).
  useEffect(() => {
    const measure = () => {
      const row1 = rowOneRef.current;
      const row2 = rowTwoRef.current;
      if (row1 && row1.children.length > SECTION_TILES.length) {
        const first = row1.children[0] as HTMLElement;
        const secondCopyStart = row1.children[SECTION_TILES.length] as HTMLElement;
        setUnitWidth1(secondCopyStart.offsetLeft - first.offsetLeft);
      }
      if (row2 && row2.children.length > PROJECT_TILES.length) {
        const first = row2.children[0] as HTMLElement;
        const secondCopyStart = row2.children[PROJECT_TILES.length] as HTMLElement;
        setUnitWidth2(secondCopyStart.offsetLeft - first.offsetLeft);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (rowOneRef.current) observer.observe(rowOneRef.current);
    if (rowTwoRef.current) observer.observe(rowTwoRef.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.5 });

  // Row 1 starts pre-shifted left by two units and eases back to its
  // natural resting position — still reads as rightward drift, but bounded,
  // so it never runs out of tiles on the left the way an unbounded offset
  // would. Row 2 eases from its resting position to two units left.
  const xRowOne = useTransform(smoothProgress, [0, 1], [-(unitWidth1 * 2), 0]);
  const xRowTwo = useTransform(smoothProgress, [0, 1], [0, -(unitWidth2 * 2)]);

  const rowOneItems = [...SECTION_TILES, ...SECTION_TILES, ...SECTION_TILES, ...SECTION_TILES];
  const rowTwoItems = [...PROJECT_TILES, ...PROJECT_TILES, ...PROJECT_TILES, ...PROJECT_TILES];

  return (
    <section
      aria-label="Site sections and projects"
      id="systems"
      ref={sectionRef}
      className="overflow-hidden bg-bg py-24 md:py-32"
    >
      <div className="flex flex-col gap-3">
        <motion.div
          ref={rowOneRef}
          style={{ x: reduce ? 0 : xRowOne }}
          className="flex w-max gap-3 will-change-transform"
        >
          {rowOneItems.map((config, i) => (
            <SectionTile key={`row1-${config.label}-${i}`} index={i} config={config} />
          ))}
        </motion.div>
        <motion.div
          ref={rowTwoRef}
          style={{ x: reduce ? 0 : xRowTwo }}
          className="flex w-max gap-3 will-change-transform"
        >
          {rowTwoItems.map((item, i) => (
            <ProjectTile key={`row2-${item.project.number}-${i}`} index={i} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
