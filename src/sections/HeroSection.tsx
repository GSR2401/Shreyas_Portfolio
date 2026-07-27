import { motion, useReducedMotion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Magnet from '../components/Magnet';
import GradientButton from '../components/GradientButton';
import GhostButton from '../components/GhostButton';
import Metric from '../components/Metric';
import { profile } from '../data/portfolio';

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';

interface NameLineConfig {
  text: string;
  fontSize: string;
  delay: number;
  marginBottom?: string;
}

const NAME_LINE_CONFIGS: NameLineConfig[] = [
  {
    text: profile.nameLines[0],
    fontSize: 'clamp(3.5rem,13.4vw,13.5rem)',
    delay: 0.1,
    marginBottom: '-0.25em',
  },
  {
    text: profile.nameLines[1],
    fontSize: 'clamp(3.5rem,13.4vw,13.5rem)',
    delay: 0.18,
    marginBottom: '-0.2em',
  },
  {
    text: profile.nameLines[2],
    fontSize: 'clamp(2rem,6.6vw,6.6rem)',
    delay: 0.26,
  },
];

/**
 * One independently animated line of the hero name. `y` is a percentage of
 * the line's own box (not a fixed pixel offset) so it starts fully hidden
 * below the overflow-hidden wrapper and rises into view like it's emerging
 * from the ground, at any font size. The negative bottom margin must be set
 * in the same em-context as `fontSize` (on this wrapper, not inherited from
 * a smaller ancestor) or it resolves against the wrong font size and barely
 * pulls the lines together at all.
 */
function NameLine({ text, fontSize, delay, marginBottom, reduce }: NameLineConfig & { reduce: boolean }) {
  return (
    <span className="block overflow-hidden leading-[1.05]" style={{ fontSize, marginBottom }}>
      <motion.span
        className="system-heading block font-black uppercase tracking-[-0.045em]"
        initial={reduce ? { y: '0%' } : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={reduce ? { duration: 0 } : { duration: 0.95, delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );
}

/**
 * Animated diagram of a distributed AI system: a primary/coordinator node
 * replicating to five replicas and a vector store, with requests in flight.
 * Ported coordinate-for-coordinate from the HTML prototype's hero visual
 * (viewBox 0 0 600 500). The three HUD chips (CONSENSUS HEALTHY, P95 750 MS,
 * REPLICAS 5/5) are kept as literal SVG children so they scale with the
 * SVG's own coordinate system at every viewport width.
 */
function HeroDiagram() {
  return (
    <svg
      viewBox="0 0 600 500"
      width="100%"
      role="img"
      aria-label="Animated diagram of a distributed AI system: a coordinator node replicating to five replicas and a vector store, with requests in flight."
    >
      <defs>
        <linearGradient id="hEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8EA7FF" stopOpacity=".65" />
          <stop offset="100%" stopColor="#79E0C3" stopOpacity=".3" />
        </linearGradient>
        <radialGradient id="hCore">
          <stop offset="0%" stopColor="#8EA7FF" stopOpacity=".55" />
          <stop offset="100%" stopColor="#8EA7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hHalo">
          <stop offset="0%" stopColor="#79E0C3" stopOpacity=".3" />
          <stop offset="100%" stopColor="#79E0C3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={300} cy={212} r={150} fill="url(#hCore)" />

      <g fill="none" stroke="url(#hEdge)" strokeWidth={1.4} strokeLinecap="round">
        <path
          d="M300 190 C 258 158, 200 140, 146 118"
          strokeDasharray="4 7"
          style={{ animation: 'dashFlow 9s linear infinite' }}
        />
        <path
          d="M300 190 C 342 158, 400 140, 454 118"
          strokeDasharray="4 7"
          style={{ animation: 'dashFlow 11s linear infinite' }}
        />
        <path
          d="M300 226 C 246 250, 168 258, 102 272"
          strokeDasharray="4 7"
          style={{ animation: 'dashFlow 10s linear infinite' }}
        />
        <path
          d="M300 226 C 354 250, 432 258, 498 272"
          strokeDasharray="4 7"
          style={{ animation: 'dashFlow 12s linear infinite' }}
        />
        <path
          d="M300 240 C 300 288, 300 306, 300 340"
          strokeDasharray="4 7"
          style={{ animation: 'dashFlow 8s linear infinite' }}
        />
        <path
          d="M300 168 C 300 130, 300 110, 300 76"
          strokeDasharray="4 7"
          style={{ animation: 'dashFlow 7s linear infinite' }}
        />
        <path d="M146 118 C 118 168, 100 214, 102 272" strokeOpacity={0.4} />
        <path d="M454 118 C 482 168, 500 214, 498 272" strokeOpacity={0.4} />
        <path d="M102 272 C 150 330, 220 348, 288 344" strokeOpacity={0.4} />
        <path d="M498 272 C 450 330, 380 348, 312 344" strokeOpacity={0.4} />
        <path
          d="M300 358 C 254 396, 190 404, 148 412"
          strokeOpacity={0.55}
          strokeDasharray="3 6"
          style={{ animation: 'dashFlow 9s linear infinite' }}
        />
        <path
          d="M300 358 C 346 396, 410 404, 452 412"
          strokeOpacity={0.55}
          strokeDasharray="3 6"
          style={{ animation: 'dashFlow 9.6s linear infinite' }}
        />
      </g>

      <circle r={4} fill="#79E0C3">
        <animateMotion dur="4.4s" repeatCount="indefinite" path="M300 190 C 258 158, 200 140, 146 118" />
      </circle>
      <circle r={4} fill="#8EA7FF">
        <animateMotion dur="5.2s" begin="0.6s" repeatCount="indefinite" path="M300 190 C 342 158, 400 140, 454 118" />
      </circle>
      <circle r={4} fill="#8EA7FF">
        <animateMotion dur="4.9s" begin="1.2s" repeatCount="indefinite" path="M300 226 C 246 250, 168 258, 102 272" />
      </circle>
      <circle r={4} fill="#79E0C3">
        <animateMotion dur="5.6s" begin="0.3s" repeatCount="indefinite" path="M300 226 C 354 250, 432 258, 498 272" />
      </circle>
      <circle r={4.4} fill="#D997FF">
        <animateMotion dur="3.6s" repeatCount="indefinite" path="M300 76 C 300 110, 300 130, 300 168" />
      </circle>
      <circle r={3.6} fill="#79E0C3">
        <animateMotion dur="4.2s" begin="0.9s" repeatCount="indefinite" path="M300 240 C 300 288, 300 306, 300 340" />
      </circle>

      <g>
        <circle cx={300} cy={204} r={60} fill="url(#hHalo)" />
        <circle cx={300} cy={204} r={40} fill="#0F1114" stroke="rgba(142,167,255,.55)" strokeWidth={1.2} />
        <circle
          cx={300}
          cy={204}
          r={40}
          fill="none"
          stroke="#8EA7FF"
          strokeWidth={1.6}
          strokeDasharray="40 210"
          strokeLinecap="round"
          style={{ transformOrigin: '300px 204px', animation: 'spinSlow 9s linear infinite' }}
        />
        <circle cx={300} cy={204} r={7} fill="#8EA7FF" />
        <text
          x={300}
          y={182}
          textAnchor="middle"
          fill="rgba(215,226,234,.72)"
          fontSize={9.5}
          letterSpacing={2.4}
          fontFamily={MONO}
        >
          PRIMARY
        </text>
        <text
          x={300}
          y={232}
          textAnchor="middle"
          fill="rgba(215,226,234,.5)"
          fontSize={8.5}
          letterSpacing={1.8}
          fontFamily={MONO}
        >
          TERM 42
        </text>
      </g>

      <g stroke="rgba(215,226,234,.3)" strokeWidth={1.1} fill="#121416">
        <circle cx={146} cy={118} r={19} />
        <circle cx={454} cy={118} r={19} />
        <circle cx={102} cy={272} r={19} />
        <circle cx={498} cy={272} r={19} />
        <circle cx={300} cy={76} r={15} stroke="rgba(217,151,255,.5)" />
      </g>

      <g fill="rgba(215,226,234,.62)" fontSize={8} letterSpacing={1.4} textAnchor="middle" fontFamily={MONO}>
        <text x={146} y={121}>R1</text>
        <text x={454} y={121}>R2</text>
        <text x={102} y={275}>R3</text>
        <text x={498} y={275}>R4</text>
        <text x={300} y={79}>API</text>
        <text x={146} y={150}>FOLLOWER</text>
        <text x={454} y={150}>FOLLOWER</text>
        <text x={102} y={304}>FOLLOWER</text>
        <text x={498} y={304}>FOLLOWER</text>
      </g>

      <circle
        cx={146}
        cy={118}
        r={19}
        fill="none"
        stroke="#79E0C3"
        strokeWidth={1}
        style={{ transformOrigin: '146px 118px', animation: 'ping 3.4s ease-out infinite' }}
      />
      <circle
        cx={498}
        cy={272}
        r={19}
        fill="none"
        stroke="#8EA7FF"
        strokeWidth={1}
        style={{ transformOrigin: '498px 272px', animation: 'ping 3.4s ease-out 1.7s infinite' }}
      />

      <g>
        <circle cx={300} cy={349} r={22} fill="#0F1114" stroke="rgba(121,224,195,.5)" strokeWidth={1.2} />
        <text
          x={300}
          y={352}
          textAnchor="middle"
          fill="rgba(121,224,195,.85)"
          fontSize={8}
          letterSpacing={1.2}
          fontFamily={MONO}
        >
          R5
        </text>
      </g>

      <g>
        <rect x={60} y={386} width={176} height={86} rx={14} fill="rgba(18,20,22,.72)" stroke="rgba(215,226,234,.16)" />
        <text x={74} y={406} fill="rgba(215,226,234,.5)" fontSize={8} letterSpacing={1.8} fontFamily={MONO}>
          VECTOR STORE
        </text>
        <g fill="#8EA7FF">
          <circle cx={92} cy={428} r={2.6} opacity={0.9} />
          <circle cx={106} cy={440} r={2.2} opacity={0.7} />
          <circle cx={118} cy={424} r={3} opacity={0.85} />
          <circle cx={130} cy={444} r={2.4} opacity={0.6} />
          <circle cx={99} cy={452} r={2} opacity={0.5} />
          <circle cx={124} cy={456} r={2.2} opacity={0.7} />
        </g>
        <g fill="#79E0C3">
          <circle cx={164} cy={432} r={2.6} opacity={0.85} />
          <circle cx={178} cy={446} r={2.2} opacity={0.65} />
          <circle cx={192} cy={426} r={3} opacity={0.8} />
          <circle cx={204} cy={444} r={2.4} opacity={0.6} />
          <circle cx={176} cy={458} r={2} opacity={0.5} />
          <circle cx={200} cy={458} r={2.2} opacity={0.7} />
        </g>
        <text x={74} y={466} fill="rgba(215,226,234,.34)" fontSize={7.5} letterSpacing={1.4} fontFamily={MONO}>
          512-D · COSINE
        </text>
      </g>

      <g>
        <rect x={364} y={386} width={176} height={86} rx={14} fill="rgba(18,20,22,.72)" stroke="rgba(215,226,234,.16)" />
        <text x={378} y={406} fill="rgba(215,226,234,.5)" fontSize={8} letterSpacing={1.8} fontFamily={MONO}>
          REPLICATED LOG
        </text>
        <g fill="#79E0C3">
          <rect
            x={378}
            y={418}
            width={26}
            height={9}
            rx={2}
            opacity={0.9}
            style={{ animation: 'blink 4s ease-in-out infinite' }}
          />
          <rect
            x={408}
            y={418}
            width={26}
            height={9}
            rx={2}
            opacity={0.8}
            style={{ animation: 'blink 4s ease-in-out .5s infinite' }}
          />
          <rect
            x={438}
            y={418}
            width={26}
            height={9}
            rx={2}
            opacity={0.65}
            style={{ animation: 'blink 4s ease-in-out 1s infinite' }}
          />
          <rect
            x={468}
            y={418}
            width={26}
            height={9}
            rx={2}
            opacity={0.45}
            style={{ animation: 'blink 4s ease-in-out 1.5s infinite' }}
          />
          <rect
            x={498}
            y={418}
            width={26}
            height={9}
            rx={2}
            opacity={0.28}
            style={{ animation: 'blink 4s ease-in-out 2s infinite' }}
          />
        </g>
        <g fill="rgba(142,167,255,.55)">
          <rect x={378} y={434} width={26} height={9} rx={2} />
          <rect x={408} y={434} width={26} height={9} rx={2} />
          <rect x={438} y={434} width={26} height={9} rx={2} opacity={0.6} />
          <rect x={468} y={434} width={26} height={9} rx={2} opacity={0.35} />
          <rect x={498} y={434} width={26} height={9} rx={2} opacity={0.2} />
        </g>
        <text x={378} y={466} fill="rgba(215,226,234,.34)" fontSize={7.5} letterSpacing={1.4} fontFamily={MONO}>
          COMMIT INDEX 1284
        </text>
      </g>

      {/*
        HUD chips — CONSENSUS HEALTHY / P95 750 MS / REPLICAS 5/5.
        Kept as literal SVG rect+text children at their exact prototype
        coordinates (do not extract to absolutely-positioned HTML overlays:
        those don't scale with this SVG's internal coordinate system and
        will collide with node/panel labels at other viewport widths).
      */}
      <g>
        <rect x={4} y={4} width={176} height={26} rx={13} fill="rgba(12,12,12,.82)" stroke="rgba(121,224,195,.32)" />
        <circle
          cx={22}
          cy={17}
          r={3.4}
          fill="#79E0C3"
          style={{ animation: 'blink 2.8s ease-in-out infinite' }}
        />
        <text x={34} y={21} fontFamily={MONO} fontSize={9} letterSpacing={1.8} fill="rgba(121,224,195,.9)">
          CONSENSUS HEALTHY
        </text>
        <rect x={466} y={4} width={130} height={26} rx={13} fill="rgba(12,12,12,.82)" stroke="rgba(215,226,234,.18)" />
        <text
          x={531}
          y={21}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={9}
          letterSpacing={1.8}
          fill="rgba(215,226,234,.68)"
        >
          P95 750 MS
        </text>
        <rect x={466} y={38} width={130} height={26} rx={13} fill="rgba(12,12,12,.82)" stroke="rgba(142,167,255,.3)" />
        <text
          x={531}
          y={55}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={9}
          letterSpacing={1.8}
          fill="rgba(142,167,255,.85)"
        >
          REPLICAS 5/5
        </text>
      </g>
    </svg>
  );
}

/** Hero section: sticky nav, three-line animated name, intro copy, hero diagram, location/metrics bar. */
export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const reduce = shouldReduceMotion === true;
  const [locationLine1, locationLine2] = profile.location.split('/').map((part) => part.trim());

  return (
    <>
      <Navbar />
      <header className="relative overflow-hidden bg-bg px-5 pb-20 pt-14 sm:px-10 sm:pt-20">
        <h1 className="m-0">
          {NAME_LINE_CONFIGS.map((config) => (
            <NameLine key={config.text} {...config} reduce={reduce} />
          ))}
        </h1>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            <p className="text-xs uppercase tracking-[.24em] text-accent2">{profile.eyebrow}</p>
            <p className="max-w-xl text-xl font-semibold text-text sm:text-2xl">{profile.tagline}</p>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">{profile.description}</p>

            <div className="flex items-start gap-3 rounded-2xl border border-borderDark bg-surface/60 px-4 py-3">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 flex-none rounded-full bg-accent2"
                style={{ animation: 'pulseDot 2.6s ease-in-out infinite' }}
              />
              <div>
                <p className="text-[0.6rem] uppercase tracking-[.18em] text-muted">Currently exploring</p>
                <p className="text-sm text-text">{profile.statusBadge}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <GradientButton label="Explore Projects" href="#projects" />
              <GhostButton label="Contact Me" href="#contact" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]">
            <div
              aria-hidden="true"
              className="absolute"
              style={{
                left: '-6%',
                right: '-6%',
                bottom: '2%',
                height: '46%',
                transform: 'perspective(620px) rotateX(66deg)',
                transformOrigin: 'bottom center',
                backgroundImage:
                  'linear-gradient(rgba(142,167,255,.16) 1px,transparent 1px), linear-gradient(90deg,rgba(142,167,255,.16) 1px,transparent 1px)',
                backgroundSize: '44px 44px',
                WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 50% 100%, #000, transparent 72%)',
                maskImage: 'radial-gradient(ellipse 60% 70% at 50% 100%, #000, transparent 72%)',
              }}
            />
            <div
              style={{
                position: 'relative',
                transform: 'perspective(1100px) rotateX(6deg) rotateY(-4.5deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              <Magnet padding={150} strength={4}>
                <HeroDiagram />
              </Magnet>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-borderDark pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="font-mono text-[0.65rem] uppercase leading-relaxed tracking-[.18em] text-muted">
            <p>{locationLine1}</p>
            <p>{locationLine2}</p>
          </div>
          <div className="flex flex-wrap gap-8">
            {profile.heroMetrics.map((metric) => (
              <Metric key={metric.label} value={metric.value} label={metric.label} context={metric.context} />
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
