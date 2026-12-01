import type { Project } from "../data/portfolio";
import { webLink } from "../data/portfolio";
import { ExternalLink } from "./ExternalLink";
import { SectionHeading } from "./SectionHeading";

export function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section className="projects-section section-space container" id="projetos" tabIndex={-1} aria-labelledby="projects-heading">
      <SectionHeading label="Projetos pessoais" id="projects-heading">Ideias que viraram<br />prática.</SectionHeading>
      <div className="project-list">
        {projects.map(project => {
          const destination = webLink(project.url);
          return <article className="project-row" key={project.id}><h3>{project.title}</h3><div><p>{project.description}</p><ul className="project-technologies" aria-label="Tecnologias do projeto">{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>{destination && <ExternalLink href={destination} className="text-link">Conhecer projeto</ExternalLink>}</div></article>;
        })}
      </div>
    </section>
  );
}
