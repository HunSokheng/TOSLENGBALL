# Club AI Worker

Set the secret with `npx wrangler secret put OPENAI_API_KEY`. Never commit API keys. Configure `ALLOWED_ORIGIN` to the website origin. Route same-origin `/api/chat` requests to this Worker. AI API usage may incur charges. Add Cloudflare rate limiting / Turnstile before public launch. Do not deploy until the owner approves provider and budget.
