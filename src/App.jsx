import { useEffect } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Services from "./components/Services";
import Skills from "./components/Skills";
import TechMarquee from "./components/TechMarquee";

/**
 * Small pointer effects, no libraries:
 * - a soft spotlight that follows the cursor inside cards
 * - a gentle 3D tilt on the portrait card
 * Both are skipped for touch pointers and reduced-motion visitors.
 */
function usePointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const cardSelector =
      ".service-card, .project-row, .concept-card, .skill-group, .journey-stage";
    const onMove = (event) => {
      const card = event.target.closest?.(cardSelector);
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }
      const portrait = event.target.closest?.(".portrait-card");
      if (portrait) {
        const rect = portrait.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        portrait.style.transform =
          `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-3px)`;
      }
    };
    const onLeave = (event) => {
      const portrait = event.target.closest?.(".portrait-card");
      if (portrait) portrait.style.transform = "";
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);
}

/**
 * CodeWithSyed786 portfolio — editable rebuild.
 * Single page, real anchor navigation, no embedded assistant, no fake form.
 * Look: dark-first, shining blue/cyan, glass + glow, compact sections —
 * the feel of the original live site, rebuilt as editable source.
 */
export default function App() {
  usePointerEffects();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="ambient" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </div>
      <Header />
      <main id="main-content">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Journey />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
