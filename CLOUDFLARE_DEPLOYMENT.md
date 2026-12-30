# Cloudflare Pages deployment

## Recommended hosting target

Use **Cloudflare Pages** for the Angular static website. The Angular application builder is configured to emit browser-ready assets to:

`dist/tos-leng-ball-website/browser`

Recommended Pages settings:

- Production branch: `main` (do not connect or deploy until the owner approves the project and production target).
- Build command: `npm ci && npm run build` once `package-lock.json` has been generated and committed.
- Build output directory: `dist/tos-leng-ball-website/browser`.
- Root directory: repository root.
- No frontend secrets or private environment variables are required for the static site.

Cloudflare Pages serves an SPA fallback to `index.html` when no top-level `404.html` is present. Keep Angular's `<base href="/">` for root-domain hosting. If a custom subpath is introduced, revisit the base href and routing configuration first.

## Security headers

Angular copies `cloudflare/_headers` to the output root via the asset entry in `angular.json`. Review the Content Security Policy against the final deployed page before enforcement changes. The current policy permits the website's Google Fonts and Unsplash image sources, blocks third-party scripts, and allows inline styles because the retained template uses style attributes.

## Deployment gate

No Cloudflare deployment was performed as part of this change. Authentication, account identity, Pages project identity, preview URL, production domain and deployment authorization must be verified before deploying. Do not create or overwrite a Cloudflare project, change DNS, or deploy the AI Worker as part of static-site hosting.

The separate `worker/wrangler.toml` describes an AI Worker and is not the Angular Pages configuration. It references a provider model and requires a server-side `OPENAI_API_KEY` secret plus a configured `ALLOWED_ORIGIN`; do not add either value to frontend files or deploy this Worker without separate owner approval and billing/security review.


## AI Worker request protection

The chat Worker validates the exact `ALLOWED_ORIGIN`, accepts only JSON POST requests (plus a constrained CORS preflight), and enforces a 12,000-byte request-body cap while streaming. The stream is cancelled as soon as the cap is exceeded; the Content-Length header is an early rejection hint, not the only enforcement mechanism. Provider error bodies are never returned to visitors.

### Rate limiting — required before public Worker release

Application-level rate limiting is not enabled in this repository because a Cloudflare account-level rule needs the final Worker hostname and must be checked against the account's available plan and rule quota. Do not treat origin validation as rate limiting.

After the Worker hostname is known, create a Cloudflare **Security → WAF → Rate limiting rules** rule for:
- Expression: `http.host eq "<WORKER_HOST>" and http.request.uri.path eq "/api/chat" and http.request.method eq "POST"`
- Suggested starting threshold: 10 requests per 60 seconds per source IP.
- Action: Block for 60 seconds; monitor first and adjust to avoid blocking normal chat use.
- Client key: Cloudflare's source IP field, not a visitor-supplied `X-Forwarded-For` header.
- Add a response status of 429 if the dashboard UI exposes a custom response setting; otherwise Cloudflare's managed block response is expected.

This is a concrete deployment configuration plan, not a claim that a rule has been created or that the current plan includes it. Confirm rule availability/quotas in the account before enabling the Worker publicly. If the account does not expose rate limiting rules, leave the Worker unavailable publicly until a supported Cloudflare rate-limiting mechanism is provisioned; do not silently substitute an unverified Worker binding.

## Preview and project identity

The connected Cloudflare account currently exposes a Pages project for a different repository, not `HunSokheng/TOSLENGBALL`. No TOS LENG BALL Pages project was found in the account listing. Do not repoint or overwrite the unrelated project. Create or connect a dedicated Pages project only after confirming the project name and preview branch settings.
