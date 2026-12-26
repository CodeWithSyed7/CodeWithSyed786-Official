# Website chatbot — removed

The website chatbot and its "Chat" button were removed. The floating
button in the same place now opens WhatsApp with "WEBSITE" prefilled,
using the existing WhatsApp link from `src/data/content.js`.

No AI key is needed for the website. `api/chat.js` only returns a
"moved to WhatsApp" message for old cached pages.
