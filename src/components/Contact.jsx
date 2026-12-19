import { useState } from "react";
import { profile, socials } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { SocialIcon, UiIcon } from "./icons";

/**
 * Contact split layout: details and socials on the left, a real form
 * on the right. There is no form backend, so submitting composes the
 * message and opens WhatsApp (or the visitor's email app) with it
 * prefilled — the visitor still presses send there. The form says
 * exactly that; it never pretends to have sent anything itself.
 */

const initialValues = { name: "", email: "", subject: "", message: "", projectType: "Website Development", budget: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please add a valid email address.";
  }
  if (values.name.trim().length > 80) errors.name = "Please keep your name under 80 characters.";
  if (values.email.trim().length > 120) errors.email = "Please keep your email under 120 characters.";
  if (values.subject.trim().length > 120) errors.subject = "Please keep the subject under 120 characters.";
  if (values.message.trim().length > 2000) errors.message = "Please keep your message under 2,000 characters.";
  if (values.message.trim().length < 10) {
    errors.message = "Please write a little more (at least 10 characters).";
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [honey, setHoney] = useState("");
  const [cooldownUntil, setCooldownUntil] = useState(0);

  const setField = (field) => (event) => {
    setValues((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatus("");
  };

  const composeText = () => {
    const subject = values.subject.trim() || "Project enquiry — CodeWithSyed786 portfolio";
    return {
      subject,
      body: [
        `Hi Syed Eman, I'm ${values.name.trim()}.`,
        `Project type: ${values.projectType}${values.budget.trim() ? ` · Budget: ${values.budget.trim()}` : ""}`,
        "",
        values.message.trim(),
        "",
        `You can reply to me at ${values.email.trim()}.`,
      ].join("\n"),
    };
  };

  const submit = (channel) => async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("");
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const { subject, body } = composeText();
    if (channel === "whatsapp") {
      const text = encodeURIComponent(`${subject}\n\n${body}`);
      window.open(`${profile.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
      setStatus("WhatsApp should now be open with your message ready — just press send there.");
      return;
    }
    // Direct email via FormSubmit (free, no secret key in code).
    if (Date.now() < cooldownUntil) {
      setStatus("Please wait a few seconds before sending another message.");
      return;
    }
    setCooldownUntil(Date.now() + 30000);
    setSending(true);
    setStatus("Sending your message…");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _subject: subject,
          message: body,
          _honey: honey,
          _captcha: "false",
          _template: "table",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === "true" || data.success === true)) {
        setStatus("Message sent — thank you! Syed Eman will reply to your email.");
        setValues(initialValues);
      } else {
        setStatus("Sending failed — please use the WhatsApp button instead, it works instantly.");
      }
    } catch {
      setStatus("Sending failed — please use the WhatsApp button instead, it works instantly.");
    } finally {
      setSending(false);
    }
  };

  const maxLengths = { name: 80, email: 120, subject: 120, message: 2000, budget: 60 };
  const fieldProps = (field) => ({
    id: `contact-${field}`,
    maxLength: maxLengths[field],
    name: field,
    value: values[field],
    onChange: setField(field),
    "aria-invalid": errors[field] ? "true" : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  return (
    <section className="section section-alt" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHead
          eyebrow="Contact Me"
          title={
            <>
              Let&rsquo;s Get in <span className="accent">Touch</span>
            </>
          }
          headingId="contact-heading"
        />

        <div className="contact-grid">
          <Reveal variant="left">
            <div className="contact-intro">
              <p>
                Have a project, idea or just want to say hi? Feel free to reach
                out — tell me what you need, what it should do, and any
                timeline, and I&rsquo;ll reply honestly about whether I can
                help and how I&rsquo;d approach it.
              </p>

              <a className="btn btn-primary whatsapp-cta" href={`${profile.whatsappUrl}?text=${encodeURIComponent("Assalam o Alaikum Syed Eman! I saw your portfolio and I want to discuss a project.")}`} target="_blank" rel="noopener noreferrer">
                <SocialIcon label="WhatsApp" size={20} /> Chat on WhatsApp — fast reply
              </a>
              <ul className="contact-cards">
                <li>
                  <a href={`mailto:${profile.email}`}>
                    <span className="contact-card-icon" aria-hidden="true">
                      <UiIcon name="mail" size={19} />
                    </span>
                    <span>
                      <span className="contact-card-label">Email</span>
                      <span className="contact-card-value">{profile.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <span className="contact-card-icon" aria-hidden="true">
                      <SocialIcon label="WhatsApp" size={19} />
                    </span>
                    <span>
                      <span className="contact-card-label">WhatsApp</span>
                      <span className="contact-card-value">Message on WhatsApp</span>
                    </span>
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <div className="contact-card-static">
                    <span className="contact-card-icon" aria-hidden="true">
                      <UiIcon name="pin" size={19} />
                    </span>
                    <span>
                      <span className="contact-card-label">Location</span>
                      <span className="contact-card-value">{profile.location}</span>
                    </span>
                  </div>
                </li>
              </ul>

              <ul className="social-row" aria-label="Social profiles">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — ${social.handle} (opens in a new tab)`}
                      title={`${social.label} · ${social.handle}`}
                    >
                      <SocialIcon label={social.label} size={19} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <form className="contact-form" onSubmit={submit("email")} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps("name")} />
                {errors.name ? (
                  <p className="form-error" id="contact-name-error" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps("email")} />
                {errors.email ? (
                  <p className="form-error" id="contact-email-error" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">
                  Subject <span className="form-optional">(optional)</span>
                </label>
                <input type="text" placeholder="What is this about?" {...fieldProps("subject")} />
              </div>

              <div className="form-field">
                <label htmlFor="contact-projectType">Project Type</label>
                <select id="contact-projectType" name="projectType" value={values.projectType} onChange={setField("projectType")}>
                  <option>Website Development</option>
                  <option>WhatsApp AI Agent</option>
                  <option>Social Media Marketing</option>
                  <option>Website Repairing</option>
                  <option>Something else</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-budget">
                  Budget <span className="form-optional">(optional)</span>
                </label>
                <input type="text" placeholder="For example PKR 15,000" {...fieldProps("budget")} />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea rows={5} placeholder="Tell me about your project or idea…" {...fieldProps("message")} />
                {errors.message ? (
                  <p className="form-error" id="contact-message-error" role="alert">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <input type="text" name="_honey" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={sending}>
                  {sending ? "Sending…" : "Send Message"}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={submit("whatsapp")}>
                  Send via WhatsApp
                </button>
              </div>
              <p className="form-note">
                Your message goes straight to Syed Eman&rsquo;s email and is
                used only to reply to you. See the{" "}
                <a href="#privacy">Privacy Policy</a>. Prefer chat? Use the
                WhatsApp button.
              </p>
              {status ? (
                <p className="form-success" role="status">
                  {status}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
