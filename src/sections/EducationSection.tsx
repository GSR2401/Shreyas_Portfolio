import { ArrowUpRight } from 'lucide-react';
import { education, publications } from '../data/portfolio';

const SEPARATOR = ' — ';

/** Splits a "Role — Person — Description." string into a "Role — Person" heading and a description line. */
function splitRole(role: string): { heading: string; detail: string | null } {
  const index = role.lastIndexOf(SEPARATOR);
  if (index === -1) {
    return { heading: role, detail: null };
  }
  return { heading: role.slice(0, index), detail: role.slice(index + SEPARATOR.length) };
}

/** Meta shown per degree card: eyebrow label + left-border accent for roles, varies by index. */
const CARD_META = [
  { eyebrow: 'GRADUATE', eyebrowColor: '#8EA7FF', roleBorderClass: 'border-accent/35' },
  { eyebrow: 'UNDERGRADUATE', eyebrowColor: '#79E0C3', roleBorderClass: 'border-accent2/35' },
] as const;

/**
 * Education & Research section: dark panel overlapping the white Skills
 * section above it (same negative-margin/rounded-top overlap technique).
 * Maps the 2 degree entries to cards; only the second (undergraduate) card
 * also lists publications.
 */
export default function EducationSection() {
  return (
    <section
      aria-label="Education and research"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-bg px-5 py-20 sm:-mt-12 sm:px-10 sm:py-28 md:-mt-14 md:rounded-t-[60px] md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8 md:gap-10">
        <h2 className="system-heading font-black uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(2.4rem,8vw,112px)]">
          Education &amp; Research
        </h2>

        {education.map((edu, index) => {
          const meta = CARD_META[index];
          const isUndergraduate = index === 1;

          return (
            <article
              key={edu.degree}
              className="grid grid-cols-1 gap-6 rounded-[32px] border border-borderDark bg-surface-alt p-6 sm:p-9 md:grid-cols-[minmax(280px,1fr)_1.6fr] md:gap-12"
            >
              <div className="flex flex-col gap-2">
                <span
                  className="font-mono text-[0.6rem] uppercase tracking-[.2em]"
                  style={{ color: meta.eyebrowColor }}
                >
                  {meta.eyebrow}
                </span>
                <h3 className="text-xl font-bold leading-tight text-text sm:text-2xl">{edu.degree}</h3>
                <p className="text-sm font-light text-text/70">{edu.school}</p>
                <p className="text-sm font-light text-text/70">{edu.location}</p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[.14em] text-muted">{edu.dates}</p>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-[.2em] text-muted">
                    Relevant coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-full border border-borderDark bg-text/[.06] px-2.5 py-1 text-[.7rem] text-text/60"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-[.2em] text-muted">Academic roles</p>
                  <div className="flex flex-col gap-3">
                    {edu.roles.map((role) => {
                      const { heading, detail } = splitRole(role);
                      return (
                        <div key={role} className={`border-l pl-3 ${meta.roleBorderClass}`}>
                          <p className="text-sm font-medium leading-relaxed text-text/90">{heading}</p>
                          {detail && <p className="text-sm font-light leading-relaxed text-text/70">{detail}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {isUndergraduate && (
                  <div>
                    <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-[.2em] text-muted">Publications</p>
                    <div className="flex flex-col gap-2.5">
                      {publications.map((pub) => (
                        <a
                          key={pub.url}
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-3 rounded-2xl border border-borderDark bg-text/[.03] p-3.5 transition-colors hover:border-accent/45"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="text-sm font-medium leading-snug text-text/90">{pub.title}</span>
                            <span className="text-xs font-light text-text/60">
                              {pub.venue} · {pub.date}
                            </span>
                          </div>
                          <ArrowUpRight size={14} aria-hidden className="mt-0.5 flex-none text-accent" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
