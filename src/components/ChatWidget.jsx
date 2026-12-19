import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";

/**
 * Website chatbot widget (bottom-right).
 * Visitors type a question; it is sent to /api/chat (serverless), so no
 * API key ever exists in the browser. Works with built-in honest answers
 * even before a free AI key is added in Vercel — see docs/AI-CHATBOT-SETUP.md.
 * To edit the greeting or quick questions, change the two lists below.
 */
const GREETING =
  "Assalam-o-Alaikum! I am the Emanflow Digital assistant. Ask me about Syed Eman's services, projects, or how to get a website made.";
const QUICK_QUESTIONS = [
  "What services do you offer?",
  "How much does a website cost?",
  "Show me your projects",
  "How do I contact Syed Eman?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ role: "assistant", content: GREETING }]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, open]);

  async function send(text) {
    const question = (text ?? input).trim().slice(0, 600);
    if (!question || busy) return;
    setInput("");
    const next = [...messages, { role: "user", content: question }];
    setMessages(next);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((m) => m.content !== GREETING).slice(-8),
        }),
      });
      const data = await res.json().catch(() => null);
      const reply =
        data?.reply ||
        "Sorry, I could not answer just now. Please message Syed Eman on WhatsApp using the button below.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, the connection failed. Please message Syed Eman on WhatsApp using the button below.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  const whatsappHref = `${profile.whatsappUrl}?text=${encodeURIComponent(
    "Assalam-o-Alaikum Syed Eman, I visited your Emanflow Digital website and I want to discuss a project.",
  )}`;

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" aria-label="Chat with Emanflow Digital assistant">
          <header className="chat-head">
            <div>
              <strong>Emanflow Digital assistant</strong>
              <span>Ask about services &amp; projects</span>
            </div>
            <button
              type="button"
              className="chat-close"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>

          <div className="chat-messages" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`chat-bubble chat-${m.role}`}>
                {m.content}
              </p>
            ))}
            {busy && <p className="chat-bubble chat-assistant chat-typing">Typing…</p>}
          </div>

          {messages.length <= 1 && (
            <div className="chat-quick">
              {QUICK_QUESTIONS.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} disabled={busy}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              Type your question
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              maxLength={600}
              placeholder="Type your question…"
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>

          <a className="chat-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
            Continue on WhatsApp
          </a>
          <p className="chat-note">Answers are about this website only. For prices, WhatsApp is best.</p>
        </section>
      )}

      <button
        type="button"
        className="chat-toggle"
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat — ask about Emanflow Digital"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "×" : "Chat"}
      </button>
    </div>
  );
}
