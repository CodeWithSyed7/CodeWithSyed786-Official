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
import Legal from "./components/Legal";
import Pricing from "./components/Pricing";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Services from "./components/Services";
import Skills from "./components/Skills";

/**
 * CodeWithSyed786 portfolio — editable rebuild.
 * Single page, real anchor navigation, no embedded assistant, no fake form.
 * Look: clean white & black premium (2026-12-20, matching the
 * owner's approved demo sample), brand blue as a small accent,
 * real workspace photography, Sora + Plus Jakarta Sans.
 */
export default function App() {
  const pageFromHash = () =>
    ["#resume", "#privacy", "#terms"].includes(window.location.hash)
      ? window.location.hash.slice(1)
      : "";
  const [page, setPage] = useState(() =>
    typeof window !== "undefined" ? pageFromHash() : ""
  );

  useEffect(() => {
    const sync = () => {
      const next = pageFromHash();
      setPage(next);
      if (next) window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  if (page) {
    return (
      <>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          {page === "resume" ? <Resume /> : <Legal page={page} />}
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
