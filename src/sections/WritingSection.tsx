import { ArrowUpRight } from 'lucide-react';
import { writing } from '../data/portfolio';
import TechTag from '../components/TechTag';

/**
 * Abstract hierarchical memory tree: raw turns compact upward into summaries,
 * which compact further into a root context node, alongside a small
 * retrieval graph. Ported coordinate-for-coordinate from the HTML prototype
 * (viewBox "-82 0 482 220"). The `ping` keyframe is defined globally in
 * `index.css` and shared with the hero/more-projects diagrams.
 */
function MemoryTreeDiagram() {
  return (
    <svg
      viewBox="-82 0 482 220"
      width="100%"
      role="img"
      aria-label="Abstract hierarchical memory tree compacting into summary nodes and a retrieval graph."
    >
      <g stroke="rgba(142,167,255,.28)" strokeWidth="1" fill="none">
        <path d="M200 28 L108 76 M200 28 L292 76" />
        <path d="M108 76 L60 128 M108 76 L156 128 M292 76 L244 128 M292 76 L340 128" />
        <path d="M60 128 L40 180 M60 128 L84 180 M156 128 L136 180 M156 128 L180 180 M244 128 L224 180 M340 128 L316 180 M340 128 L364 180" />
      </g>
      <g fill="#0C0C0C" stroke="rgba(215,226,234,.3)" strokeWidth="1">
        <circle cx="40" cy="180" r="5" />
        <circle cx="84" cy="180" r="5" />
        <circle cx="136" cy="180" r="5" />
        <circle cx="180" cy="180" r="5" />
        <circle cx="224" cy="180" r="5" />
        <circle cx="316" cy="180" r="5" />
        <circle cx="364" cy="180" r="5" />
      </g>
      <g fill="#0C0C0C" stroke="rgba(121,224,195,.5)" strokeWidth="1.2">
        <circle cx="60" cy="128" r="7" />
        <circle cx="156" cy="128" r="7" />
        <circle cx="244" cy="128" r="7" />
        <circle cx="340" cy="128" r="7" />
      </g>
      <g fill="#0C0C0C" stroke="rgba(142,167,255,.6)" strokeWidth="1.3">
        <circle cx="108" cy="76" r="9" />
        <circle cx="292" cy="76" r="9" />
      </g>
      <circle cx="200" cy="28" r="12" fill="#0C0C0C" stroke="#8EA7FF" strokeWidth="1.6" />
      <circle
        cx="200"
        cy="28"
        r="16"
        fill="none"
        stroke="rgba(142,167,255,.35)"
        style={{ transformOrigin: '200px 28px', animation: 'ping 3.6s ease-out infinite' }}
      />
      <circle r="3.2" fill="#79E0C3">
        <animateMotion dur="5s" repeatCount="indefinite" path="M40 180 L60 128 L108 76 L200 28" />
      </circle>
      <circle r="3.2" fill="#D997FF">
        <animateMotion dur="5s" begin="1.6s" repeatCount="indefinite" path="M364 180 L340 128 L292 76 L200 28" />
      </circle>
      <g fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace" fontSize="7.5" letterSpacing="1.4" fill="rgba(215,226,234,.36)">
        <text x="-78" y="184">RAW TURNS</text>
        <text x="-78" y="132">SUMMARIES</text>
        <text x="-78" y="32">ROOT CONTEXT</text>
      </g>
    </svg>
  );
}

/** Featured-article card: a single technical-writing piece with an abstract memory-tree diagram. */
export default function WritingSection() {
  return (
    <section
      id="writing"
      aria-label="Technical writing"
      style={{ scrollMarginTop: '70px' }}
      className="bg-bg px-5 py-16 sm:px-10 sm:py-20 md:py-28"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 md:gap-8">
        <h2
          style={{
            background: 'linear-gradient(180deg,#5c616a 0%,#a9bcc9 55%,#e4eef4 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
          }}
          className="font-black uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(2.2rem,7vw,96px)]"
        >
          Technical Writing
        </h2>

        <a
          href={writing.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read: ${writing.title}`}
          className="grid grid-cols-1 items-center gap-6 rounded-[34px] border border-borderDark bg-surface-alt p-6 text-text transition-colors hover:border-accent/45 sm:p-9 md:grid-cols-2 md:gap-10"
        >
          <div className="flex flex-col gap-3.5">
            <span className="font-mono text-xs uppercase tracking-[.2em] text-muted">Featured article</span>
            <h3 className="text-[clamp(1.4rem,3vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#EEF6FA]">
              {writing.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {writing.topics.map((topic) => (
                <TechTag key={topic} label={topic} />
              ))}
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
              Read the article <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </div>

          <div className="overflow-hidden rounded-3xl border border-borderDark bg-panel p-4">
            <MemoryTreeDiagram />
          </div>
        </a>
      </div>
    </section>
  );
}
