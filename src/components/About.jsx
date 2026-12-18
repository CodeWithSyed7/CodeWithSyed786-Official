import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const facts = [
  {
    label: "Studying",
    value: (
      <>
        <strong>Diploma in Computer Information Technology (DAE CIT)</strong> —
        programming, web development, networks and digital logic.
      </>
    ),
  },
  {
    label: "Building with",
    value: (
      <>
        <strong>HTML, CSS, JavaScript and React</strong>, with Git and GitHub
        for version control on every project.
      </>
    ),
  },
  {
    label: "Learning now",
    value: (
      <>
        <strong>TypeScript</strong>, stronger component logic, and how to use
        AI tools responsibly inside real interfaces.
      </>
    ),
  },
  {
    label: "Right now",
    value: (
      <>
        Learning <strong>TypeScript properly, one project at a time</strong> —
        and rebuilding this portfolio as editable source instead of a compiled
        bundle. You&rsquo;re looking at the result.
      </>
    ),
  },
  {
    label: "Interests",
    value: (
      <>
        Web development, artificial intelligence, design &amp; UI/UX, and
        cybersecurity — the last one as a learner, not an expert.
      </>
    ),
  },
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHead
          index="01"
          eyebrow="About"
          title="A developing developer, building in the open."
          headingId="about-heading"
        />

        <div className="about-grid">
          <Reveal variant="left">
            <div className="about-copy">
              <p>
                I&rsquo;m <strong>Syed Eman Ali Shah</strong>, a Computer
                Information Technology student focused on frontend development
                and modern web interfaces.
              </p>
              <p>
                I build responsive websites with{" "}
                <strong>HTML, CSS, JavaScript and React</strong>, and I&rsquo;m
                improving through real projects, practical debugging and
                consistent practice — not by claiming experience I don&rsquo;t
                have yet.
              </p>
              <p>
                My focus is simple: write clean code, create useful user
                experiences, and keep learning through real-world web
                development. When something on this page is a concept rather
                than a finished product, it says so.
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <ul className="about-facts">
              {facts.map((fact) => (
                <li key={fact.label}>
                  <span className="fact-label">{fact.label}</span>
                  <span className="fact-value">{fact.value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
