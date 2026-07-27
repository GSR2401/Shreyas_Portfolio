import type { ReactNode } from 'react';

export interface GradientButtonProps {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
  className?: string;
}

/** Primary pill button with the site's signature gradient background. */
export default function GradientButton({ label, href, external, icon, className }: GradientButtonProps) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-semibold text-light transition-transform hover:-translate-y-0.5 hover:brightness-110 ${className ?? ''}`}
      style={{
        background: 'linear-gradient(123deg,#142541 7%,#485cc7 38%,#6557b8 70%,#157d72 100%)',
        boxShadow: '0 4px 18px rgba(72,92,199,.26), 4px 4px 14px rgba(121,224,195,.14) inset',
      }}
    >
      {label}
      {icon}
    </a>
  );
}
