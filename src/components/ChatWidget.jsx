import { profile } from "../data/content";

/**
 * Floating WhatsApp button (bottom-right), same place the old chat
 * button sat. Opens the existing WhatsApp link with "WEBSITE"
 * prefilled — the visitor still presses send in WhatsApp.
 */
export default function ChatWidget() {
  const whatsappHref = `${profile.whatsappUrl}?text=${encodeURIComponent("WEBSITE")}`;
  return (
    <div className="chat-widget">
      <a
        className="chat-toggle whatsapp-float"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
      >
        WhatsApp
      </a>
    </div>
  );
}
