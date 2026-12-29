import { useEffect, useRef, useState } from "react";
import { profile, socials } from "../data/content";
import Reveal from "./Reveal";
import { SocialIcon, UiIcon } from "./icons";
import "./contact.css";

/**
 * Contact section (reference redesign 2026-12-20): details and
 * socials on the left, a real form on the right. "Send Message"
 * posts to our own /api/contact endpoint (Resend server-side, no
 * secret key in code) and success is shown only after the email
 * provider accepts the message. "Send via WhatsApp"
 * opens WhatsApp with the entered details prefilled — the visitor
 * still presses send there.
 */

const initialValues = { name: "", email: "", subject: "", message: "", projectType: "Website Development", budget: "" };
const projectTypes = [
  "Website Development",
  "Social Media Marketing",
  "Website Repairing",
  "Other",
];
const followSocials = socials.filter((s) =>
  ["GitHub", "LinkedIn", "Facebook", "Instagram", "YouTube"].includes(s.label)
);

const trustItems = [
  { icon: "shield", tone: "blue", title: "Quick Response", text: "I usually reply within minutes on chat." },
  { icon: "lock", tone: "green", title: "Your Privacy", text: "Your details are safe and never shared." },
  { icon: "chat", tone: "purple", title: "Clear Communication", text: "Honest answers and clear project planning." },
  { icon: "rocket", tone: "orange", title: "Focused on Results", text: "Solutions that help your business grow." },
];

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 3 10.5 13.5" />
      <path d="M21 3 14 21l-3.5-7.5L3 10z" />
    </svg>
  );
}

function Chevron() {
  return (
    <span className="ct-chevron" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 5 7 7-7 7" />
      </svg>
    </span>
  );
}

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
  if (values.budget.trim().length > 60) errors.budget = "Please keep the budget under 60 characters.";
  if (!projectTypes.includes(values.projectType)) errors.projectType = "Please choose a project type.";
  if (values.message.trim().length < 10) {
    errors.message = "Please write a little more (at least 10 characters).";
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { kind: "ok" | "error" | "info", text }
  const [sending, setSending] = useState(false);
  const [honey, setHoney] = useState("");
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const turnstileRef = useRef(null);
  const turnstileWidgetRef = useRef(null);
  const attemptRef = useRef({ fingerprint: "", key: "" });

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return undefined;
    let cancelled = false;
    const renderWidget = () => {
      if (cancelled || !window.turnstile || turnstileWidgetRef.current !== null) return;
      turnstileWidgetRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };
    if (window.turnstile) {
      renderWidget();
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    }
    return () => { cancelled = true; };
  }, [turnstileSiteKey]);

  const resetTurnstile = () => {
    setTurnstileToken("");
    if (window.turnstile && turnstileWidgetRef.current !== null) {
      window.turnstile.reset(turnstileWidgetRef.current);
    }
  };

  const setField = (field) => (event) => {
    setValues((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatus(null);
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
      setStatus(null);
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const { subject, body } = composeText();
    if (channel === "whatsapp") {
      const text = encodeURIComponent(`${subject}\n\n${body}`);
      window.open(`${profile.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
      setStatus({ kind: "info", text: "WhatsApp should now be open with your message ready — just press send there." });
      return;
    }
    // Direct email via our own /api/contact endpoint (Resend server-side).
    if (Date.now() < cooldownUntil) {
      setStatus({ kind: "error", text: "Please wait a few seconds before sending another message." });
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setStatus({ kind: "error", text: "Please complete the verification check, then send again. Your text is still here." });
      return;
    }
    const fingerprint = JSON.stringify(values);
    if (attemptRef.current.fingerprint !== fingerprint || !attemptRef.current.key) {
      attemptRef.current = {
        fingerprint,
        key: window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };
    }
    setSending(true);
    setStatus({ kind: "info", text: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "Idempotency-Key": attemptRef.current.key,
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          projectType: values.projectType,
          budget: values.budget.trim(),
          message: values.message.trim(),
          honeypot: honey,
          turnstileToken,
          idempotencyKey: attemptRef.current.key,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok === true) {
        setStatus({ kind: "ok", text: "Your message has been sent successfully. Thank you for reaching out!" });
        setValues(initialValues);
        setHoney("");
        attemptRef.current = { fingerprint: "", key: "" };
        setCooldownUntil(Date.now() + 30000);
      } else {
        setStatus({ kind: "error", text: "Sending failed — your text is still here. Please try again, or use the WhatsApp button instead." });
      }
    } catch {
      setStatus({ kind: "error", text: "Sending failed — your text is still here. Please try again, or use the WhatsApp button instead." });
    } finally {
      setSending(false);
      if (turnstileSiteKey) resetTurnstile();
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

  const fieldError = (field) =>
    errors[field] ? (
      <p className="ct-error" id={`contact-${field}-error`} role="alert">
        {errors[field]}
      </p>
    ) : null;

  const whatsappChatUrl = `${profile.whatsappUrl}?text=${encodeURIComponent("Hello Syed Eman! I saw your portfolio and I want to discuss a project.")}`;

  return (
    <section className="section ct" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="ct-grid">
          <Reveal variant="left">
            <div className="ct-left">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dash" aria-hidden="true" /> Contact Me
              </p>
              <h2 id="contact-heading" className="ct-heading">
                Let&rsquo;s Get in{" "}
                <span className="ct-accent">
                  Touch
                  <svg className="ct-squiggle" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 8 C 30 2, 55 11, 82 6 S 112 4, 117 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
              <p className="ct-lede">
                Have a project, idea or just want to say hi? Tell me what you
                need, what&rsquo;s in mind, and your timeline. I&rsquo;ll
                reply honestly about whether I can help and how I&rsquo;d
                approach it.
              </p>

              <a className="ct-wa-primary" href={whatsappChatUrl} target="_blank" rel="noopener noreferrer">
                <span className="ct-card-icon ct-icon-on-blue" aria-hidden="true">
                  <SocialIcon label="WhatsApp" size={21} />
                </span>
                <span className="ct-card-text">
                  <strong>Chat on WhatsApp</strong>
                  <small>Fast reply · Usually within minutes</small>
                </span>
                <Chevron />
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>

              <ul className="ct-cards">
                <li>
                  <a href={`mailto:${profile.email}`}>
                    <span className="ct-card-icon tone-blue" aria-hidden="true">
                      <UiIcon name="mail" size={20} />
                    </span>
                    <span className="ct-card-text">
                      <strong>Email</strong>
                      <small>{profile.email}</small>
                    </span>
                    <Chevron />
                  </a>
                </li>
                <li>
                  <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <span className="ct-card-icon tone-green" aria-hidden="true">
                      <SocialIcon label="WhatsApp" size={20} />
                    </span>
                    <span className="ct-card-text">
                      <strong>WhatsApp</strong>
                      <small>Message on WhatsApp</small>
                    </span>
                    <Chevron />
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <div className="ct-card-static">
                    <span className="ct-card-icon tone-blue" aria-hidden="true">
                      <UiIcon name="pin" size={20} />
                    </span>
                    <span className="ct-card-text">
                      <strong>Location</strong>
                      <small>Jhelum, Pakistan</small>
                    </span>
                  </div>
                </li>
              </ul>

              <p className="ct-follow-label">Follow me</p>
              <ul className="ct-socials" aria-label="Social profiles">
                {followSocials.map((social) => (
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
            <form className="ct-form" onSubmit={submit("email")} noValidate>
              <div className="ct-field">
                <label htmlFor="contact-name">Your Name</label>
                <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps("name")} />
                {fieldError("name")}
              </div>

              <div className="ct-field">
                <label htmlFor="contact-email">Your Email</label>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps("email")} />
                {fieldError("email")}
              </div>

              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="contact-subject">
                    Subject <span className="ct-optional">(optional)</span>
                  </label>
                  <input type="text" placeholder="What is this about?" {...fieldProps("subject")} />
                  {fieldError("subject")}
                </div>
                <div className="ct-field">
                  <label htmlFor="contact-projectType">Project Type</label>
                  <select id="contact-projectType" name="projectType" value={values.projectType} onChange={setField("projectType")}>
                    {projectTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="contact-budget">
                  Budget <span className="ct-optional">(optional)</span>
                </label>
                <input type="text" placeholder="For example PKR 15,000" {...fieldProps("budget")} />
                {fieldError("budget")}
              </div>

              <div className="ct-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea rows={5} placeholder="Tell me about your project or idea…" {...fieldProps("message")} />
                {fieldError("message")}
              </div>

              {turnstileSiteKey ? <div ref={turnstileRef} className="ct-turnstile" /> : null}

              <input type="text" name="_honey" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />

              <div className="ct-actions">
                <button type="submit" className="ct-btn-primary" disabled={sending} aria-busy={sending || undefined}>
                  {sending ? "Sending…" : "Send Message"}
                  {sending ? <span className="ct-spinner" aria-hidden="true" /> : <SendIcon />}
                </button>
                <button type="button" className="ct-btn-whatsapp" onClick={submit("whatsapp")}>
                  <span className="ct-wa-green" aria-hidden="true">
                    <SocialIcon label="WhatsApp" size={19} />
                  </span>
                  Send via WhatsApp
                </button>
              </div>

              <p className="ct-note">
                Your message goes straight to Syed Eman&rsquo;s email and is
                used only to reply to you. See the{" "}
                <a href="#privacy">Privacy Policy</a>. Prefer chat? Use the
                WhatsApp button.
              </p>
              {status ? (
                <p className={`ct-status ct-status-${status.kind}`} role="status" aria-live="polite">
                  {status.text}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>

        <Reveal>
          <ul className="ct-trust">
            {trustItems.map((item) => (
              <li key={item.title} className="ct-trust-item">
                <span className={`ct-trust-icon tone-${item.tone}`} aria-hidden="true">
                  {item.icon === "lock" ? <LockIcon /> : <UiIcon name={item.icon} size={20} />}
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
