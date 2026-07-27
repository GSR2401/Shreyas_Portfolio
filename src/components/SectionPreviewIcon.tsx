export type SectionPreviewKey = 'about' | 'experience' | 'skills' | 'contact';

export interface SectionPreviewIconProps {
  section: SectionPreviewKey;
  color: string;
  className?: string;
}

const VIEWBOX = '0 0 160 100';

interface IconProps {
  color: string;
  className?: string;
}

/** About: a central node in a small radiating network, echoing the hero's coordinator/replica motif. */
function AboutIcon({ color, className }: IconProps) {
  return (
    <svg viewBox={VIEWBOX} aria-hidden="true" className={`w-full h-auto ${className ?? ''}`}>
      <g stroke={color} strokeOpacity={0.35} strokeWidth={1}>
        <path d="M80 50 L30 25 M80 50 L130 25 M80 50 L30 75 M80 50 L130 75" />
      </g>
      <g fill={color}>
        <circle cx={30} cy={25} r={4} opacity={0.7} />
        <circle cx={130} cy={25} r={4} opacity={0.55} />
        <circle cx={30} cy={75} r={4} opacity={0.55} />
        <circle cx={130} cy={75} r={4} opacity={0.7} />
      </g>
      <circle
        cx={130}
        cy={25}
        r={4}
        fill="none"
        stroke={color}
        strokeWidth={1}
        style={{ transformOrigin: '130px 25px', animation: 'ping 3.4s ease-out infinite' }}
      />
      <circle cx={80} cy={50} r={12} fill="#0C0C0C" stroke={color} strokeWidth={1.4} />
      <circle cx={80} cy={50} r={4} fill={color} />
    </svg>
  );
}

/** Experience: stacked accordion rows, the top one open — like the Experience section's own rows. */
function ExperienceIcon({ color, className }: IconProps) {
  return (
    <svg viewBox={VIEWBOX} aria-hidden="true" className={`w-full h-auto ${className ?? ''}`}>
      <rect x={20} y={16} width={120} height={20} rx={10} fill={color} fillOpacity={0.1} stroke={color} strokeOpacity={0.5} />
      <path d="M126 26 L130 30 L134 26" fill="none" stroke={color} strokeOpacity={0.7} strokeWidth={1.4} />
      <rect x={20} y={44} width={120} height={16} rx={8} fill="none" stroke={color} strokeOpacity={0.28} />
      <path d="M127 50 L131 54 L135 50" fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={1.2} />
      <rect x={20} y={68} width={120} height={16} rx={8} fill="none" stroke={color} strokeOpacity={0.28} />
      <path d="M127 74 L131 78 L135 74" fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={1.2} />
    </svg>
  );
}

/** Skills: a small cluster of tag pills, like the Systems Toolkit rows. */
function SkillsIcon({ color, className }: IconProps) {
  return (
    <svg viewBox={VIEWBOX} aria-hidden="true" className={`w-full h-auto ${className ?? ''}`}>
      <g fill={color} fillOpacity={0.08} stroke={color} strokeOpacity={0.45}>
        <rect x={20} y={26} width={34} height={16} rx={8} />
        <rect x={60} y={26} width={26} height={16} rx={8} />
        <rect x={92} y={26} width={40} height={16} rx={8} />
        <rect x={20} y={54} width={28} height={16} rx={8} />
        <rect x={54} y={54} width={38} height={16} rx={8} />
        <rect x={98} y={54} width={24} height={16} rx={8} />
      </g>
    </svg>
  );
}

/** Contact: an envelope with an outgoing arrow, echoing the Mail / ArrowUpRight glyphs used in Contact. */
function ContactIcon({ color, className }: IconProps) {
  return (
    <svg viewBox={VIEWBOX} aria-hidden="true" className={`w-full h-auto ${className ?? ''}`}>
      <rect x={22} y={26} width={100} height={64} rx={10} fill="#0C0C0C" stroke={color} strokeOpacity={0.5} strokeWidth={1.3} />
      <path d="M26 32 L72 64 L118 32" fill="none" stroke={color} strokeOpacity={0.55} strokeWidth={1.3} />
      <circle cx={132} cy={78} r={14} fill="#0C0C0C" stroke={color} strokeOpacity={0.8} strokeWidth={1.4} />
      <path d="M127 83 L137 73 M129 73 L137 73 L137 81" fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Dispatches to a small bespoke line-art icon representing a page section — used by the systems marquee. */
export default function SectionPreviewIcon({ section, color, className }: SectionPreviewIconProps) {
  switch (section) {
    case 'about':
      return <AboutIcon color={color} className={className} />;
    case 'experience':
      return <ExperienceIcon color={color} className={className} />;
    case 'skills':
      return <SkillsIcon color={color} className={className} />;
    case 'contact':
      return <ContactIcon color={color} className={className} />;
    default:
      return null;
  }
}
