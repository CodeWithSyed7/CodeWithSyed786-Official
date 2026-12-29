import { profile } from "../data/content";

/**
 * Simple, honest Privacy Policy and Terms pages (MASTER PRD).
 * No invented legal claims: only what this site actually does.
 */
export default function Legal({ page }) {
  const isPrivacy = page === "privacy";
  return (
    <section className="section legal" aria-labelledby="legal-heading">
      <div className="container legal-inner">
        <p className="eyebrow">
          <span className="eyebrow-dash" aria-hidden="true" />
          Emanflow Digital
        </p>
        <h1 id="legal-heading">{isPrivacy ? "Privacy Policy" : "Terms & Conditions"}</h1>
        {isPrivacy ? (
          <>
            <p>
              This website is the portfolio of {profile.name} ({profile.brand}),
              founder of Emanflow Digital, based in Pakistan.
            </p>
            <h2>What we collect</h2>
            <p>
              Only what you send us: your name, email, project details and
              message from the contact form, or your WhatsApp message if you
              contact us there. This site does not sell your information and
              does not ask for payment details on the website.
            </p>
            <h2>How it is used</h2>
            <p>
              Your message is used only to reply to you and discuss your
              project. Contact form messages are delivered to our email
              through Resend, an email delivery service, via our own secure contact endpoint.
            </p>
            <h2>Your choices</h2>
            <p>
              You can ask us to delete your message at any time by emailing{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          </>
        ) : (
          <>
            <p>
              These terms describe how Emanflow Digital works with customers.
              The exact scope and price of your project are always agreed in
              writing before work starts.
            </p>
            <h2>Prices and payment</h2>
            <p>
              Prices on this site are launch prices in Pakistani rupees. Half
              is paid to start and the rest when the work is live. The payment
              number is shared on message after we agree the scope.
            </p>
            <h2>Ownership</h2>
            <p>
              Domain and hosting stay in your own name and email at actual
              cost. Your website content belongs to you.
            </p>
            <h2>Revisions and support</h2>
            <p>
              Each package lists its free revisions for small changes after
              delivery. Bigger changes and extra pages are quoted before work
              starts. Ongoing care is available through the Care Plan.
            </p>
            <h2>Honest limits</h2>
            <p>
              We promise the work listed in your package, delivered on the
              agreed timeline. We never guarantee sales, followers or search
              rankings, because no one honestly can.
            </p>
          </>
        )}
        <p>
          <a className="btn btn-secondary" href="#explore">
            Back to home
          </a>
        </p>
      </div>
    </section>
  );
}
