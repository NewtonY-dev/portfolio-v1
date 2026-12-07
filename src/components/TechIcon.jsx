import {
  siGithub,
  siJavascript,
  siMysql,
  siNodedotjs,
  siReact,
  siTelegram,
  siTypescript,
} from 'simple-icons';

const TECH_ICONS = {
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nodejs: siNodedotjs,
  mysql: siMysql,
  telegram: siTelegram,
};

/**
 * Renders an official Simple Icons SVG inside the dark rounded tech badge.
 */
export function TechBadge({ id, large = false }) {
  const icon = TECH_ICONS[id];
  const size = large ? 17 : 15;

  return (
    <span className={large ? 'mb lg' : 'mb'} aria-hidden="true">
      {icon ? (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      ) : null}
    </span>
  );
}

/**
 * Renders the GitHub mark using the official Simple Icons path.
 */
export function GitHubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={siGithub.path} />
    </svg>
  );
}
