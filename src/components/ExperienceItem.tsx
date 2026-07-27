import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { ExperienceEntry } from '../data/portfolio';
import TechTag from './TechTag';

export interface ExperienceItemProps {
  entry: ExperienceEntry;
  open: boolean;
  onToggle: () => void;
}

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/**
 * Single collapsible row in the Experience accordion. The header is a real
 * button carrying only index/role/org/dates/location plus the rotating
 * chevron; bullets and stack tags live in the animated panel below.
 */
export default function ExperienceItem({ entry, open, onToggle }: ExperienceItemProps) {
  const headerId = `experience-header-${entry.id}`;
  const panelId = `experience-panel-${entry.id}`;

  return (
    <div className="border-t border-black/15">
      <button
        type="button"
        id={headerId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 py-6 text-left md:flex-nowrap"
      >
        <span className="font-mono text-xs tracking-[.2em] text-ink/40">{entry.id}</span>
        <span className="min-w-[200px] flex-1">
          <span className="block text-base font-semibold text-ink md:text-lg">{entry.role}</span>
          <span className="block text-sm text-ink/60">{entry.org}</span>
        </span>
        <span className="whitespace-nowrap text-sm text-ink/60">{entry.dates}</span>
        {entry.location !== '' && (
          <span className="whitespace-nowrap text-sm text-ink/60">{entry.location}</span>
        )}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-borderLight"
          aria-hidden="true"
        >
          <ChevronDown size={18} className="text-ink" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-6 pb-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <TechTag key={tag} label={tag} theme="light" />
                  ))}
                </div>
                {entry.meta && entry.meta.length > 0 && (
                  <div className="flex flex-col gap-1">
                    {entry.meta.map((line) => (
                      <p key={line} className="text-xs leading-relaxed text-ink/50">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              <ul className="flex flex-col gap-3">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm font-light leading-relaxed text-ink/70">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
