import { skills } from '../data/portfolio';

/**
 * Systems Toolkit section: white panel overlapping the dark section above it
 * via a negative top margin + rounded top corners. Each skill category is a
 * row with a large muted index, a category name, and wrapped tag pills that
 * invert to solid black on hover.
 */
export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-[2] -mt-10 rounded-t-[40px] bg-white px-5 py-24 sm:-mt-12 sm:px-10 sm:py-28 md:-mt-14 md:rounded-t-[60px] md:py-32"
      style={{ scrollMarginTop: '70px' }}
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <h2 className="mb-10 font-black uppercase leading-[0.84] tracking-[-0.045em] text-ink text-[clamp(2.6rem,9vw,128px)] md:mb-16">
          Systems Toolkit
        </h2>

        {skills.map((cat) => (
          <article
            key={cat.id}
            className="grid grid-cols-1 items-start gap-4 border-t border-black/15 py-6 transition-transform duration-[400ms] hover:translate-x-1.5 sm:grid-cols-[minmax(260px,1fr)_2fr] sm:gap-8 sm:py-8"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[clamp(1.6rem,3.4vw,2.8rem)] font-bold text-ink/[.14]">{cat.id}</span>
              <h3 className="text-ink font-bold tracking-[-0.02em] text-[clamp(1.3rem,2.6vw,2.1rem)]">{cat.name}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/15 px-3.5 py-1.5 text-[clamp(.72rem,.92vw,.84rem)] text-ink/70 transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-light"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
        <div className="border-t border-black/15" />
      </div>
    </section>
  );
}
