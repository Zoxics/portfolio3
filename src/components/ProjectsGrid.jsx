import ProjectCard from "./ProjectCard";
import { useProjects } from "../hooks/useProjects";

export default function ProjectsGrid({ cardsActive, cardDelay }) {
  const projects = useProjects();
  // An odd count would leave an empty cell, so the first card spans the row.
  const wideFirst = projects.length % 2 === 1;

  return (
    <section id="projects" className="projects-section" aria-label="Projects">
      <div className="section-header">
        <span className="section-header__label">// PROJECTS</span>
        <div className="section-header__line" />
      </div>

      <div className="projects-grid" role="list">
        {projects.map((project, i) => (
          <div
            key={project.slug}
            id={project.slug}
            role="listitem"
            className={wideFirst && i === 0 ? "projects-grid__item--wide" : undefined}
          >
            <ProjectCard
              layout={wideFirst && i === 0 ? "featured" : "stacked"}
              project={project}
              active={cardsActive}
              delay={cardDelay(i)}
              index={i}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
