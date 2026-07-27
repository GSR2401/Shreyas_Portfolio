import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../data/portfolio';
import TechTag from './TechTag';
import GhostButton from './GhostButton';
import GradientButton from './GradientButton';
import SystemDiagram from './SystemDiagram';

export interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

const DESKTOP_QUERY = '(min-width: 768px)';

/** Tracks whether the viewport is at/above Tailwind's `md` breakpoint. */
function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    const handleChange = () => setIsDesktop(mql.matches);
    handleChange();
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
}

/**
 * Sticky-stack featured project card. Pins in place while later cards
 * scroll over it, receding slightly in scale and tilt — disabled below
 * `md` and under `prefers-reduced-motion`, where it renders as a normal
 * static stacked card.
 */
export default function ProjectCard({ project, index, total }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });

  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scaleRaw = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const rotateXRaw = useTransform(scrollYProgress, [0, 1], [0, 6]);

  const isPinned = isDesktop && !shouldReduceMotion;
  const scale = isPinned ? scaleRaw : 1;
  const rotateX = isPinned ? rotateXRaw : 0;

  return (
    <div ref={ref} className={isDesktop ? 'h-[94vh]' : undefined}>
      <motion.div
        id={`project-${project.number}`}
        style={{
          scale,
          rotateX,
          position: isDesktop ? 'sticky' : 'relative',
          top: isDesktop ? `calc(clamp(84px,10vh,116px) + ${index * 14}px)` : undefined,
          scrollMarginTop: '90px',
        }}
        className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 overflow-hidden rounded-[40px] border border-borderDark bg-surface-alt p-6 md:grid-cols-2 md:p-10"
      >
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-[.2em] text-muted">{project.number}</span>
            <TechTag label={project.type} variant="accent" />
          </div>

          <h3 className="text-4xl font-extrabold leading-[0.94] tracking-tight text-[#EEF6FA] md:text-6xl">
            {project.title}
          </h3>

          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-1 font-mono text-[0.56rem] uppercase tracking-[.2em] text-muted">Problem</p>
              <p className="text-sm font-light leading-relaxed text-text/70">{project.problem}</p>
            </div>
            <div>
              <p className="mb-1 font-mono text-[0.56rem] uppercase tracking-[.2em] text-muted">Implementation</p>
              <p className="text-sm font-light leading-relaxed text-text/70">{project.implementation}</p>
            </div>
            <div className="border-l-2 border-accent2/50 pl-4">
              <p className="mb-1 font-mono text-[0.56rem] uppercase tracking-[.2em] text-accent2">Result</p>
              <p className="text-sm font-medium leading-relaxed text-text/90">{project.result}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechTag key={tag} label={tag} />
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <GhostButton
              label="View on GitHub"
              href={project.githubUrl}
              external
              icon={<Github size={15} aria-hidden="true" />}
            />
            {project.demoUrl && (
              <GradientButton
                label="Watch Demo"
                href={project.demoUrl}
                external
                icon={<ArrowUpRight size={16} aria-hidden="true" />}
              />
            )}
          </div>
        </div>

        <div className="relative flex min-w-0 items-center justify-center overflow-hidden rounded-[30px] border border-borderDark bg-panel p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(215,226,234,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,.04) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <SystemDiagram visualType={project.visualType} className="relative max-h-[52vh]" />
        </div>
      </motion.div>
    </div>
  );
}
