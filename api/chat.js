/**
 * Retired: the website chatbot was removed. Visitors use the
 * floating WhatsApp button instead. This endpoint stays only so
 * old cached pages get a clean answer instead of an error page.
 */
export default function handler(req, res) {
  res.status(410).json({
    reply:
      "This chat has moved to WhatsApp. Please use the WhatsApp button on the website.",
  });
}
