import ProjectCard from '../components/ProjectCard';
import { featuredProjects } from '../data/portfolio';

/**
 * Featured projects section: dark-to-dark transition (negative-margin +
 * rounded-top overlap, matching ExperienceSection's technique) containing the
 * sticky-stack project cards.
 */
export default function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-bg px-5 pb-16 pt-20 sm:-mt-12 sm:px-10 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:pb-24 md:pt-36"
      style={{ scrollMarginTop: '70px' }}
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6">
        <div className="mb-10 flex flex-col gap-[18px] md:mb-[4.5rem]">
          <h2 className="system-heading font-black uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(3rem,10vw,145px)]">
            Featured Projects
          </h2>
          <p className="max-w-[620px] text-[clamp(.9rem,1.15vw,1.1rem)] font-light leading-[1.66] text-muted">
            Systems built around consensus, retrieval, privacy, automation, and interactive data exploration.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:gap-0">
          {featuredProjects.map((project, i) => (
            <div key={project.number} className="[&:not(:last-child)]:mb-8 md:mb-0">
              <ProjectCard project={project} index={i} total={featuredProjects.length} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
