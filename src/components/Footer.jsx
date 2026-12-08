import { getExternalLinkProps } from '../utils/links';

const COPYRIGHT_YEAR = Math.max(2026, new Date().getFullYear());

export function Footer({ footer, socialLinks, ownerName }) {
  const footerSocials = socialLinks.filter((link) => link.id !== 'email');

  return (
    <footer className="footer">
      <div className="footer__intro">
        <h2 className="footer__title">{footer.title}</h2>
        <p className="footer__subtitle">{footer.subtitle}</p>
      </div>

      <div className="footer__cta">
        <a
          className="btn"
          href={footer.emailHref}
          {...getExternalLinkProps(footer.emailHref)}
        >
          {footer.emailLabel}
        </a>
      </div>

      <div className="footer__bottom">
        <nav className="social-nav" aria-label="Footer social links">
          {footerSocials.map((link) => (
            <a
              key={link.id}
              className="lk"
              href={link.href}
              {...getExternalLinkProps(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="footer__copy">
          © {COPYRIGHT_YEAR} {ownerName}
        </p>
      </div>
    </footer>
  );
}
