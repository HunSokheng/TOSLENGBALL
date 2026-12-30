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
