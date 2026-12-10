import {
  siGithub,
  siJavascript,
  siMysql,
  siNodedotjs,
  siReact,
  siTelegram,
  siTypescript,
  siHtml5,
  siCss,
  siBootstrap,
  siRedux,
  siExpress,
  siJsonwebtokens,
  siStripe,
  siMongodb,
  siPostgresql,
  siGit,
  siGithubactions,
  siFirebase,
  siVercel,
  siNetlify,
  siPostman,
  siNestjs,
  siVite,
  siSequelize,
  siTailwindcss,
  siReactrouter,
  siEslint,
} from 'simple-icons';

const TECH_ICONS = {
  javascript: siJavascript,
  typescript: siTypescript,
  html5: siHtml5,
  css3: siCss,
  react: siReact,
  redux: siRedux,
  'context-api': siReact,
  bootstrap: siBootstrap,
  nodejs: siNodedotjs,
  nestjs: siNestjs,
  express: siExpress,
  'rest-apis': siExpress,
  'jwt-oauth': siJsonwebtokens,
  'stripe-api': siStripe,
  mysql: siMysql,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  sequelize: siSequelize,
  git: siGit,
  github: siGithub,
  'ci-cd': siGithubactions,
  firebase: siFirebase,
  vercel: siVercel,
  netlify: siNetlify,
  postman: siPostman,
  vite: siVite,
  tailwindcss: siTailwindcss,
  reactrouter: siReactrouter,
  eslint: siEslint,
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
