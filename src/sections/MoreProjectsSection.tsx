import type { AdditionalProject } from '../data/portfolio';
import { additionalProjects } from '../data/portfolio';
import TechTag from '../components/TechTag';
import GhostButton from '../components/GhostButton';
import MoreProjectDiagram from '../components/MoreProjectDiagram';

/** Per-diagram accent tint + label shown in each compact card's top-right corner. */
const DIAGRAM_META: Record<
  AdditionalProject['diagram'],
  { label: string; pillClass: string; borderClass: string }
> = {
  paxos2pc: {
    label: 'CONSENSUS + 2PC',
    pillClass: 'border-accent/40 text-accent bg-accent/[0.06]',
    borderClass: 'border-accent/40',
  },
  'pbft-ring': {
    label: 'BFT · VIEW CHANGE',
    pillClass: 'border-accent3/40 text-accent3 bg-accent3/[0.06]',
    borderClass: 'border-accent3/40',
  },
  'raft-kv': {
    label: 'RAFT · SHARDED KV',
    pillClass: 'border-accent2/40 text-accent2 bg-accent2/[0.06]',
    borderClass: 'border-accent2/40',
  },
};

/** Compact grid of the 3 secondary/consensus-systems projects, below the 5 featured cards. */
export default function MoreProjectsSection() {
  return (
    <section aria-label="More projects" className="bg-bg px-5 py-16 sm:px-10 sm:py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1400px]">
        <h2
          className="mb-8 font-black uppercase leading-[0.86] tracking-[-0.04em] text-[clamp(2.4rem,7vw,96px)] md:mb-12"
          style={{
            background: 'linear-gradient(180deg,#5c616a 0%,#a9bcc9 55%,#e4eef4 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
          }}
        >
          More Projects
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {additionalProjects.map((project) => {
            const meta = DIAGRAM_META[project.diagram];
            return (
              <article
                key={project.number}
                id={`project-${project.number}`}
                style={{ scrollMarginTop: '90px' }}
                className="flex flex-col gap-3.5 rounded-[30px] border border-borderDark bg-surface-alt p-5 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-[.2em] text-muted">{project.number}</span>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[.14em] ${meta.pillClass}`}
                  >
                    {meta.label}
                  </span>
                </div>

                <div className="overflow-hidden rounded-[18px] border border-borderDark bg-panel p-3.5">
                  <MoreProjectDiagram diagram={project.diagram} />
                </div>

                <h3 className="text-lg font-bold leading-tight text-text sm:text-xl">{project.title}</h3>

                <p className="text-sm font-light leading-relaxed text-text/70">{project.problem}</p>
                <p className="text-sm font-light leading-relaxed text-text/70">{project.implementation}</p>

                <div className={`border-l-2 pl-3 ${meta.borderClass}`}>
                  <p className="text-sm font-medium leading-relaxed text-text/90">{project.result}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <TechTag key={tag} label={tag} />
                  ))}
                </div>

                <GhostButton label="GitHub" href={project.githubUrl} external className="mt-auto" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
