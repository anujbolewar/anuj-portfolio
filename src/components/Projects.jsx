import { allRepos, otherWork, projects } from "../data/profile";
import Badge from "./common/Badge";
import Button from "./common/Button";
import Card from "./common/Card";
import Reveal from "./common/Reveal";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";
import AgentPipeline from "./illustrations/AgentPipeline";
import HexClaim from "./illustrations/HexClaim";
import RetrievalDemo from "./illustrations/RetrievalDemo";

const ILLUSTRATIONS = {
  fitquest: HexClaim,
  katalyst: AgentPipeline,
  secondbrain: RetrievalDemo,
};

// Filled in at build time from public/projects/*.webp (see vite.config.js).
const AVAILABLE_IMAGES =
  typeof __PROJECT_IMAGES__ !== "undefined" ? __PROJECT_IMAGES__ : [];

const ProjectMedia = ({ project }) => {
  if (AVAILABLE_IMAGES.includes(project.id)) {
    return (
      <img
        src={`/projects/${project.id}.webp`}
        alt={`Screenshot of ${project.name}, ${project.tagline.toLowerCase()}`}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-xl border border-hairline"
      />
    );
  }

  // Until a screenshot is added, show an animated illustration in a frame.
  const Illustration = ILLUSTRATIONS[project.id];
  return (
    <figure>
      <div className="tilt overflow-hidden rounded-xl border border-hairline bg-bg-alt" data-tilt="5">
        <div className="flex h-8 items-center gap-1.5 border-b border-hairline px-3">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2 w-2 rounded-full bg-chip" />
          ))}
        </div>
        <div className="flex min-h-[220px] items-center bg-card p-4 md:p-5 lg:aspect-[16/10] lg:min-h-0">
          {Illustration ? (
            <Illustration illustration={project.illustration} />
          ) : (
            <span className="t-title mx-auto text-ink-2">{project.name}</span>
          )}
        </div>
      </div>
      {project.illustration?.caption && (
        <figcaption className="mt-3 text-[16px] text-ink-2 md:text-[14px]">
          {project.illustration.caption}
        </figcaption>
      )}
    </figure>
  );
};

const ProjectTile = ({ project, flip }) => (
  <Reveal>
    <Card
      as="article"
      className="spotlight grid items-center gap-10 p-6 md:grid-cols-2 md:gap-16 md:p-16"
    >
      <div className={`min-w-0 ${flip ? "md:order-2" : ""}`}>
        <h3 className="t-title">{project.name}</h3>
        <p className="t-body-lg mt-1 text-ink-2">{project.tagline}</p>

        <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-ink-2">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
          {project.stack.map((item) => (
            <li key={item}>
              <Badge>{item}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
          {project.demo && (
            <Button
              href={project.demo}
              aria-label={`${project.name} live demo`}
            >
              Live demo
            </Button>
          )}
          {project.paper && (
            <Button
              variant="link"
              href={project.paper}
              aria-label={`${project.name} paper`}
            >
              Paper
            </Button>
          )}
          <Button
            variant="link"
            href={project.code}
            aria-label={`${project.name} on GitHub`}
          >
            GitHub
          </Button>
        </div>
      </div>

      <div className={`min-w-0 ${flip ? "md:order-1" : ""}`}>
        <ProjectMedia project={project} />
      </div>
    </Card>
  </Reveal>
);

const Projects = () => (
  <Section id="projects" alt>
    <div className="wrap-grid">
      <SectionHeader
        eyebrow="Projects"
        headline="Live demos, source code and papers."
      />

      <div className="space-y-6">
        {projects.map((project, index) => (
          <ProjectTile
            key={project.id}
            project={project}
            flip={index % 2 === 1}
          />
        ))}
      </div>

      <h3 className="t-title mb-6 mt-20">Other work</h3>
      <ul className="grid gap-6 md:grid-cols-3">
        {otherWork.map((item) => (
          <Reveal as="li" key={item.name}>
            <Card className="spotlight tilt flex h-full flex-col p-6" data-tilt="8">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-[19px] font-semibold">{item.name}</h4>
                {item.language && <Badge>{item.language}</Badge>}
              </div>
              <p className="mt-2 flex-1 text-ink-2">{item.description}</p>
              <div className="mt-2 flex flex-wrap gap-x-6">
                {item.demo && (
                  <Button variant="link" href={item.demo} aria-label={`${item.name} live demo`}>
                    Live demo
                  </Button>
                )}
                <Button variant="link" href={item.href} aria-label={`${item.name} on GitHub`}>
                  GitHub
                </Button>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8">
        <Button variant="link" href={allRepos.href}>
          {allRepos.label}
        </Button>
      </p>
    </div>
  </Section>
);

export default Projects;
