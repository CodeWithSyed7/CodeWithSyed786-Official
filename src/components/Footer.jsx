import { navLinks, profile, socials } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  const exploreLinks = [
    { label: "Explore", href: "#explore" },
    ...navLinks,
    { label: "Resume", href: "#resume" },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#explore" aria-label={`${profile.brand} — back to top`}>
              <span className="brand-mark" aria-hidden="true">
                {"</>"}
              </span>
              <span>
                {profile.brand}
                <small>Frontend Developer</small>
              </span>
            </a>
            <p>
              {profile.name} — {profile.study.toLowerCase()} building
              responsive websites and practical AI-assisted projects, one real
              project at a time.
            </p>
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
                <a href={`mailto:${profile.email}`}>Email</a>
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
            © {year} {profile.name} · {profile.brand}. All rights reserved.
            <br />
            <small>
              Hero background photos via{" "}
              <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">
                Unsplash
              </a>
              .
            </small>
          </p>
          <a href="#explore">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
