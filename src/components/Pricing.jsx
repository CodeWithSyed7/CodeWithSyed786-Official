import { useState } from "react";
import { paymentSteps, pricingGroups } from "../data/pricing";
import { profile } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";
import "./pricing.css";

/**
 * Pricing — Emanflow Digital launch packages (Version 4).
 * Simple, easy English. Long cards: plan name and price first,
 * then the full feature list. Bigger plan, more features,
 * so the difference is clear in one look.
 * Prices live in src/data/pricing.js so they are easy to edit.
 */
function orderLink(group, pkg) {
  const text = `Assalam o Alaikum, I want the Emanflow Digital "${pkg.name}" package (${group.heading}) at ${pkg.price}. My business details are:`;
  return `${profile.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export default function Pricing() {
  const [active, setActive] = useState(pricingGroups[0].id);

  return (
    <section className="section" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <SectionHead
          eyebrow="Pricing"
          title={
            <>
              Clear Prices, <span className="accent">No Hidden Charges</span>
            </>
          }
          lede="Start small and check our work first. Every plan shows exactly what you get, what it costs, and how to order. Free revision means small changes after delivery, like text, photo or colour fixes."
          headingId="pricing-heading"
        />

        <div className="pricing-offer" role="note">
          <strong>This week's special offer: Dukaan Launch Bundle</strong>
          <span>
            Starter website + WhatsApp Starter agent together for PKR 11,999 + PKR 999/month.
            Your shop on Google, and instant replies for customers, day and night.
          </span>
          <a href="#contact">Ask about this offer</a>
        </div>

        <div className="pricing-tabs" role="tablist" aria-label="Package categories">
          {pricingGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={active === group.id}
              className={`pricing-tab${active === group.id ? " is-active" : ""}`}
              onClick={() => setActive(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        {pricingGroups.map((group) => (
          <div key={group.id} hidden={active !== group.id}>
            <h3 className="pricing-group-title">{group.heading}</h3>
            <div className="pricing-grid">
              {group.packages.map((pkg, index) => (
                <Reveal key={pkg.name} delay={index * 70}>
                  <article className={`price-card${pkg.badge ? " is-featured" : ""}`}>
                    <div className="price-top">
                      <h4>{pkg.name}</h4>
                      {pkg.badge ? <span className="status-pill">{pkg.badge}</span> : null}
                    </div>

                    <div className="price-amount">
                      <span className="price-special">{pkg.price}</span>
                      <span className="price-period">{pkg.period}</span>
                    </div>

                    <ul className="service-includes price-features">
                      {pkg.includes.map((item) => (
                        <li key={item}>
                          <span className="check-badge" aria-hidden="true">
                            <UiIcon name="check" size={11} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      className="btn btn-whatsapp price-order"
                      href={orderLink(group, pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Order on WhatsApp
                    </a>
                    <a className="price-contact-link" href="#contact">
                      Or send the contact form
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="pricing-note">{group.note}</p>
          </div>
        ))}

        <div className="pricing-payment">
          <h3>How payment works</h3>
          <ol>
            {paymentSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
