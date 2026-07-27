import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/portfolio';

export interface NavbarProps {
  className?: string;
}

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

/** Sticky, blurred site navigation with a one-time mount entrance animation. */
export default function Navbar({ className }: NavbarProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label="Primary"
      className={`sticky top-0 z-[60] flex items-center justify-between gap-4 border-b border-white/[.09] bg-bg/[.74] px-5 py-3.5 backdrop-blur-md sm:px-10 ${className ?? ''}`}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <a
        href="#top"
        aria-label="Shreyas Reddy Gaddampally, back to top"
        className="flex items-center gap-2.5 whitespace-nowrap text-[clamp(.6rem,1vw,.78rem)] font-bold uppercase tracking-[.16em] text-text"
      >
        <span className="grid h-7 w-7 place-items-center rounded-[9px] border border-borderDark bg-surface text-[.62rem] tracking-[.02em]">
          SR
        </span>
        <span>{profile.name.split(' ').slice(0, 2).join(' ')}</span>
      </a>
      <div className="flex items-center gap-[clamp(14px,2.4vw,32px)]">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[clamp(.62rem,.95vw,1.05rem)] font-medium uppercase tracking-[.14em] text-text transition-opacity duration-200 hover:opacity-70"
          >
            {link.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
