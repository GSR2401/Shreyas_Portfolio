import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

/** Site footer: name/tagline, build credit and copyright, back-to-top link. No resume link. */
export default function Footer() {
  return (
    <footer className="border-t border-borderDark bg-bg px-5 py-12 sm:px-10 sm:py-16">
      <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-end justify-between gap-7">
        <div className="flex flex-col gap-2">
          <p className="text-[clamp(1.2rem,3.4vw,2.4rem)] font-extrabold uppercase leading-none tracking-[-0.02em] text-text">
            {profile.name}
          </p>
          <p className="text-accent text-[clamp(.56rem,.85vw,.74rem)] font-medium uppercase tracking-[.22em]">
            AI · Backend · Distributed Systems
          </p>
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <p className="max-w-[420px] text-[.78rem] font-light text-text/40">
            Designed and built with React, TypeScript, Tailwind CSS, and Framer Motion.
          </p>
          <p className="text-[.78rem] font-light text-text/30">© 2026 {profile.name}</p>
        </div>

        <a
          href="#top"
          aria-label="Back to top"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-borderDark px-5 py-3 text-[.75rem] font-medium uppercase tracking-[.16em] text-text transition-colors hover:border-accent2/60"
        >
          <span>Back to top</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
