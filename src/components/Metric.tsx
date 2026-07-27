export interface MetricProps {
  value: string;
  label: string;
  context: string;
  className?: string;
}

/**
 * Attributed number readout. `context` always renders — every metric on
 * the site must name the work it came from, so this is never optional.
 */
export default function Metric({ value, label, context, className }: MetricProps) {
  return (
    <div className={className}>
      <div className="font-sans text-2xl font-[800] text-text md:text-3xl">{value}</div>
      <div className="text-sm text-muted">{label}</div>
      <div className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[.14em] text-accent2">
        — {context}
      </div>
    </div>
  );
}
