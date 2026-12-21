import { Suspense, lazy, useEffect, useState } from "react";
import About from "./components/About";
import ClosingCta from "./components/ClosingCta";
import Contact from "./components/Contact";
import CookieConsent from "./components/CookieConsent";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Pricing from "./components/Pricing";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";

// Loaded after the main page so first paint stays light: the chat
// widget, and the resume / legal views most visitors never open.
const ChatWidget = lazy(() => import("./components/ChatWidget"));
const Legal = lazy(() => import("./components/Legal"));
const Resume = lazy(() => import("./components/Resume"));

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
          <Suspense fallback={null}>{page === "resume" ? <Resume /> : <Legal page={page} />}</Suspense>
        </main>
        <Footer />
        <Suspense fallback={null}><ChatWidget /><CookieConsent /></Suspense>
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
      <Suspense fallback={null}><ChatWidget /><CookieConsent /></Suspense>
    </>
  );
}
