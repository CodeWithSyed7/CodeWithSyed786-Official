# Website AI chatbot — setup guide (for Syed Eman)

The chat widget (bottom-right "Chat" button) already works with honest
built-in answers about your services, projects and contact details.
Adding ONE free API key upgrades it to real AI answers. The key stays
on Vercel's server — visitors never see it, and it is never in the code.

## Recommended: Groq (free, no card)

Groq is not "Grok" — Groq (with a q) is a fast AI inference company.
Its Free plan needs no payment method. Limits are more than enough for
a portfolio chatbot (check your exact limits in the console; free-plan
figures change over time).

1. Go to https://console.groq.com and sign up (email, Google or GitHub).
2. Open **API Keys** (https://console.groq.com/keys) → **Create API Key**.
   Name it e.g. `emanflow-website`. Copy the key immediately — it is
   shown only once. Do not send it to anyone in chat, including Muse.
3. Go to https://vercel.com → your project `codewithsyed786-official`
   → **Settings → Environment Variables**.
4. Add a variable:
   - Name: `GROQ_API_KEY`
   - Value: paste the key
   - Environment: **Production** (and Preview if you want it on previews)
5. Redeploy: **Deployments → ⋯ on the latest → Redeploy**
   (env vars only apply to new deployments).
6. Open your site, click **Chat**, ask "What services do you offer?"
   A natural AI answer means it works. If anything fails, the widget
   automatically falls back to the built-in answers — nothing breaks.

Optional: `GROQ_MODEL` env var to change the model
(default `openai/gpt-oss-20b`, a free-plan production model).

## Alternative: NVIDIA NIM

1. Sign in at https://build.nvidia.com (free NVIDIA Developer Program).
2. Open any model → **Get API Key / Generate API Key**, copy the key.
3. In Vercel add `NVIDIA_API_KEY` the same way as above, then redeploy.

Honest notes: NVIDIA's free endpoints are officially for prototyping,
not production, and sign-up/phone verification may not be available
from Pakistan — that is why Groq is the recommended first choice.
If both keys are set, Groq is tried first, NVIDIA second.

## Safety rules (already built in)

- Key only in Vercel env vars — never in GitHub, code, or chat.
- The bot answers only about Emanflow Digital / your services and
  projects, never invents prices or clients, and hands off to WhatsApp.
- Rate limit: 12 messages/minute per visitor; input length capped.
- If the free quota runs out, visitors still get built-in answers.
