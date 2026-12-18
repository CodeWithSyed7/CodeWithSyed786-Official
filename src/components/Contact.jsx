import { profile, socials } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Contact without a fake form: there is no form backend configured, so the
 * honest, working routes are email, WhatsApp and social profiles — each a
 * real link. If a form service is added later, it can replace this note.
 */
export default function Contact() {
  const channels = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}?subject=${encodeURIComponent(
        "Project enquiry — CodeWithSyed786 portfolio",
      )}`,
      external: false,
    },
    {
      label: "WhatsApp",
      value: "Message on WhatsApp",
      href: profile.whatsappUrl,
      external: true,
    },
    ...socials.map((social) => ({
      label: social.label,
      value: social.handle,
      href: social.href,
      external: true,
    })),
  ];

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHead
          index="07"
          eyebrow="Contact"
          title="Let's connect."
          headingId="contact-heading"
        />

        <div className="contact-grid">
          <Reveal variant="left">
            <div className="contact-intro">
              <p>
                Have a project, idea, freelance task or developer opportunity?
                Send the details — what you need, what it should do, and any
                timeline — and I&rsquo;ll reply honestly about whether I can
                help and how I&rsquo;d approach it.
              </p>
              <p>
                There&rsquo;s no contact form here on purpose: nothing is
                configured to receive one yet, and a form that silently goes
                nowhere helps nobody. Email and WhatsApp below go straight to
                me.
              </p>
              <div className="contact-actions">
                <a
                  className="btn btn-primary"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    "Project enquiry — CodeWithSyed786 portfolio",
                  )}`}
                >
                  Email me
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  className="btn btn-secondary"
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <ul className="contact-list" aria-label="Contact channels">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="channel">
                      <span className="channel-label">{channel.label}</span>
                      <span className="channel-value">{channel.value}</span>
                    </span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                    {channel.external ? (
                      <span className="visually-hidden">(opens in a new tab)</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
