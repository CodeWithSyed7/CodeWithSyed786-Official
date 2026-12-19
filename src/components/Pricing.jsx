import { useState } from "react";
import { paymentSteps, pricingFaqs, pricingGroups } from "../data/pricing";
import { profile } from "../data/content";
import Reveal from "./Reveal";
import { UiIcon } from "./icons";
import "./pricing.css";

/**
 * Pricing for Emanflow Digital (reference redesign 2026-12-20).
 * Every button works. WhatsApp opens with the package name ready.
 * Prices live in src/data/pricing.js so they are easy to edit.
 */
function priceLine(pkg) {
  if (pkg.period.startsWith("/")) return `${pkg.price}${pkg.period.replace(" ", "")}`;
  if (pkg.period.startsWith("setup")) return `Setup ${pkg.price} + ${pkg.period.slice(8)}`;
  if (pkg.period.includes("+")) return `${pkg.price} ${pkg.period}`;
  return pkg.price;
}

function orderText(pkg) {
  return `Assalam o Alaikum. Mujhe ${pkg.waLabel} package chahiye. Price ${priceLine(pkg)}. Details bata dein.`;
}

function whatsappLink(pkg) {
  return `${profile.whatsappUrl}?text=${encodeURIComponent(orderText(pkg))}`;
}

function emailLink(group, pkg) {
  const subject = `Order: ${group.label} ${pkg.name} package`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(orderText(pkg))}`;
}

const BENEFITS = [
  { icon: "phone", title: "Fast on mobile", text: "Your site will open fast on any phone." },
  { icon: "chat", title: "Orders come to you", text: "Orders reach your WhatsApp and email." },
  { icon: "pin", title: "On Google Maps", text: "Customers can find your shop easily." },
  { icon: "shield", title: "Safe website", text: "Padlock security and spam protection." },
];

const CARD_ICONS = ["rocket", "layout", "sparkles", "shield"];

export default function Pricing() {
  const [active, setActive] = useState(pricingGroups[0].id);
  const repairGroup = pricingGroups.find((group) => group.id === "repair");
  const bundle = repairGroup.packages.find((pkg) => pkg.wide);

  const showBundle = () => {
    setActive("repair");
    requestAnimationFrame(() => {
      document
        .getElementById("pricing-bundle-card")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <Reveal>
          <div className="pricing-head">
            <p className="pricing-eyebrow">
              <span aria-hidden="true" /> Pricing
            </p>
            <h2 id="pricing-heading">
              Clear prices. <span className="pricing-accent">No surprises.</span>
            </h2>
            <p>
              Website development, WhatsApp AI agents and social media marketing in Pakistan.
              <br />
              Start small. Check our work first. Then grow with us.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ul className="pricing-benefits">
            {BENEFITS.map((item) => (
              <li key={item.title}>
                <span className="pricing-benefit-icon">
                  <UiIcon name={item.icon} size={20} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="pricing-offer" role="note">
            <span className="pricing-offer-icon" aria-hidden="true">
              <UiIcon name="shield" size={22} />
            </span>
            <div className="pricing-offer-text">
              <strong>Special offer. Dukaan Launch Bundle.</strong>
              <span>
                Starter website plus WhatsApp agent for PKR 11,999 and PKR 999 / month.
                Customers find your shop on Google. They get replies at night too.
              </span>
            </div>
            <span className="pricing-offer-actions">
              <a href={whatsappLink(bundle)} target="_blank" rel="noopener noreferrer">
                Order this bundle on WhatsApp
              </a>
              <button type="button" onClick={showBundle}>
                See bundle details <span aria-hidden="true">→</span>
              </button>
            </span>
          </div>
        </Reveal>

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
              <UiIcon name={group.icon} size={18} />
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
                <Reveal key={pkg.name} delay={index * 70} className={pkg.wide ? "pricing-wide" : ""}>
                  <article
                    id={pkg.wide ? "pricing-bundle-card" : undefined}
                    className={`price-card${pkg.badge === "Recommended" ? " is-featured" : ""}${
                      index === 2 ? " is-premium" : ""
                    }${pkg.wide ? " is-wide" : ""}`}
                  >
                    {pkg.badge ? <span className="price-badge">{pkg.badge}</span> : null}
                    <div className="price-top">
                      <span className="price-icon" aria-hidden="true">
                        <UiIcon name={CARD_ICONS[index] || "check"} size={22} />
                      </span>
                      <div>
                        <h4>{pkg.name}</h4>
                        <p>{pkg.subtitle}</p>
                      </div>
                    </div>

                    <div className="price-amount">
                      <span className="price-special">{pkg.price}</span>
                      <span className="price-period">{pkg.period}</span>
                    </div>

                    <ul className="price-features">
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
                      className="price-order"
                      href={whatsappLink(pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${pkg.cta} on WhatsApp`}
                    >
                      {pkg.cta}
                    </a>
                    <span className="price-alt-links">
                      <a href={emailLink(group, pkg)}>Order by email</a>
                      <a href="#contact">Contact form</a>
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="pricing-note">
              <strong>Extra costs, clearly:</strong> {group.extra}
            </p>
            <p className="pricing-note">{group.note}</p>
          </div>
        ))}

        <Reveal>
          <div className="pricing-payment">
            <h3>How to pay</h3>
            <ol>
              {paymentSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="pricing-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal>
          <div className="pricing-faq">
            <h3>Pricing questions</h3>
            {pricingFaqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="pricing-final-cta">
            <div>
              <h3>Not sure which package?</h3>
              <p>Message us about your business. We will suggest the smallest package that fits.</p>
            </div>
            <span className="pricing-final-actions">
              <a
                className="pricing-cta-whatsapp"
                href={`${profile.whatsappUrl}?text=${encodeURIComponent(
                  "Assalam o Alaikum. Mujhe apne business ke liye sahi package chahiye. Guide kar dein.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to us now
              </a>
              <a className="pricing-cta-email" href={`mailto:${profile.email}`}>
                Email us
              </a>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
