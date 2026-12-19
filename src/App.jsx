import { useEffect, useState } from "react";
import About from "./components/About";
import ChatWidget from "./components/ChatWidget";
import ClosingCta from "./components/ClosingCta";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Pricing from "./components/Pricing";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Services from "./components/Services";
import Skills from "./components/Skills";

/**
 * CodeWithSyed786 portfolio — editable rebuild.
 * Single page, real anchor navigation, no embedded assistant, no fake form.
 * Look: premium dark navy (#070B14), white type, electric blue accents,
 * real workspace photography and compact sections, following the owner's
 * two design references (hero with his photo, best components from both).
 */
export default function App() {
  const [showResume, setShowResume] = useState(
    () => typeof window !== "undefined" && window.location.hash === "#resume"
  );

  useEffect(() => {
    const sync = () => {
      const isResume = window.location.hash === "#resume";
      setShowResume(isResume);
      if (isResume) window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  if (showResume) {
    return (
      <>
        <Header />
        <main id="main-content">
          <Resume />
        </main>
        <Footer />
        <ChatWidget />
      </>
    );
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Services />
        <Pricing />
        <Journey />
        <Faq />
        <Contact />
        <ClosingCta />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
