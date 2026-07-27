import { useState } from 'react';
import ExperienceItem from '../components/ExperienceItem';
import { experience } from '../data/portfolio';

/**
 * Experience section: dark-to-light transition (negative-margin + rounded-top
 * overlap) containing the single-open accordion of experience entries.
 */
export default function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(
    () => experience.find((entry) => entry.defaultOpen)?.id ?? null
  );

  return (
    <section
      id="experience"
      className="relative z-[2] -mt-10 rounded-t-[40px] bg-light px-5 py-24 sm:-mt-12 sm:px-10 sm:py-28 md:-mt-14 md:rounded-t-[60px] md:py-32"
      style={{ scrollMarginTop: '70px' }}
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <h2 className="mb-14 text-center font-black uppercase leading-[0.86] tracking-[-0.04em] text-ink text-[clamp(3rem,11vw,150px)] md:mb-28">
          Experience
        </h2>

        {experience.map((entry) => (
          <ExperienceItem
            key={entry.id}
            entry={entry}
            open={openIndex === entry.id}
            onToggle={() => setOpenIndex((prev) => (prev === entry.id ? null : entry.id))}
          />
        ))}
      </div>
    </section>
  );
}
