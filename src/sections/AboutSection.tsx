import AnimatedText from '../components/AnimatedText';
import { profile } from '../data/portfolio';

const CARD_CLASSNAME = 'border border-borderDark rounded-[20px] bg-[rgba(18,20,22,.55)] p-3.5';

/** Shared caption paragraph under each corner decoration. */
function DecorationCaption({
  lineOne,
  lineTwoPrefix,
  lineTwoHighlight,
  color,
}: {
  lineOne: string;
  lineTwoPrefix?: string;
  lineTwoHighlight: string;
  color: string;
}) {
  return (
    <p className="mt-2 font-mono text-[0.55rem] leading-[1.7] tracking-[.16em] text-[rgba(215,226,234,.42)]">
      {lineOne}
      <br />
      {lineTwoPrefix}
      <span style={{ color }}>{lineTwoHighlight}</span>
    </p>
  );
}

/** Top-left corner decoration: embeddings scatter plot. */
function EmbeddingsDecoration() {
  return (
    <div
      aria-hidden="true"
      className="hidden min-[1400px]:block absolute top-[9%] left-4"
      style={{ animation: 'floaty 11s ease-in-out infinite', perspective: '800px' }}
    >
      <div
        className={CARD_CLASSNAME}
        style={{ transform: 'rotateY(14deg) rotateX(-6deg)' }}
      >
        <svg viewBox="0 0 200 120" width="100%" fill="none" style={{ display: 'block' }}>
          <g fill="#8EA7FF">
            <circle cx={34} cy={40} r={3} opacity={0.9} />
            <circle cx={52} cy={28} r={2.4} opacity={0.7} />
            <circle cx={46} cy={56} r={2.8} opacity={0.8} />
            <circle cx={68} cy={46} r={2.2} opacity={0.55} />
            <circle cx={30} cy={64} r={2} opacity={0.5} />
          </g>
          <g fill="#79E0C3">
            <circle cx={120} cy={36} r={3} opacity={0.85} />
            <circle cx={140} cy={52} r={2.6} opacity={0.65} />
            <circle cx={128} cy={66} r={2.2} opacity={0.55} />
            <circle cx={152} cy={34} r={2.4} opacity={0.7} />
            <circle cx={164} cy={58} r={2} opacity={0.45} />
          </g>
          <g fill="#D997FF">
            <circle cx={92} cy={86} r={2.6} opacity={0.7} />
            <circle cx={110} cy={96} r={2.2} opacity={0.5} />
            <circle cx={76} cy={98} r={2} opacity={0.4} />
          </g>
          <ellipse
            cx={46}
            cy={48}
            rx={34}
            ry={28}
            stroke="rgba(142,167,255,.25)"
            strokeWidth={1}
            strokeDasharray="3 5"
          />
          <ellipse
            cx={138}
            cy={48}
            rx={36}
            ry={26}
            stroke="rgba(121,224,195,.25)"
            strokeWidth={1}
            strokeDasharray="3 5"
          />
        </svg>
        <DecorationCaption lineOne="EMBEDDINGS" lineTwoHighlight="500K+" color="rgba(142,167,255,.85)" />
      </div>
    </div>
  );
}

/** Bottom-left corner decoration: replicated log rows. */
function RaftLogDecoration() {
  return (
    <div
      aria-hidden="true"
      className="hidden min-[1400px]:block absolute bottom-[10%] left-4"
      style={{ animation: 'floaty 13s ease-in-out 1.4s infinite', perspective: '800px' }}
    >
      <div
        className={CARD_CLASSNAME}
        style={{ transform: 'rotateY(12deg) rotateX(5deg)' }}
      >
        <svg viewBox="0 0 200 90" width="100%" fill="none" style={{ display: 'block' }}>
          <g fill="#79E0C3">
            <rect x={8} y={14} width={30} height={12} rx={3} style={{ animation: 'blink 4s ease-in-out infinite' }} />
            <rect
              x={44}
              y={14}
              width={30}
              height={12}
              rx={3}
              style={{ animation: 'blink 4s ease-in-out .4s infinite' }}
            />
            <rect
              x={80}
              y={14}
              width={30}
              height={12}
              rx={3}
              style={{ animation: 'blink 4s ease-in-out .8s infinite' }}
            />
            <rect
              x={116}
              y={14}
              width={30}
              height={12}
              rx={3}
              opacity={0.55}
              style={{ animation: 'blink 4s ease-in-out 1.2s infinite' }}
            />
            <rect x={152} y={14} width={30} height={12} rx={3} opacity={0.3} />
          </g>
          <g fill="rgba(142,167,255,.45)">
            <rect x={8} y={34} width={30} height={12} rx={3} />
            <rect x={44} y={34} width={30} height={12} rx={3} />
            <rect x={80} y={34} width={30} height={12} rx={3} opacity={0.6} />
            <rect x={116} y={34} width={30} height={12} rx={3} opacity={0.3} />
            <rect x={152} y={34} width={30} height={12} rx={3} opacity={0.18} />
          </g>
          <g fill="rgba(215,226,234,.2)">
            <rect x={8} y={54} width={30} height={12} rx={3} />
            <rect x={44} y={54} width={30} height={12} rx={3} />
            <rect x={80} y={54} width={30} height={12} rx={3} opacity={0.6} />
            <rect x={116} y={54} width={30} height={12} rx={3} opacity={0.3} />
            <rect x={152} y={54} width={30} height={12} rx={3} opacity={0.18} />
          </g>
        </svg>
        <DecorationCaption lineOne="RAFT LOG" lineTwoHighlight="COMMITTED" color="rgba(121,224,195,.85)" />
      </div>
    </div>
  );
}

/** Top-right corner decoration: query -> retrieve -> rerank pipeline. */
function QueryRetrieveDecoration() {
  return (
    <div
      aria-hidden="true"
      className="hidden min-[1400px]:block absolute top-[11%] right-4"
      style={{ animation: 'floaty 12s ease-in-out .7s infinite', perspective: '800px' }}
    >
      <div
        className={CARD_CLASSNAME}
        style={{ transform: 'rotateY(-14deg) rotateX(-5deg)' }}
      >
        <svg viewBox="0 0 200 80" width="100%" fill="none" style={{ display: 'block' }}>
          <path
            d="M22 40 L84 40"
            stroke="rgba(142,167,255,.4)"
            strokeWidth={1.2}
            strokeDasharray="4 5"
            style={{ animation: 'dashFlow 7s linear infinite' }}
          />
          <path
            d="M116 40 L178 40"
            stroke="rgba(121,224,195,.4)"
            strokeWidth={1.2}
            strokeDasharray="4 5"
            style={{ animation: 'dashFlow 7s linear .6s infinite' }}
          />
          <circle cx={22} cy={40} r={12} stroke="rgba(215,226,234,.28)" strokeWidth={1} fill="#121416" />
          <circle cx={100} cy={40} r={14} stroke="rgba(142,167,255,.45)" strokeWidth={1} fill="#121416" />
          <circle cx={178} cy={40} r={12} stroke="rgba(121,224,195,.45)" strokeWidth={1} fill="#121416" />
          <circle
            cx={100}
            cy={40}
            r={20}
            stroke="rgba(142,167,255,.2)"
            strokeWidth={1}
            strokeDasharray="16 90"
            style={{ transformOrigin: '100px 40px', animation: 'spinSlow 8s linear infinite' }}
          />
          <circle r={2.6} fill="#8EA7FF">
            <animateMotion dur="4s" repeatCount="indefinite" path="M22 40 L178 40" />
          </circle>
        </svg>
        <DecorationCaption
          lineOne="QUERY → RETRIEVE"
          lineTwoPrefix="→ "
          lineTwoHighlight="RERANK"
          color="rgba(142,167,255,.85)"
        />
      </div>
    </div>
  );
}

/** Bottom-right corner decoration: quorum ring. */
function QuorumDecoration() {
  return (
    <div
      aria-hidden="true"
      className="hidden min-[1400px]:block absolute bottom-[11%] right-4"
      style={{ animation: 'floaty 14s ease-in-out 2s infinite', perspective: '800px' }}
    >
      <div
        className={CARD_CLASSNAME}
        style={{ transform: 'rotateY(-12deg) rotateX(6deg)' }}
      >
        <svg viewBox="0 0 160 110" width="100%" fill="none" style={{ display: 'block' }}>
          <circle cx={80} cy={55} r={42} stroke="rgba(215,226,234,.14)" strokeWidth={1} />
          <circle
            cx={80}
            cy={55}
            r={42}
            stroke="#79E0C3"
            strokeWidth={2}
            strokeDasharray="211 264"
            strokeLinecap="round"
            transform="rotate(-90 80 55)"
            opacity={0.8}
          />
          <g>
            <circle cx={80} cy={13} r={5} fill="#79E0C3" />
            <circle cx={120} cy={42} r={5} fill="#79E0C3" opacity={0.85} />
            <circle cx={105} cy={90} r={5} fill="#79E0C3" opacity={0.7} />
            <circle cx={55} cy={90} r={5} fill="#79E0C3" opacity={0.6} />
            <circle cx={40} cy={42} r={5} fill="rgba(215,226,234,.22)" />
          </g>
        </svg>
        <DecorationCaption lineOne="QUORUM" lineTwoHighlight="4 / 5" color="rgba(121,224,195,.85)" />
      </div>
    </div>
  );
}

/**
 * About section: heading, three bio paragraphs, and four corner decorations
 * that are fully hidden below ~1400px viewport width (never shrunk into the
 * text column).
 */
export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-5 py-24 sm:px-10 md:py-36"
      style={{ scrollMarginTop: '80px' }}
    >
      <EmbeddingsDecoration />
      <RaftLogDecoration />
      <QueryRetrieveDecoration />
      <QuorumDecoration />

      <div className="relative z-[2] mx-auto flex max-w-[880px] flex-col items-center gap-8 md:gap-12">
        <h2 className="system-heading text-center font-black uppercase leading-[0.86] tracking-[-0.04em] text-[clamp(3rem,12vw,160px)]">
          About
        </h2>

        <div className="flex max-w-[820px] flex-col gap-6">
          {profile.aboutParagraphs.map((paragraph) => (
            <AnimatedText
              key={paragraph}
              as="p"
              text={paragraph}
              className="text-center text-[clamp(1rem,1.75vw,1.35rem)] font-medium leading-[1.62] text-text"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
