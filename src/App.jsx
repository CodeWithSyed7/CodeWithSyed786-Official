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

/**
 * CodeWithSyed786 portfolio — editable rebuild.
 * Single page, real anchor navigation, no embedded assistant, no fake form.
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
