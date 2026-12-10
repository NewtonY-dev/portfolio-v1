import { getDownloadProps, getExternalLinkProps } from '../utils/links';
import profilePhoto from '../assets/image/profile-photo.png';

export function Header({ profile }) {
  const { name, tagline, socialLinks, channels, resume } = profile;

  return (
    <header className="header">
      <div className="header__identity">
        <img className="header__photo" src={profilePhoto} alt={name} />
        <div className="header__intro">
          <h1 className="header__name">{name}</h1>
          <p className="header__tagline">{tagline}</p>
        </div>
      </div>

      <nav className="social-nav" aria-label="Social links">
        {socialLinks.map((link) => (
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

      <p className="header__channels">
        {channels.prefix}
        <a
          href={channels.telegram.href}
          {...getExternalLinkProps(channels.telegram.href)}
        >
          {channels.telegram.label}
        </a>
        {channels.middle}
        <a
          href={channels.youtube.href}
          {...getExternalLinkProps(channels.youtube.href)}
        >
          {channels.youtube.label}
        </a>
        {channels.suffix}
      </p>

      <div className="header__resume-wrapper">
        <a
          className="header__resume"
          href={resume.href}
          {...getDownloadProps(resume.href)}
        >
          {resume.label}
        </a>
      </div>
    </header>
  );
}
