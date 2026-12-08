import { getExternalLinkProps } from '../utils/links';
import { Marquee } from './Marquee';
import { GitHubIcon } from './TechIcon';

export function ProjectCard({ project }) {
  const {
    title,
    sample,
    description,
    screenshotLabel,
    githubHref,
    githubAriaLabel,
    stack,
  } = project;

  return (
    <article className="proj">
      <div className="proj__media">
        {screenshotLabel}
        <a
          className="gh"
          href={githubHref}
          aria-label={githubAriaLabel}
          {...getExternalLinkProps(githubHref)}
        >
          <GitHubIcon />
        </a>
      </div>

      <div className="proj__body">
        <h3 className="proj__title">
          {title}
          {sample ? (
            <>
              {' '}
              <span className="proj__sample">sample</span>
            </>
          ) : null}
        </h3>
        <p className="proj__desc">{description}</p>
        <Marquee
          items={stack}
          ariaLabel="Tech stack"
          size="sm"
          speed="default"
        />
      </div>
    </article>
  );
}
