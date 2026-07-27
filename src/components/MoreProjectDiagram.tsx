import type { AdditionalProject } from '../data/portfolio';

export interface MoreProjectDiagramProps {
  diagram: AdditionalProject['diagram'];
  className?: string;
}

/**
 * Dispatcher for the 3 "More Projects" diagram SVGs. Shared between
 * `MoreProjectsSection` (full-size card diagram) and the systems marquee
 * (shrunk down as a tile thumbnail) — kept separate from `SystemDiagram.tsx`,
 * which only covers the 5 featured-project `visualType`s.
 */
export default function MoreProjectDiagram({ diagram, className }: MoreProjectDiagramProps) {
  switch (diagram) {
    case 'paxos2pc':
      return (
        <svg
          viewBox="0 0 300 110"
          role="img"
          aria-label="Diagram: two Paxos replica clusters bridged by a two-phase commit coordinator."
          className={`h-auto w-full ${className ?? ''}`}
        >
          <g stroke="rgba(142,167,255,.28)" strokeWidth="1" fill="none">
            <path d="M40 34 L40 76 M40 34 L84 55 M40 76 L84 55" />
            <path d="M216 34 L216 76 M216 34 L260 55 M216 76 L260 55" />
            <path d="M84 55 L216 55" strokeDasharray="4 5" style={{ animation: 'dashFlow 7s linear infinite' }} />
          </g>
          <g fill="#0C0C0C" stroke="rgba(121,224,195,.55)" strokeWidth="1.1">
            <circle cx="40" cy="34" r="7" />
            <circle cx="40" cy="76" r="7" />
            <circle cx="84" cy="55" r="8" />
            <circle cx="216" cy="55" r="8" />
            <circle cx="260" cy="34" r="7" />
            <circle cx="260" cy="76" r="7" />
          </g>
          <circle r="3" fill="#8EA7FF">
            <animateMotion dur="4s" repeatCount="indefinite" path="M84 55 L216 55" />
          </circle>
          <g
            fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace"
            fontSize="7"
            letterSpacing="1.2"
            fill="rgba(215,226,234,.4)"
            textAnchor="middle"
          >
            <text x="62" y="102">CLUSTER A</text>
            <text x="150" y="42">2PC</text>
            <text x="238" y="102">CLUSTER B</text>
          </g>
        </svg>
      );
    case 'pbft-ring':
      return (
        <svg
          viewBox="0 0 300 110"
          role="img"
          aria-label="Diagram: seven-replica PBFT ring with a primary replica and a view-change ping."
          className={`h-auto w-full ${className ?? ''}`}
        >
          <circle cx="150" cy="55" r="40" fill="none" stroke="rgba(215,226,234,.1)" />
          <g stroke="rgba(217,151,255,.28)" strokeWidth=".9">
            <path d="M150 15 L188 40 M150 15 L184 84 M150 15 L116 84 M150 15 L112 40 M150 15 L150 95" />
          </g>
          <g fill="#0C0C0C" stroke="rgba(215,226,234,.35)" strokeWidth="1.1">
            <circle cx="188" cy="40" r="6" />
            <circle cx="184" cy="84" r="6" />
            <circle cx="150" cy="95" r="6" />
            <circle cx="116" cy="84" r="6" />
            <circle cx="112" cy="40" r="6" />
            <circle cx="196" cy="66" r="6" />
          </g>
          <circle cx="150" cy="15" r="8" fill="#0C0C0C" stroke="#D997FF" strokeWidth="1.4" />
          <circle
            cx="150"
            cy="15"
            r="12"
            fill="none"
            stroke="rgba(217,151,255,.4)"
            style={{ transformOrigin: '150px 15px', animation: 'ping 3.2s ease-out infinite' }}
          />
          <g
            fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace"
            fontSize="7"
            letterSpacing="1.2"
            fill="rgba(215,226,234,.4)"
            textAnchor="middle"
          >
            <text x="150" y="108">7 REPLICAS · f = 2</text>
          </g>
        </svg>
      );
    case 'raft-kv':
      return (
        <svg
          viewBox="0 0 300 110"
          role="img"
          aria-label="Diagram: Raft leader and follower replicated logs with shards rebalanced across replica groups."
          className={`h-auto w-full ${className ?? ''}`}
        >
          <g fill="#79E0C3">
            <rect x="20" y="20" width="34" height="10" rx="3" style={{ animation: 'blink 3.6s ease-in-out infinite' }} />
            <rect
              x="60"
              y="20"
              width="34"
              height="10"
              rx="3"
              style={{ animation: 'blink 3.6s ease-in-out .3s infinite' }}
            />
            <rect
              x="100"
              y="20"
              width="34"
              height="10"
              rx="3"
              style={{ animation: 'blink 3.6s ease-in-out .6s infinite' }}
            />
            <rect x="140" y="20" width="34" height="10" rx="3" opacity=".55" />
            <rect x="180" y="20" width="34" height="10" rx="3" opacity=".3" />
          </g>
          <g fill="rgba(142,167,255,.45)">
            <rect x="20" y="36" width="34" height="10" rx="3" />
            <rect x="60" y="36" width="34" height="10" rx="3" />
            <rect x="100" y="36" width="34" height="10" rx="3" opacity=".7" />
            <rect x="140" y="36" width="34" height="10" rx="3" opacity=".35" />
          </g>
          <g fill="rgba(215,226,234,.2)">
            <rect x="20" y="52" width="34" height="10" rx="3" />
            <rect x="60" y="52" width="34" height="10" rx="3" />
            <rect x="100" y="52" width="34" height="10" rx="3" opacity=".7" />
          </g>
          <g fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace" fontSize="7" letterSpacing="1.2" fill="rgba(215,226,234,.4)">
            <text x="228" y="28">LEADER</text>
            <text x="228" y="44">FOLLOWER</text>
            <text x="228" y="60">FOLLOWER</text>
            <text x="20" y="82">SNAPSHOT @ 1024</text>
            <text x="20" y="96" fill="rgba(121,224,195,.7)">LINEARIZABLE</text>
          </g>
          <rect x="150" y="74" width="130" height="24" rx="8" fill="rgba(121,224,195,.07)" stroke="rgba(121,224,195,.25)" />
          <text
            x="215"
            y="90"
            textAnchor="middle"
            fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace"
            fontSize="7"
            letterSpacing="1.2"
            fill="rgba(121,224,195,.75)"
          >
            SHARDS REBALANCED
          </text>
        </svg>
      );
    default:
      return null;
  }
}
