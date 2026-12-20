import { profile, socials } from "../data/content";
import { SocialIcon } from "./icons";
import { logoFull } from "../data/logo";

// Every main section, in page order, so the footer works as a full map.
const exploreLinks = [
  { label: "Home", href: "#explore" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Journey", href: "#journey" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "My Resume", href: "#resume" },
];

export default function Footer() {
  const year = new Date().getFullYear();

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
            <h3>Services</h3>
            <ul>
              <li><a href="#services">Website Development</a></li>
              <li><a href="#services">WhatsApp AI Solutions</a></li>
              <li><a href="#services">Social Media Creative Services</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>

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
              <li>{profile.location}</li>
              <li>
                <a href="#contact">Start a project</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Emanflow Digital · {profile.name}. All rights reserved.</p>
          <p className="footer-credit">
            <a href="#privacy">Privacy Policy</a>
            {" · "}
            <a href="#terms">Terms &amp; Conditions</a>
          </p>
          <a href="#explore">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
