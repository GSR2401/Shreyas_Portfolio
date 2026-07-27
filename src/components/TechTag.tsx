export interface TechTagProps {
  label: string;
  variant?: 'accent';
  theme?: 'light' | 'dark';
  className?: string;
}

/** Small uppercase pill used for stack/tag labels throughout the site. */
export default function TechTag({ label, variant, theme = 'dark', className }: TechTagProps) {
  const base =
    'inline-flex items-center rounded-full border px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[.14em]';

  let colorClasses: string;
  if (variant === 'accent') {
    colorClasses = 'border-accent/40 text-accent bg-accent/[0.06]';
  } else if (theme === 'light') {
    colorClasses = 'border-borderLight text-ink bg-ink/[0.03]';
  } else {
    colorClasses = 'border-borderDark text-text bg-text/[0.03]';
  }

  return <span className={`${base} ${colorClasses} ${className ?? ''}`}>{label}</span>;
}
