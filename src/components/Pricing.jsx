import { useState } from "react";
import { paymentSteps, pricingGroups } from "../data/pricing";
import { profile } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";
import "./pricing.css";

/**
 * Pricing for Emanflow Digital.
 * Every button works. WhatsApp opens with the package name ready.
 * Email opens with the package name in the subject.
 * Prices live in src/data/pricing.js so they are easy to edit.
 */
function orderText(group, pkg) {
  return `Assalam o Alaikum. I want the Emanflow Digital ${group.label} package "${pkg.name}" at ${pkg.price}. My business details are:`;
}

function whatsappLink(group, pkg) {
  return `${profile.whatsappUrl}?text=${encodeURIComponent(orderText(group, pkg))}`;
}

function emailLink(group, pkg) {
  const subject = `Order: ${group.label} ${pkg.name} package`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(orderText(group, pkg))}`;
}

export default function Pricing() {
  const [active, setActive] = useState(pricingGroups[0].id);
  const bundleGroup = pricingGroups.find((group) => group.id === "repair");
  const bundle = bundleGroup.packages.find((pkg) => pkg.name.startsWith("Bundle"));

  return (
    <section className="section" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <SectionHead
          eyebrow="Pricing"
          title={
            <>
              Clear prices. <span className="accent">No surprises.</span>
            </>
          }
          lede="Website development and WhatsApp AI agents and social media marketing in Pakistan. Start small. Check our work first. Then grow with us."
          headingId="pricing-heading"
        />

        <div className="pricing-offer" role="note">
          <strong>Special offer. Dukaan Launch Bundle.</strong>
          <span>
            Starter website plus WhatsApp agent for PKR 11,999 and PKR 999 a month. Customers find
            your shop on Google. They get replies at night too.
          </span>
          <span className="pricing-offer-actions">
            <a href={whatsappLink(bundleGroup, bundle)} target="_blank" rel="noopener noreferrer">
              Order this bundle on WhatsApp
            </a>
            <button type="button" onClick={() => setActive("repair")}>
              See bundle details
            </button>
          </span>
        </div>

        <div className="pricing-tabs" role="tablist" aria-label="Package categories">
          {pricingGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              id={`pricing-tab-${group.id}`}
              aria-controls={`pricing-panel-${group.id}`}
              aria-selected={active === group.id}
              className={`pricing-tab${active === group.id ? " is-active" : ""}`}
              onClick={() => setActive(group.id)}
              onKeyDown={(event) => {
                const ids = pricingGroups.map((item) => item.id);
                const index = ids.indexOf(group.id);
                let next = null;
                if (event.key === "ArrowRight") next = ids[(index + 1) % ids.length];
                if (event.key === "ArrowLeft") next = ids[(index - 1 + ids.length) % ids.length];
                if (next) {
                  event.preventDefault();
                  setActive(next);
                  document.getElementById(`pricing-tab-${next}`)?.focus();
                }
              }}
            >
              {group.label}
            </button>
          ))}
        </div>

        {pricingGroups.map((group) => (
          <div
            key={group.id}
            role="tabpanel"
            id={`pricing-panel-${group.id}`}
            aria-labelledby={`pricing-tab-${group.id}`}
            hidden={active !== group.id}
          >
            <h3 className="pricing-group-title">{group.heading}</h3>
            <p className="pricing-group-sub">{group.sub}</p>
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
                      href={whatsappLink(group, pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order the ${group.label} ${pkg.name} package on WhatsApp`}
                    >
                      Order on WhatsApp
                    </a>
                    <a
                      className="price-contact-link"
                      href={emailLink(group, pkg)}
                      aria-label={`Order the ${group.label} ${pkg.name} package by email`}
                    >
                      Order by email instead
                    </a>
                    <a className="price-contact-link" href="#contact">
                      Or use the contact form
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="pricing-note">{group.note}</p>
            <p className="pricing-note pricing-extra">
              <strong>Not included / extra costs:</strong> {group.extra}
            </p>
          </div>
        ))}

        <div className="pricing-payment">
          <h3>How to pay</h3>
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
