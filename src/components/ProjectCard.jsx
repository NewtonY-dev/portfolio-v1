import { getExternalLinkProps } from '../utils/links';
import { Marquee } from './Marquee';
import { GitHubIcon } from './TechIcon';

export function ProjectCard({ project }) {
  const {
    title,
    description,
    bullets,
    screenshotLabel,
    repoUrl,
    image,
    stack,
  } = project;

  const isImagePath = screenshotLabel && (screenshotLabel.includes('/') || screenshotLabel.includes('.'));
  const imageSrc = image || (isImagePath ? screenshotLabel : null);

  return (
    <article className="proj">
      <div className="proj__media">
        {imageSrc ? (
          <img src={imageSrc} alt={title} loading="lazy" />
        ) : (
          <div className="proj__placeholder">{screenshotLabel}</div>
        )}
        <a
          className="gh"
          href={repoUrl}
          aria-label={`${title} source on GitHub`}
          {...getExternalLinkProps(repoUrl)}
        >
          <GitHubIcon />
        </a>
      </div>

      <div className="proj__body">
        <h3 className="proj__title">{title}</h3>
        <p className="proj__desc">{description}</p>
        <ul className="proj__bullets">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <Marquee items={stack} ariaLabel="Tech stack" size="sm" speed="default" />
      </div>
    </article>
  );
}
