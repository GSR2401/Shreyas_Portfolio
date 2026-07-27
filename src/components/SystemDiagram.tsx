import type { Project } from '../data/portfolio';

export interface SystemDiagramProps {
  visualType: Project['visualType'];
  className?: string;
}

interface DiagramProps {
  className?: string;
}

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const KANIT = 'Kanit, sans-serif';

const COLOR = {
  accent: '#8EA7FF',
  accent2: '#79E0C3',
  accent3: '#D997FF',
  text: '#D7E2EA',
};

const SVG_BASE = 'w-full h-auto';

/**
 * ShardVault (pbft) — PREPARE -> CONSENSUS -> COMMIT rail, three shard
 * clusters of four replicas, one blinking Byzantine node, footer strip.
 * Ported from the prototype's `#c1` diagram (viewBox 0 0 440 330).
 */
function PbftDiagram({ className }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Diagram: three shard clusters of four replicas running PBFT consensus, with a cross-shard transaction moving through prepare, consensus and commit."
      className={`${SVG_BASE} ${className ?? ''}`}
    >
      <g fontFamily={MONO} fill="rgba(215,226,234,.42)" fontSize={8.5} letterSpacing={1.6}>
        <text x={14} y={20}>
          CROSS-SHARD TRANSACTION
        </text>
        <text x={330} y={20} fill="rgba(121,224,195,.85)">
          2PC · PBFT
        </text>
      </g>

      <g>
        <rect x={14} y={34} width={126} height={24} rx={12} fill="rgba(142,167,255,.1)" stroke="rgba(142,167,255,.35)" />
        <text x={77} y={50} textAnchor="middle" fontFamily={MONO} fontSize={8.5} letterSpacing={1.6} fill={COLOR.accent}>
          PREPARE
        </text>
        <rect x={157} y={34} width={126} height={24} rx={12} fill="rgba(142,167,255,.1)" stroke="rgba(142,167,255,.35)" />
        <text x={220} y={50} textAnchor="middle" fontFamily={MONO} fontSize={8.5} letterSpacing={1.6} fill={COLOR.accent}>
          CONSENSUS
        </text>
        <rect x={300} y={34} width={126} height={24} rx={12} fill="rgba(121,224,195,.12)" stroke="rgba(121,224,195,.4)" />
        <text x={363} y={50} textAnchor="middle" fontFamily={MONO} fontSize={8.5} letterSpacing={1.6} fill={COLOR.accent2}>
          COMMIT
        </text>
        <path d="M140 46 L157 46" stroke="rgba(215,226,234,.3)" strokeWidth={1.2} />
        <path d="M283 46 L300 46" stroke="rgba(215,226,234,.3)" strokeWidth={1.2} />
        <circle r={3.2} fill={COLOR.accent2}>
          <animateMotion dur="3s" repeatCount="indefinite" path="M77 46 L363 46" />
        </circle>
      </g>

      <g>
        <rect x={14} y={86} width={126} height={150} rx={16} fill="rgba(18,20,22,.7)" stroke="rgba(215,226,234,.14)" />
        <rect x={157} y={86} width={126} height={150} rx={16} fill="rgba(18,20,22,.7)" stroke="rgba(142,167,255,.3)" />
        <rect x={300} y={86} width={126} height={150} rx={16} fill="rgba(18,20,22,.7)" stroke="rgba(215,226,234,.14)" />
        <g fontFamily={MONO} fontSize={8} letterSpacing={1.6} fill="rgba(215,226,234,.45)" textAnchor="middle">
          <text x={77} y={104}>SHARD 1</text>
          <text x={220} y={104}>SHARD 2</text>
          <text x={363} y={104}>SHARD 3</text>
        </g>
        <g stroke="rgba(142,167,255,.25)" strokeWidth={0.9} fill="none">
          <path d="M52 140 L102 140 L102 190 L52 190 Z" />
          <path d="M52 140 L102 190 M102 140 L52 190" />
          <path d="M195 140 L245 140 L245 190 L195 190 Z" />
          <path d="M195 140 L245 190 M245 140 L195 190" />
          <path d="M338 140 L388 140 L388 190 L338 190 Z" />
          <path d="M338 140 L388 190 M388 140 L338 190" />
        </g>
        <g fill="#0C0C0C" stroke="rgba(121,224,195,.6)" strokeWidth={1.2}>
          <circle cx={52} cy={140} r={8} />
          <circle cx={102} cy={140} r={8} />
          <circle cx={52} cy={190} r={8} />
          <circle cx={102} cy={190} r={8} />
          <circle cx={195} cy={140} r={8} />
          <circle cx={245} cy={140} r={8} />
          <circle cx={195} cy={190} r={8} />
          <circle cx={338} cy={140} r={8} />
          <circle cx={388} cy={140} r={8} />
          <circle cx={338} cy={190} r={8} />
          <circle cx={388} cy={190} r={8} />
        </g>
        <circle
          cx={245}
          cy={190}
          r={8}
          fill="#0C0C0C"
          stroke={COLOR.accent3}
          strokeWidth={1.4}
          style={{ animation: 'blink 2.4s ease-in-out infinite' }}
        />
        <g fontFamily={MONO} fontSize={7} letterSpacing={1.2} fill="rgba(215,226,234,.34)" textAnchor="middle">
          <text x={77} y={216}>4 REPLICAS</text>
          <text x={220} y={216}>PRIMARY</text>
          <text x={363} y={216}>4 REPLICAS</text>
        </g>
      </g>

      <g>
        <rect x={130} y={248} width={180} height={22} rx={11} fill="rgba(217,151,255,.1)" stroke="rgba(217,151,255,.4)" />
        <text x={220} y={263} textAnchor="middle" fontFamily={MONO} fontSize={7} letterSpacing={1} fill={COLOR.accent3}>
          BYZANTINE NODE ISOLATED
        </text>
        <rect x={14} y={284} width={412} height={30} rx={12} fill="rgba(121,224,195,.07)" stroke="rgba(121,224,195,.28)" />
        <text x={30} y={303} fontFamily={MONO} fontSize={8.5} letterSpacing={1.6} fill={COLOR.accent2}>
          ATOMIC COMMIT · WAL FLUSHED · f = 1 TOLERATED
        </text>
      </g>
    </svg>
  );
}

/**
 * TrafficLens (analytics) — filter chips, geographic point density with a
 * dashed selected region, radial summary rings, incidents/hour time series,
 * parallel coordinates. Ported from the prototype's `#c2` diagram.
 */
function AnalyticsDiagram({ className }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Coordinated analytics dashboard mockup: geographic point density, time series, radial summary, parallel coordinates and filter chips."
      className={`${SVG_BASE} ${className ?? ''}`}
    >
      <g>
        <rect x={10} y={10} width={76} height={20} rx={10} fill="rgba(142,167,255,.14)" stroke="rgba(142,167,255,.4)" />
        <text x={48} y={24} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.2} fill={COLOR.accent}>
          WEATHER
        </text>
        <rect x={92} y={10} width={76} height={20} rx={10} fill="rgba(215,226,234,.05)" stroke="rgba(215,226,234,.16)" />
        <text x={130} y={24} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.2} fill="rgba(215,226,234,.5)">
          SEVERITY
        </text>
        <rect x={174} y={10} width={88} height={20} rx={10} fill="rgba(215,226,234,.05)" stroke="rgba(215,226,234,.16)" />
        <text x={218} y={24} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.2} fill="rgba(215,226,234,.5)">
          VISIBILITY
        </text>
        <rect x={268} y={10} width={76} height={20} rx={10} fill="rgba(121,224,195,.12)" stroke="rgba(121,224,195,.38)" />
        <text x={306} y={24} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.2} fill={COLOR.accent2}>
          HOUR
        </text>
        <text x={430} y={24} textAnchor="end" fontFamily={MONO} fontSize={7.5} letterSpacing={1.2} fill="rgba(215,226,234,.34)">
          4 FILTERS
        </text>
      </g>

      <g>
        <rect x={10} y={42} width={252} height={152} rx={14} fill="rgba(18,20,22,.72)" stroke="rgba(215,226,234,.12)" />
        <text x={24} y={60} fontFamily={MONO} fontSize={7.5} letterSpacing={1.6} fill="rgba(215,226,234,.4)">
          GEOGRAPHIC DENSITY
        </text>
        <g fill={COLOR.accent}>
          <circle cx={46} cy={88} r={2.6} opacity={0.5} />
          <circle cx={70} cy={100} r={3.4} opacity={0.75} />
          <circle cx={92} cy={84} r={2.2} opacity={0.45} />
          <circle cx={112} cy={106} r={4} opacity={0.85} />
          <circle cx={60} cy={128} r={2.8} opacity={0.55} />
          <circle cx={86} cy={140} r={2.2} opacity={0.4} />
          <circle cx={132} cy={92} r={2.6} opacity={0.5} />
          <circle cx={150} cy={120} r={3.2} opacity={0.65} />
          <circle cx={120} cy={152} r={2.4} opacity={0.45} />
          <circle cx={176} cy={98} r={2.2} opacity={0.4} />
          <circle cx={196} cy={132} r={3} opacity={0.6} />
          <circle cx={222} cy={110} r={2.6} opacity={0.5} />
          <circle cx={238} cy={146} r={2.2} opacity={0.38} />
          <circle cx={166} cy={160} r={2.4} opacity={0.42} />
          <circle cx={206} cy={164} r={2} opacity={0.35} />
          <circle cx={44} cy={152} r={2} opacity={0.35} />
        </g>
        <rect
          x={96}
          y={76}
          width={72}
          height={60}
          rx={8}
          fill="rgba(121,224,195,.08)"
          stroke={COLOR.accent2}
          strokeWidth={1.2}
          strokeDasharray="5 4"
          style={{ animation: 'blink 4s ease-in-out infinite' }}
        />
        <text x={132} y={150} textAnchor="middle" fontFamily={MONO} fontSize={7} letterSpacing={1.2} fill={COLOR.accent2}>
          SELECTED REGION
        </text>
        <text x={24} y={184} fontFamily={MONO} fontSize={7} letterSpacing={1.2} fill="rgba(215,226,234,.3)">
          LINKED BRUSH → ALL VIEWS
        </text>
      </g>

      <g>
        <rect x={272} y={42} width={158} height={152} rx={14} fill="rgba(18,20,22,.72)" stroke="rgba(215,226,234,.12)" />
        <text x={286} y={60} fontFamily={MONO} fontSize={7.5} letterSpacing={1.6} fill="rgba(215,226,234,.4)">
          RADIAL SUMMARY
        </text>
        <circle cx={351} cy={126} r={46} fill="none" stroke="rgba(215,226,234,.1)" />
        <circle cx={351} cy={126} r={34} fill="none" stroke="rgba(215,226,234,.08)" />
        <circle
          cx={351}
          cy={126}
          r={46}
          fill="none"
          stroke={COLOR.accent}
          strokeWidth={7}
          strokeDasharray="120 289"
          transform="rotate(-90 351 126)"
          opacity={0.8}
        />
        <circle
          cx={351}
          cy={126}
          r={34}
          fill="none"
          stroke={COLOR.accent2}
          strokeWidth={7}
          strokeDasharray="74 214"
          transform="rotate(-90 351 126)"
          opacity={0.75}
        />
        <circle
          cx={351}
          cy={126}
          r={22}
          fill="none"
          stroke={COLOR.accent3}
          strokeWidth={7}
          strokeDasharray="42 138"
          transform="rotate(-90 351 126)"
          opacity={0.7}
        />
      </g>

      <g>
        <rect x={10} y={204} width={252} height={112} rx={14} fill="rgba(18,20,22,.72)" stroke="rgba(215,226,234,.12)" />
        <text x={24} y={222} fontFamily={MONO} fontSize={7.5} letterSpacing={1.6} fill="rgba(215,226,234,.4)">
          INCIDENTS / HOUR
        </text>
        <path
          d="M24 296 L52 282 L80 288 L108 258 L136 268 L164 240 L192 252 L220 232 L248 244"
          fill="none"
          stroke={COLOR.accent}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={600}
        />
        <path
          d="M24 300 L52 294 L80 298 L108 286 L136 292 L164 278 L192 286 L220 274 L248 282"
          fill="none"
          stroke="rgba(121,224,195,.55)"
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill={COLOR.accent}>
          <circle cx={164} cy={240} r={2.6} />
          <circle cx={220} cy={232} r={2.6} />
        </g>
        <g stroke="rgba(215,226,234,.08)">
          <path d="M24 306 L248 306" />
        </g>
      </g>

      <g>
        <rect x={272} y={204} width={158} height={112} rx={14} fill="rgba(18,20,22,.72)" stroke="rgba(215,226,234,.12)" />
        <text x={286} y={222} fontFamily={MONO} fontSize={7.5} letterSpacing={1.6} fill="rgba(215,226,234,.4)">
          PARALLEL COORDS
        </text>
        <g stroke="rgba(215,226,234,.14)">
          <path d="M292 234 L292 302" />
          <path d="M326 234 L326 302" />
          <path d="M360 234 L360 302" />
          <path d="M394 234 L394 302" />
          <path d="M420 234 L420 302" />
        </g>
        <g fill="none" strokeWidth={1.1} strokeLinecap="round">
          <path d="M292 250 L326 276 L360 244 L394 290 L420 262" stroke="rgba(142,167,255,.75)" />
          <path d="M292 272 L326 250 L360 288 L394 258 L420 284" stroke="rgba(121,224,195,.6)" />
          <path d="M292 292 L326 296 L360 266 L394 274 L420 246" stroke="rgba(217,151,255,.5)" />
          <path d="M292 258 L326 288 L360 274 L394 246 L420 296" stroke="rgba(215,226,234,.22)" />
        </g>
      </g>
    </svg>
  );
}

/**
 * PrivateRecall (multimodal) — dashed device boundary, three input sources
 * feeding BLIP + Whisper / SentenceTransformers / FAISS + SQLite, ending in
 * local recall with a lock glyph. Ported from the prototype's `#c3` diagram.
 */
function MultimodalDiagram({ className }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="On-device pipeline: screenshots, voice notes and text notes pass through BLIP and Whisper into embeddings stored in FAISS and SQLite for local recall."
      className={`${SVG_BASE} ${className ?? ''}`}
    >
      <rect x={6} y={6} width={428} height={318} rx={20} fill="none" stroke="rgba(121,224,195,.22)" strokeDasharray="8 6" />

      <g>
        <rect x={20} y={34} width={120} height={30} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.16)" />
        <text x={80} y={53} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(215,226,234,.62)">
          SCREENSHOTS
        </text>
        <rect x={160} y={34} width={120} height={30} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.16)" />
        <text x={220} y={53} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(215,226,234,.62)">
          VOICE NOTES
        </text>
        <rect x={300} y={34} width={120} height={30} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.16)" />
        <text x={360} y={53} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(215,226,234,.62)">
          TEXT NOTES
        </text>
      </g>

      <g
        stroke="rgba(142,167,255,.35)"
        strokeWidth={1.2}
        strokeDasharray="4 5"
        fill="none"
        style={{ animation: 'dashFlow 9s linear infinite' }}
      >
        <path d="M80 64 L80 96" />
        <path d="M220 64 L220 96" />
        <path d="M360 64 L360 96" />
      </g>

      <g>
        <rect x={20} y={96} width={260} height={30} rx={10} fill="rgba(142,167,255,.1)" stroke="rgba(142,167,255,.35)" />
        <text x={150} y={115} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent}>
          BLIP CAPTION + WHISPER TRANSCRIBE
        </text>
        <rect x={300} y={96} width={120} height={30} rx={10} fill="rgba(215,226,234,.05)" stroke="rgba(215,226,234,.16)" />
        <text x={360} y={115} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(215,226,234,.5)">
          DIRECT TEXT
        </text>
      </g>

      <path d="M150 126 L220 154 M360 126 L220 154" stroke="rgba(142,167,255,.3)" strokeWidth={1.2} fill="none" />

      <g>
        <rect x={120} y={154} width={200} height={30} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.18)" />
        <text x={220} y={173} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(215,226,234,.68)">
          SENTENCE TRANSFORMERS
        </text>
        <path
          d="M220 184 L220 210"
          stroke="rgba(121,224,195,.4)"
          strokeWidth={1.2}
          strokeDasharray="4 5"
          style={{ animation: 'dashFlow 8s linear infinite' }}
        />
      </g>

      <g>
        <rect x={52} y={210} width={150} height={52} rx={14} fill="rgba(18,20,22,.8)" stroke="rgba(121,224,195,.3)" />
        <text x={127} y={230} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent2}>
          FAISS INDEX
        </text>
        <g fill={COLOR.accent2} opacity={0.7}>
          <circle cx={88} cy={246} r={2.4} />
          <circle cx={104} cy={252} r={2} />
          <circle cx={120} cy={242} r={2.6} />
          <circle cx={136} cy={250} r={2.2} />
          <circle cx={152} cy={244} r={2} />
          <circle cx={166} cy={252} r={2.4} />
        </g>
        <rect x={238} y={210} width={150} height={52} rx={14} fill="rgba(18,20,22,.8)" stroke="rgba(142,167,255,.3)" />
        <text x={313} y={230} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent}>
          SQLITE METADATA
        </text>
        <g fill="rgba(142,167,255,.5)">
          <rect x={262} y={240} width={102} height={4} rx={2} />
          <rect x={262} y={248} width={72} height={4} rx={2} />
        </g>
      </g>

      <g>
        <rect x={120} y={278} width={200} height={30} rx={10} fill="rgba(121,224,195,.1)" stroke="rgba(121,224,195,.38)" />
        <text x={220} y={297} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent2}>
          LOCAL RECALL
        </text>
        <path d="M127 262 L180 278 M313 262 L260 278" stroke="rgba(121,224,195,.3)" strokeWidth={1.2} fill="none" />
      </g>

      <g transform="translate(346,270)">
        <path
          d="M14 2 L26 8 V17 C26 24 20 29 14 31 C8 29 2 24 2 17 V8 Z"
          fill="rgba(121,224,195,.1)"
          stroke={COLOR.accent2}
          strokeWidth={1.2}
        />
        <path d="M10 15 V12 a4 4 0 0 1 8 0 v3" fill="none" stroke={COLOR.accent2} strokeWidth={1.2} />
        <rect x={9} y={15} width={10} height={8} rx={2} fill={COLOR.accent2} opacity={0.75} />
      </g>
      <text x={330} y={322} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.6} fill="rgba(121,224,195,.8)">
        DATA NEVER LEAVES DEVICE
      </text>
    </svg>
  );
}

const GRID_ROWS: Array<{ y: number; opacity: number }> = [
  { y: 108, opacity: 1 },
  { y: 122, opacity: 0.8 },
  { y: 136, opacity: 0.6 },
  { y: 150, opacity: 0.45 },
  { y: 164, opacity: 0.3 },
];

/**
 * JobHunt AI (automation) — 5 x 17 = 85 config maths, a representative
 * 5-row/17-column cell grid (matching the prototype's real geometry),
 * PLAYWRIGHT -> DEDUPLICATION -> GOOGLE SHEETS flow, cadence/footer rows.
 * Ported from the prototype's `#c4` diagram.
 */
function AutomationDiagram({ className }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Workflow: five role categories times seventeen cities equals eighty-five search configurations, running through Playwright, deduplication and Google Sheets every four hours."
      className={`${SVG_BASE} ${className ?? ''}`}
    >
      <g>
        <rect x={14} y={18} width={118} height={72} rx={14} fill="rgba(18,20,22,.75)" stroke="rgba(215,226,234,.14)" />
        <text x={73} y={44} textAnchor="middle" fontSize={24} fontWeight={700} fontFamily={KANIT} fill={COLOR.text}>
          5
        </text>
        <text x={73} y={62} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(215,226,234,.45)">
          ROLE
        </text>
        <text x={73} y={74} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(215,226,234,.45)">
          CATEGORIES
        </text>
        <text x={152} y={60} textAnchor="middle" fontSize={18} fontFamily={KANIT} fill="rgba(215,226,234,.4)">
          ×
        </text>
        <rect x={172} y={18} width={118} height={72} rx={14} fill="rgba(18,20,22,.75)" stroke="rgba(215,226,234,.14)" />
        <text x={231} y={44} textAnchor="middle" fontSize={24} fontWeight={700} fontFamily={KANIT} fill={COLOR.text}>
          17
        </text>
        <text x={231} y={62} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(215,226,234,.45)">
          U.S. CITIES
        </text>
        <text x={310} y={60} textAnchor="middle" fontSize={18} fontFamily={KANIT} fill="rgba(215,226,234,.4)">
          =
        </text>
        <rect x={330} y={18} width={96} height={72} rx={14} fill="rgba(142,167,255,.12)" stroke="rgba(142,167,255,.4)" />
        <text x={378} y={46} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily={KANIT} fill={COLOR.accent}>
          85
        </text>
        <text x={378} y={64} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(142,167,255,.8)">
          SEARCH
        </text>
        <text x={378} y={76} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(142,167,255,.8)">
          CONFIGS
        </text>
      </g>

      <g fill="rgba(142,167,255,.3)">
        {GRID_ROWS.map((row) =>
          Array.from({ length: 17 }, (_, col) => (
            <rect
              key={`row-${row.y}-col-${col}`}
              x={14 + col * 20}
              y={row.y}
              width={16}
              height={10}
              rx={2}
              opacity={row.opacity}
            />
          ))
        )}
      </g>
      <text x={366} y={146} fontFamily={MONO} fontSize={7.5} letterSpacing={1.2} fill="rgba(215,226,234,.34)">
        5 × 17
      </text>

      <g>
        <rect x={14} y={200} width={122} height={34} rx={12} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.16)" />
        <text x={75} y={221} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(215,226,234,.62)">
          PLAYWRIGHT
        </text>
        <rect x={159} y={200} width={122} height={34} rx={12} fill="rgba(18,20,22,.8)" stroke="rgba(142,167,255,.32)" />
        <text x={220} y={221} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent}>
          DEDUPLICATION
        </text>
        <rect x={304} y={200} width={122} height={34} rx={12} fill="rgba(121,224,195,.1)" stroke="rgba(121,224,195,.36)" />
        <text x={365} y={221} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent2}>
          GOOGLE SHEETS
        </text>
        <path d="M136 217 L159 217 M281 217 L304 217" stroke="rgba(215,226,234,.28)" strokeWidth={1.2} />
        <circle r={3.2} fill={COLOR.accent}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M75 217 L365 217" />
        </circle>
      </g>

      <g>
        <rect x={14} y={256} width={412} height={30} rx={12} fill="rgba(215,226,234,.04)" stroke="rgba(215,226,234,.14)" />
        <circle cx={34} cy={271} r={4} fill={COLOR.accent2} style={{ animation: 'blink 3s ease-in-out infinite' }} />
        <text x={50} y={275} fontFamily={MONO} fontSize={8} letterSpacing={1.6} fill="rgba(215,226,234,.6)">
          GITHUB ACTIONS · RUNS EVERY 4 HOURS
        </text>
        <text x={412} y={275} textAnchor="end" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill="rgba(121,224,195,.75)">
          NO LOGIN
        </text>
      </g>
      <text x={14} y={312} fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(215,226,234,.32)">
        DOCUMENTED EXAMPLE RUN · 312 LISTINGS · ~342 S
      </text>
    </svg>
  );
}

/**
 * WebWeaveAI (rag) — vertical URL -> CRAWL -> MARKDOWN -> CHUNK + EMBED ->
 * CHROMADB -> RETRIEVE -> ANSWER pipeline with a routing branch to OpenAI
 * models or a local Ollama model, plus a persistent-index strip. Ported
 * from the prototype's `#c5` diagram.
 */
function RagDiagram({ className }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="URL to answer pipeline: crawl, markdown, chunk and embed, ChromaDB, retrieve, answer, with routing to OpenAI or a local Ollama model."
      className={`${SVG_BASE} ${className ?? ''}`}
    >
      <g fontFamily={MONO} fontSize={8} letterSpacing={1.4}>
        <rect x={20} y={16} width={150} height={28} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.18)" />
        <text x={95} y={34} textAnchor="middle" fill="rgba(215,226,234,.62)">URL</text>
        <rect x={20} y={58} width={150} height={28} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.18)" />
        <text x={95} y={76} textAnchor="middle" fill="rgba(215,226,234,.62)">CRAWL</text>
        <rect x={20} y={100} width={150} height={28} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.18)" />
        <text x={95} y={118} textAnchor="middle" fill="rgba(215,226,234,.62)">MARKDOWN</text>
        <rect x={20} y={142} width={150} height={28} rx={10} fill="rgba(142,167,255,.1)" stroke="rgba(142,167,255,.35)" />
        <text x={95} y={160} textAnchor="middle" fill={COLOR.accent}>CHUNK + EMBED</text>
        <rect x={20} y={184} width={150} height={28} rx={10} fill="rgba(142,167,255,.1)" stroke="rgba(142,167,255,.35)" />
        <text x={95} y={202} textAnchor="middle" fill={COLOR.accent}>CHROMADB</text>
        <rect x={20} y={226} width={150} height={28} rx={10} fill="rgba(18,20,22,.8)" stroke="rgba(215,226,234,.18)" />
        <text x={95} y={244} textAnchor="middle" fill="rgba(215,226,234,.62)">RETRIEVE</text>
        <rect x={20} y={272} width={150} height={32} rx={12} fill="rgba(121,224,195,.1)" stroke="rgba(121,224,195,.38)" />
        <text x={95} y={292} textAnchor="middle" fill={COLOR.accent2}>ANSWER</text>
      </g>

      <g stroke="rgba(215,226,234,.24)" strokeWidth={1.1}>
        <path d="M95 44 L95 58" />
        <path d="M95 86 L95 100" />
        <path d="M95 128 L95 142" />
        <path d="M95 170 L95 184" />
        <path d="M95 212 L95 226" />
        <path d="M95 254 L95 272" />
      </g>
      <circle r={3.2} fill={COLOR.accent2}>
        <animateMotion dur="6s" repeatCount="indefinite" path="M95 30 L95 288" />
      </circle>

      <g>
        <path
          d="M170 240 C 220 240, 220 116, 270 116"
          fill="none"
          stroke="rgba(217,151,255,.35)"
          strokeWidth={1.2}
          strokeDasharray="4 5"
          style={{ animation: 'dashFlow 8s linear infinite' }}
        />
        <path
          d="M170 240 C 220 240, 220 200, 270 200"
          fill="none"
          stroke="rgba(121,224,195,.35)"
          strokeWidth={1.2}
          strokeDasharray="4 5"
          style={{ animation: 'dashFlow 9s linear infinite' }}
        />
        <rect x={270} y={98} width={150} height={36} rx={12} fill="rgba(217,151,255,.08)" stroke="rgba(217,151,255,.35)" />
        <text x={345} y={121} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent3}>
          OPENAI MODELS
        </text>
        <text x={345} y={160} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={2} fill="rgba(215,226,234,.36)">
          OR
        </text>
        <rect x={270} y={182} width={150} height={36} rx={12} fill="rgba(121,224,195,.08)" stroke="rgba(121,224,195,.35)" />
        <text x={345} y={205} textAnchor="middle" fontFamily={MONO} fontSize={8} letterSpacing={1.4} fill={COLOR.accent2}>
          LOCAL OLLAMA
        </text>
        <path d="M270 116 C 240 116, 240 288, 178 288" fill="none" stroke="rgba(215,226,234,.16)" strokeWidth={1} />
        <path d="M270 200 C 250 200, 250 288, 178 288" fill="none" stroke="rgba(215,226,234,.16)" strokeWidth={1} />
        <text x={345} y={248} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(215,226,234,.34)">
          MODEL ROUTING
        </text>
        <rect x={270} y={266} width={150} height={38} rx={12} fill="rgba(18,20,22,.7)" stroke="rgba(215,226,234,.12)" />
        <text x={345} y={282} textAnchor="middle" fontFamily={MONO} fontSize={7.5} letterSpacing={1.4} fill="rgba(215,226,234,.5)">
          PERSISTENT INDEX
        </text>
        <g fill="rgba(142,167,255,.55)">
          <rect x={292} y={290} width={16} height={5} rx={2} />
          <rect x={312} y={290} width={16} height={5} rx={2} opacity={0.8} />
          <rect x={332} y={290} width={16} height={5} rx={2} opacity={0.6} />
          <rect x={352} y={290} width={16} height={5} rx={2} opacity={0.4} />
          <rect x={372} y={290} width={16} height={5} rx={2} opacity={0.25} />
        </g>
      </g>
    </svg>
  );
}

/** Dispatches to the right technical-visualization SVG for a project's `visualType`. */
export default function SystemDiagram({ visualType, className }: SystemDiagramProps) {
  switch (visualType) {
    case 'pbft':
      return <PbftDiagram className={className} />;
    case 'analytics':
      return <AnalyticsDiagram className={className} />;
    case 'multimodal':
      return <MultimodalDiagram className={className} />;
    case 'automation':
      return <AutomationDiagram className={className} />;
    case 'rag':
      return <RagDiagram className={className} />;
    default:
      return null;
  }
}
