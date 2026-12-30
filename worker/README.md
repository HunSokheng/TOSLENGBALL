# TOS LENG BALL Club AI Worker

This Worker provides the website's same-origin `POST /api/chat` endpoint. The OpenAI key is stored only as a Cloudflare Worker secret; it must never be placed in browser JavaScript, HTML, GitHub files, or chat messages.

## Current status

- Source code is prepared; it is not deployed by this repository setup.
- No OpenAI API key is configured.
- No billable API requests have been enabled.
- The owner must review the cost estimate and approve a spending limit before activation.

## Configuration required before deployment

1. Create an OpenAI API key in the OpenAI Platform. API billing is separate from a ChatGPT subscription.
2. Set the Cloudflare Worker secret interactively:
   `npx wrangler secret put OPENAI_API_KEY --config worker/wrangler.toml`
   Paste the key only into the secure terminal prompt. Never paste it into chat or commit it.
3. Configure the Worker variable `ALLOWED_ORIGIN` to the exact HTTPS origin of the published website (scheme and hostname only, no trailing path). The Worker fails closed if it is missing or does not exactly match the request Origin.
4. Configure Cloudflare rate limiting for `POST /api/chat` before exposing the endpoint publicly. Apply a conservative per-IP limit and monitor false positives. Consider Turnstile for abuse protection.
5. Configure a same-origin route so website requests to `/api/chat` reach this Worker.
6. Verify the secret, origin restriction, rate limiting, API usage alerts, and website route before launch.

## Local development

Use a local test key only in an untracked local environment. Do not use a production key for local testing. The production Worker must not be deployed until the owner explicitly approves activation and the spending limit.

## Cost controls

The model is set to `gpt-5.4-mini`. OpenAI charges by token usage; see https://developers.openai.com/api/docs/pricing for current rates. Set an appropriate OpenAI project budget/usage alert and monitor usage. Usage alerts are notifications, not guaranteed hard spending caps.

## Security notes

- API key remains server-side as a Worker secret.
- Exact Origin allow-list is required (defense-in-depth, not user authentication).
- Request method, content type, message roles, message count, and payload lengths are validated.
- Responses are not cached.
- Public launch still requires Cloudflare rate limiting and monitoring.
