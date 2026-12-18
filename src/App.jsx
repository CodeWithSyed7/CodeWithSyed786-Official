import About from "./components/About";
import ClosingCta from "./components/ClosingCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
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
        <Journey />
        <Resume />
        <Contact />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
