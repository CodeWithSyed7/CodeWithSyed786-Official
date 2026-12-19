import { useState } from "react";
import { pricingGroups, pricingNote, profile } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";

/**
 * Pricing — problem first, then the solution, then the price.
 * Prices live in src/data/content.js (pricingGroups) so they are easy
 * to edit. Special offer is for the first 5 customers only; when the
 * slots finish, remove the special prices there.
 */
function orderLink(group, pkg) {
  const text = `Assalam o Alaikum Syed Eman bhai, mujhe Emanflow Digital ka "${pkg.name}" package (${group.heading}) chahiye. Special offer price: ${pkg.special}. Meri dukaan/business ki detail ye hai:`;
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
              Saaf Prices, <span className="accent">Koi Chhupa Kharcha Nahi</span>
            </>
          }
          lede="Har package pehle aap ka masla, phir us ka hal, phir price. Special offer pehle 5 customers ke liye hai — pehle month repairing aur support bhi free."
          headingId="pricing-heading"
        />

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

                    <p className="price-problem">
                      <span>Masla</span>
                      {pkg.problem}
                    </p>
                    <p className="price-solution">
                      <span>Hal</span>
                      {pkg.solution}
                    </p>

                    <ul className="service-includes">
                      {pkg.includes.map((item) => (
                        <li key={item}>
                          <span className="check-badge" aria-hidden="true">
                            <UiIcon name="check" size={11} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="price-amount">
                      <span className="price-normal">{pkg.normal}</span>
                      <span className="price-special">{pkg.special}</span>
                      <span className="price-period">{pkg.period} · special offer, pehle 5 customers</span>
                    </div>

                    <a
                      className="btn btn-whatsapp price-order"
                      href={orderLink(group, pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp par order karein
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        <p className="pricing-note">{pricingNote}</p>
        <p className="pricing-note">
          WhatsApp agent par Meta ki per-message fees aur social media par ad budget alag hai,
          asal kharche par — pehle din saaf bata diya jata hai. Payment: 50% advance, baqi kaam
          live hone par.
        </p>
      </div>
    </section>
  );
}
