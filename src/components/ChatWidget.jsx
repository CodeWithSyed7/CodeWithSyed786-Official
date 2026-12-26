import { profile } from "../data/content";
import { SocialIcon } from "./icons";
import "./whatsapp-float.css";

/**
 * Floating WhatsApp button on the right side, vertically centred so it
 * stays clearly visible and is never hidden behind the bottom bar.
 * Uses the real WhatsApp SVG mark and opens the existing WhatsApp link
 * with "WEBSITE" prefilled — the visitor still presses send in WhatsApp.
 */
export default function ChatWidget() {
  const whatsappHref = `${profile.whatsappUrl}?text=${encodeURIComponent("WEBSITE")}`;
  return (
    <div className="chat-widget whatsapp-widget">
      <a
        className="chat-toggle whatsapp-float"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
      >
        <span className="whatsapp-float__icon" aria-hidden="true">
          <SocialIcon label="WhatsApp" size={27} />
        </span>
        <span className="whatsapp-float__label">WhatsApp</span>
      </a>
    </div>
  );
}
