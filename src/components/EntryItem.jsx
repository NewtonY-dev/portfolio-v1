import { getExternalLinkProps } from '../utils/links';

export function EntryItem({ entry }) {
  const { badge, badgeVariant, org, orgHref, role, bullets } = entry;

  const isImage = badge.includes('/') || badge.includes('.');

  return (
    <div className="entry">
      <div className={`entry__badge entry__badge--${badgeVariant}`}>
        {isImage ? (
          <img src={badge} alt="" />
        ) : (
          badge
        )}
      </div>
      <div className="entry__content">
        <h3 className="entry__org">
          <a
            className="lk lk--compact"
            href={orgHref}
            {...getExternalLinkProps(orgHref)}
          >
            {org}
          </a>
        </h3>
        <p className="entry__role">{role}</p>
        <ul className="entry__bullets">
          {bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
