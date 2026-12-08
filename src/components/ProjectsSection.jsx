import { getExternalLinkProps } from '../utils/links';
import { ProjectCard } from './ProjectCard';
import { SectionRow } from './SectionRow';

export function ProjectsSection({ projects, moreLink }) {
  return (
    <SectionRow title="Projects">
      <div className="proj-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        <p className="proj-more">
          <a
            className="lk"
            href={moreLink.href}
            {...getExternalLinkProps(moreLink.href)}
          >
            {moreLink.label}
          </a>
        </p>
      </div>
    </SectionRow>
  );
}
