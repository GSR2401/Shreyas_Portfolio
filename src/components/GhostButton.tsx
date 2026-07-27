import type { ReactNode } from 'react';

export interface GhostButtonProps {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
  className?: string;
}

/** Secondary transparent outlined pill button. */
export default function GhostButton({ label, href, external, icon, className }: GhostButtonProps) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center gap-2.5 rounded-full border-2 border-text/[0.26] px-7 py-3.5 font-medium text-text transition-colors hover:border-white/40 hover:text-white ${className ?? ''}`}
    >
      {label}
      {icon}
    </a>
  );
}
