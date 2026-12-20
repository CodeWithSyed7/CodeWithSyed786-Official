import { useState } from "react";
import { faqs, profile } from "../data/content";
import { SocialIcon, UiIcon } from "./icons";
import "./faq.css";

/**
 * FAQ: compact premium redesign (2026-12-20), reference image direction.
 * Same 12 questions/answers as the FAQPage schema in index.html —
 * keep both in sync when editing (src/data/content.js + index.html).
 * One question open at a time; first open on desktop, all closed on mobile.
 * Accordion animation (faq.css): grid-rows height expansion, answer
 * fade/slide, plus icon rotating into a minus, light-blue open row.
 */

const trustItems = [
  { icon: "shield", tone: "blue", title: "Honest Answers", text: "Clear and transparent information." },
  { icon: "sparkles", tone: "green", title: "No Hidden Charges", text: "What you see is what you pay." },
  { icon: "chat", tone: "purple", title: "Always Here", text: "We're here to help you every step." },
  { icon: "rocket", tone: "orange", title: "Focused on Results", text: "Solutions that bring real value." },
];

/** Small original FAQ illustration, drawn with SVG (no stock photo). */
function FaqIllustration() {
  return (
    <svg className="faq-art" viewBox="0 0 420 240" role="img" aria-label="FAQ speech bubbles illustration">
      <circle cx="230" cy="118" r="104" fill="#eaf2fe" />
      <circle cx="230" cy="118" r="104" fill="none" stroke="#d7e6fd" strokeWidth="1.5" strokeDasharray="3 7" />
      {/* laptop */}
      <g stroke="#b9cdea" strokeWidth="3" fill="#ffffff" strokeLinejoin="round">
        <rect x="252" y="128" width="118" height="76" rx="8" />
        <path d="M238 216h146l-10-12H248Z" fill="#eef4fd" />
      </g>
      <rect x="266" y="142" width="90" height="48" rx="5" fill="#f2f7fe" />
      {/* question bubble */}
      <g>
        <path d="M96 92a20 20 0 0 1 20-20h44a20 20 0 0 1 20 20v34a20 20 0 0 1-20 20h-28l-16 16v-16h-0a20 20 0 0 1-20-20Z" fill="#ffffff" stroke="#dbe7f8" strokeWidth="2" />
        <text x="138" y="132" textAnchor="middle" fontSize="52" fontWeight="800" fill="#2563eb" fontFamily="inherit">?</text>
      </g>
      {/* FAQ bubble */}
      <g>
        <path d="M196 62a24 24 0 0 1 24-24h118a24 24 0 0 1 24 24v58a24 24 0 0 1-24 24h-70l-30 26v-26h-18a24 24 0 0 1-24-24Z" fill="#2563eb" />
        <text x="279" y="112" textAnchor="middle" fontSize="46" fontWeight="800" fill="#ffffff" fontFamily="inherit" letterSpacing="1">FAQ</text>
      </g>
      {/* little plant */}
      <g>
        <path d="M176 196h34l-4 24h-26Z" fill="#ffffff" stroke="#dbe7f8" strokeWidth="2" strokeLinejoin="round" />
        <path d="M193 196c0-14-8-20-18-22 2 12 8 18 18 22Zm0 0c0-16 8-24 20-26-1 14-8 22-20 26Z" fill="#22a35a" />
      </g>
    </svg>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches ? 0 : -1,
  );

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-hero">
          <div className="faq-hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dash" aria-hidden="true" /> FAQ
            </p>
            <h2 id="faq-heading">
              Questions,
              <br />
              <span className="faq-accent">answered</span> clearly
            </h2>
            <p className="faq-lede">
              Emanflow Digital is a Pakistan-based web studio founded by Syed Eman Ali Shah
              (CodeWithSyed786), helping small businesses build websites, WhatsApp AI agents and
              social media marketing solutions that create real impact.
            </p>
          </div>
          <FaqIllustration />
        </div>

        <div className="faq-trust">
          {trustItems.map((item) => (
            <div className="faq-trust-item" key={item.title}>
              <span className={`faq-trust-icon tone-${item.tone}`}>
                <UiIcon name={item.icon} size={22} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-box">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index + 1}`;
            const buttonId = `faq-button-${index + 1}`;
            return (
              <div className={`faq-row${open ? " is-open" : ""}`} key={faq.question}>
                <h3 className="faq-q">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-toggle"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span className="faq-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="faq-q-text">{faq.question}</span>
                    {/* Plus icon drawn with two CSS bars; the vertical bar
                        rotates flat when open, so it becomes a minus. */}
                    <span className="faq-sign" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  aria-hidden={!open}
                >
                  <div className="faq-panel-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq-cta">
          <div className="faq-cta-copy">
            <span className="faq-cta-icon">
              <UiIcon name="help" size={30} />
            </span>
            <div>
              <h3>
                Still have a <span className="faq-accent">question?</span>
              </h3>
              <p>We're happy to help. Send us a message and we'll get back to you as soon as possible.</p>
            </div>
          </div>
          <div className="faq-cta-actions">
            <a
              className="faq-cta-wa"
              href={`${profile.whatsappUrl}?text=${encodeURIComponent("Assalam o Alaikum Syed Eman! I have a question about your services.")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon label="WhatsApp" size={30} />
              <span>
                <strong>Chat on WhatsApp</strong>
                <small>Get quick reply</small>
              </span>
              <span className="faq-cta-arrow">
                <UiIcon name="arrow-right" size={18} />
              </span>
            </a>
            <a className="faq-cta-mail" href={`mailto:${profile.email}`}>
              <span className="faq-cta-mail-icon">
                <UiIcon name="mail" size={26} />
              </span>
              <span>
                <strong>Email Us</strong>
                <small>{profile.email}</small>
              </span>
              <span className="faq-cta-arrow light">
                <UiIcon name="arrow-right" size={18} />
              </span>
            </a>
          </div>
        </div>

        <p className="faq-based">
          <UiIcon name="shield" size={16} /> Based in Jhelum, Pakistan — clear scope, honest prices
        </p>
      </div>
    </section>
  );
}
