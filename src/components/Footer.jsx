import { navLinks, profile, socials } from "../data/content";
import { SocialIcon } from "./icons";
import { logoFull } from "../data/logo";

export default function Footer() {
  const year = new Date().getFullYear();
  const exploreLinks = [...navLinks, { label: "My Resume", href: "#resume" }];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#explore" aria-label={`${profile.brand} — back to top`}>
              <img className="footer-logo" src={logoFull} alt="Emanflow Digital" width="190" height="57" loading="lazy" />
              <span className="brand-text">
                <small>{profile.brand} · Build · Learn · Grow</small>
              </span>
            </a>
            <p>
              {profile.name}, founder of Emanflow Digital — {profile.study.toLowerCase()} building modern
              websites, WhatsApp AI agents and social media marketing, one real project
              at a time.
            </p>
            <ul className="social-row" aria-label="Social profiles">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — ${social.handle} (opens in a new tab)`}
                    title={`${social.label} · ${social.handle}`}
                  >
                    <SocialIcon label={social.label} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {exploreLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3>Connect</h3>
            <ul>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {profile.shortName}. All rights reserved.
            <br />
            <small>
              Workspace photos via{" "}
              <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">
                Unsplash
              </a>
              . Technology logos via Devicon and Simple Icons.
            </small>
          </p>
          <p className="footer-credit">
            {profile.brand} <span aria-hidden="true">❤</span>
            <span className="visually-hidden">(made with care)</span>
          </p>
          <a href="#explore">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
