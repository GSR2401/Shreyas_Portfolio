import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile, socials } from '../data/portfolio';
import GradientButton from '../components/GradientButton';

/** Contact section: heading, intro/location, mailto/LinkedIn/GitHub link rows, and a closing CTA. */
export default function ContactSection() {
  const [locationLine1, locationLine2] = profile.location.split('/').map((part) => part.trim());

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg px-5 py-20 sm:px-10 sm:py-28 md:py-32"
      style={{ scrollMarginTop: '70px' }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(760px 460px at 78% 20%, rgba(142,167,255,.12), transparent 62%), radial-gradient(620px 420px at 10% 90%, rgba(121,224,195,.07), transparent 60%)',
        }}
      />

      <div className="relative z-[2] mx-auto flex w-full max-w-[1240px] flex-col gap-9 md:gap-12">
        <h2 className="system-heading text-balance font-black uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(2.6rem,9vw,132px)]">
          Let's Build Reliable Systems
        </h2>

        <div className="flex flex-wrap items-end justify-between gap-5">
          <p className="max-w-[640px] text-muted font-light leading-[1.66] text-[clamp(.9rem,1.15vw,1.1rem)]">
            {profile.contactIntro}
          </p>
          <div className="font-mono text-[0.65rem] uppercase leading-relaxed tracking-[.18em] text-muted">
            <p>{locationLine1}</p>
            <p>{locationLine2}</p>
          </div>
        </div>

        <div className="flex flex-col border-t border-borderDark">
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email Shreyas Reddy Gaddampally"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-borderDark py-6 text-text transition-transform duration-300 hover:translate-x-3.5 hover:text-accent2 sm:py-8"
          >
            <span className="flex items-center gap-4">
              <Mail size={22} aria-hidden="true" className="flex-none opacity-70" />
              <span className="min-w-[76px] font-mono text-xs uppercase tracking-[.2em] text-muted">Email</span>
              <span className="break-words text-[clamp(1rem,2.4vw,1.9rem)] font-medium">{socials.email}</span>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" className="opacity-60" />
          </a>

          <a
            href={socials.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-borderDark py-6 text-text transition-transform duration-300 hover:translate-x-3.5 hover:text-accent2 sm:py-8"
          >
            <span className="flex items-center gap-4">
              <Linkedin size={22} aria-hidden="true" className="flex-none opacity-70" />
              <span className="min-w-[76px] font-mono text-xs uppercase tracking-[.2em] text-muted">LinkedIn</span>
              <span className="break-words text-[clamp(1rem,2.4vw,1.9rem)] font-medium">{socials.linkedinLabel}</span>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" className="opacity-60" />
          </a>

          <a
            href={socials.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-borderDark py-6 text-text transition-transform duration-300 hover:translate-x-3.5 hover:text-accent2 sm:py-8"
          >
            <span className="flex items-center gap-4">
              <Github size={22} aria-hidden="true" className="flex-none opacity-70" />
              <span className="min-w-[76px] font-mono text-xs uppercase tracking-[.2em] text-muted">GitHub</span>
              <span className="break-words text-[clamp(1rem,2.4vw,1.9rem)] font-medium">{socials.githubLabel}</span>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" className="opacity-60" />
          </a>
        </div>

        <GradientButton
          label="Contact Me"
          href={`mailto:${socials.email}`}
          icon={<ArrowUpRight size={16} aria-hidden="true" />}
          className="self-start"
        />
      </div>
    </section>
  );
}
