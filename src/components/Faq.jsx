import { faqs } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * FAQ: plain, factual answers about Emanflow Digital and Syed Eman.
 * The same questions/answers are in the FAQPage schema in index.html —
 * keep both in sync when editing (edit src/data/content.js + index.html).
 */
export default function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="accent">answered clearly</span>
            </>
          }
          lede="Emanflow Digital is a Pakistan-based web studio founded by Syed Eman Ali Shah (CodeWithSyed786), building websites, WhatsApp AI agents and social media marketing for small businesses."
          headingId="faq-heading"
        />
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 60}>
              <details className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
