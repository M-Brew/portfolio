import Nav from "@/components/Nav";
import Spotlight from "@/components/Spotlight";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { about, education, experience, profile, projects } from "@/data/resume";

function SectionHeading({ children }: { children: React.ReactNode }) {
  // Sticky label shown on small screens, where the side nav is hidden.
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 bg-white/70 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
      <h2 className="text-sm font-bold uppercase tracking-widest text-ink lg:sr-only">{children}</h2>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap" aria-label="Technologies used">
      {tags.map((tag) => (
        <li key={tag} className="mr-1.5 mt-2">
          <span className="flex items-center rounded-full bg-navy px-3 py-1 text-xs font-medium leading-5 text-white">
            {tag}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Card with a hover background; siblings dim when the list is hovered.
const cardClass =
  "group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50";
const cardBg =
  "absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-light/25 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(33,150,243,0.3)] lg:group-hover:drop-shadow-lg";

export default function Home() {
  const socials = [
    { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ];

  return (
    <>
      <Spotlight />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                <a href="/">{profile.name}</a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-ink sm:text-xl">
                {profile.title}
              </h2>
              <p className="mt-4 max-w-xs leading-normal">{profile.tagline}</p>
              <p className="mt-4 text-sm text-ink/70">{profile.location}</p>
              <Nav />
            </div>
            <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
              {socials.map(({ href, label, Icon }) => (
                <li key={label} className="mr-5 shrink-0 text-xs">
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    aria-label={label}
                    title={label}
                    className="block text-ink/70 hover:text-primary"
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <main className="pt-24 lg:w-1/2 lg:py-24">
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About me">
              <SectionHeading>About</SectionHeading>
              {about.map((p) => (
                <p key={p.slice(0, 24)} className="mb-4">
                  {p}
                </p>
              ))}
            </section>

            <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Work experience">
              <SectionHeading>Experience</SectionHeading>
              <ol className="group/list">
                {experience.map((job) => (
                  <li key={job.company + job.period} className="mb-12">
                    <div className={cardClass}>
                      <div className={cardBg} />
                      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-ink/70 sm:col-span-2">
                        {job.period}
                      </header>
                      <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-ink">
                          <span className="group-hover:text-primary">
                            {job.role} · {job.company}
                          </span>
                        </h3>
                        <p className="mt-1 text-sm text-ink/70">{job.location}</p>
                        <ul className="mt-2 space-y-2 text-sm leading-normal">
                          {job.points.map((point) => (
                            <li key={point.slice(0, 24)}>{point}</li>
                          ))}
                        </ul>
                        <Tags tags={job.tags} />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-12">
                <p className="text-sm font-semibold uppercase tracking-wide text-ink/70">Education</p>
                <p className="mt-2 font-medium text-ink">
                  {education.degree}
                  <span className="font-normal text-ink/70">
                    {" "}
                    · {education.school} · {education.year}
                  </span>
                </p>
              </div>
            </section>

            <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
              <SectionHeading>Projects</SectionHeading>
              <ul className="group/list">
                {projects.map((project) => (
                  <li key={project.name} className="mb-12">
                    <div className={cardClass}>
                      <div className={cardBg} />
                      <div className="z-10 sm:col-span-8">
                        <h3 className="font-medium leading-snug text-ink">
                          {project.href ? (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="group/link inline-flex items-baseline text-base font-medium leading-tight text-ink hover:text-primary focus-visible:text-primary"
                            >
                              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                              {project.name}
                              <ArrowIcon className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                            </a>
                          ) : (
                            <span className="group-hover:text-primary">{project.name}</span>
                          )}
                        </h3>
                        <p className="mt-2 text-sm leading-normal">{project.description}</p>
                        {project.highlight && (
                          <p className="mt-2 inline-flex items-center text-sm font-medium text-ink">
                            ★ {project.highlight}
                          </p>
                        )}
                        <Tags tags={project.tags} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <footer className="max-w-md pb-16 text-sm text-ink/70 sm:pb-0">
              <p>
                Want to work together?{" "}
                <a href={`mailto:${profile.email}`} className="font-medium text-ink/70 hover:text-primary">
                  Get in touch
                </a>
                .
              </p>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
