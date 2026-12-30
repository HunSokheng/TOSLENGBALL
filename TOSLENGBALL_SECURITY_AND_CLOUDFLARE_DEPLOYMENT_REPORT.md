# TOS LENG BALL Security and Cloudflare Deployment Report

> Status: **IN PROGRESS — not approved for production deployment**  
> Audit date: 2026-12-30

## 1. Executive Summary

The repository was inspected and a dedicated working branch was created. Initial security automation and Cloudflare Pages preparation have been added to that branch. This is not a completed security certification: dependency installation, local Angular build, automated scan results, browser testing and Cloudflare deployment could not be verified in this execution environment.

No production deployment, DNS change, Cloudflare account mutation, AI Worker deployment, paid API activation, branch merge or direct commit to `main` was performed.

## 2. Repository and Branch Information

- Repository: `HunSokheng/TOSLENGBALL`
- Source branch: `main`
- Working branch: `security/github-security-audit`
- Framework: Angular standalone application
- TypeScript: strict mode enabled
- Angular application builder: `@angular/build:application`
- Browser output: `dist/tos-leng-ball-website/browser`
- Existing website CI: `.github/workflows/website-ci.yml`

The working branch was created from `main`. Existing source architecture and visual template structure were retained.

## 3. Initial Security Findings

| ID | Severity | Finding | Status |
|---|---|---|---|
| F-01 | P1 | No package lockfile; reproducible `npm ci` installation is unavailable. | Open |
| F-02 | P2 | Existing CI uses `npm install`, not `npm ci`. | Open |
| F-03 | P2 | No CodeQL, Gitleaks or Dependency Review workflow existed at inspection. | Workflows added; scan results pending |
| F-04 | P2 | No Dependabot configuration existed. | Added |
| F-05 | P2 | No Cloudflare Pages security headers file was configured in the Angular output. | Header file and asset copy added; deployment verification pending |
| F-06 | P2 | AI Worker request-size validation relies on Content-Length and does not implement application-level rate limiting. | Open; Worker not deployed |
| F-07 | INFO | The legacy root `index.html` and `script.js` coexist with the Angular app but are not configured as Angular build entry points. | Review required; not removed |
| F-08 | INFO | The template motion runtime restores captured template markup through `innerHTML` when splitting static text. No user-controlled value was identified in this use. | Reviewed; no change made |

## 4. Security Vulnerabilities

### Application source review

- No Angular `DomSanitizer` bypass calls, browser storage use, `eval`, `new Function` or direct `document.write` use were found in the inspected Angular component source.
- The Angular component registration form validates locally and displays a message explaining that data has not been sent. It must not be represented as a working registration backend.
- The upstream motion runtime contains an `innerHTML` restoration operation. It restores markup captured from the template element itself; it was not found to interpolate visitor input. Keep this runtime limited to trusted static template markup.
- The separate legacy `script.js` includes a chat fetch call and a mailto placeholder. It is not listed in the Angular build scripts. It was not promoted into the Angular app.
- The Worker checks the exact configured Origin, JSON content type, message count and message length, and suppresses provider error bodies. It does not yet enforce a robust streamed body-size cap or per-client rate limit.
- No credentials were found in the inspected source snippets. A completed Gitleaks scan is still required before making a clean-secret claim.

### Security headers

A Cloudflare Pages `_headers` file was added. It configures CSP, frame restrictions, MIME sniffing protection, referrer policy and a restrictive Permissions Policy. CSP must be validated against the deployed website and any future integrations before it is considered production-verified.

## 5. Dependency Audit Results

- `package-lock.json`: absent at initial inspection.
- `npm audit`: not run; dependency installation/network access was unavailable.
- `npm outdated`: not run for the same reason.
- `npm ci`: not run; it requires a committed lockfile.
- Compatibility and vulnerability status: **not verified**.

A network attempt to clone the repository for local npm resolution failed because the execution environment could not resolve GitHub. No synthetic or hand-written lockfile was created, and no blind `npm audit fix --force` was run.

## 6. GitHub Security Workflows

Added to the working branch:

- `.github/workflows/codeql.yml` — JavaScript/TypeScript CodeQL analysis on push, pull request, weekly schedule and manual dispatch.
- `.github/workflows/secret-scan.yml` — Gitleaks scan using full Git history.
- `.github/workflows/dependency-review.yml` — dependency review on pull requests; fails on moderate or higher severity.
- `.github/dependabot.yml` — weekly npm and GitHub Actions update PRs; no automatic merging.

The workflow files have been committed to the working branch. Their execution results have not yet been retrieved; therefore no scan is marked as passed.

### CI pipeline

The existing `.github/workflows/website-ci.yml` was inspected. It uses Node 22, `npm install --no-audit --no-fund`, Angular production build, Worker syntax check and artifact upload. No configured lint or test scripts were present in the inspected `package.json`.

A replacement `.github/workflows/ci.yml` and a valid lockfile were not added because the lockfile could not be generated or validated. Switching to `npm ci` without a lockfile would make CI fail deterministically. This remains a required follow-up, not a passed check.

## 7. Errors Found

- Reproducible dependency install cannot be performed without `package-lock.json`.
- Lint and unit test scripts are not configured in `package.json`.
- AI Worker has no explicit rate limiting and relies on Content-Length for its early request-size check.
- Browser console, broken-link, accessibility and responsive behavior were not exercised in a browser during this audit.

No confirmed Angular compile error was established because the build could not be run.

## 8. Errors Fixed

- Added CodeQL, Gitleaks and Dependency Review workflow definitions.
- Added Dependabot update configuration for npm and GitHub Actions.
- Added Cloudflare Pages security headers.
- Updated `angular.json` to copy the headers file to the root of the Angular browser output.
- Added Cloudflare Pages deployment documentation, including the correct Angular output directory and deployment safeguards.

## 9. Build and Test Results

| Check | Result |
|---|---|
| Repository structure and configuration inspection | Completed |
| GitHub branch creation | Passed |
| Angular production build | Not run |
| TypeScript validation | Not run |
| Lint | Not configured / not run |
| Unit tests | Not configured / not run |
| Worker syntax check | Not run in this environment |
| npm audit | Not run |
| npm outdated | Not run |
| CodeQL | Workflow added; result pending |
| Gitleaks | Workflow added; result pending |
| Dependency Review | Workflow added; requires PR event |
| Browser and responsive tests | Not run |

## 10. Cloudflare Configuration

Cloudflare Pages is the recommended target for the static Angular website because the configured Angular application builder emits browser assets to `dist/tos-leng-ball-website/browser`.

Recommended build command after the lockfile is generated:

```sh
npm ci && npm run build
```

Recommended output directory:

```text
dist/tos-leng-ball-website/browser
```

The separate `worker/wrangler.toml` configures an AI Worker, not the Angular static site. The Worker requires a server-side `OPENAI_API_KEY` and `ALLOWED_ORIGIN`. Neither was added to frontend files. The AI Worker was not deployed.

## 11. Deployment Status

<badge>NOT DEPLOYED</badge>

- Cloudflare authentication: not verified.
- Cloudflare account and Pages project identity: not verified.
- Preview deployment: not performed.
- Production deployment: not performed.
- Custom domain or DNS: unchanged.
- Deployed website URL: none verified.

## 12. Remaining Risks

1. Generate and commit a valid lockfile using a supported Node/npm environment, then verify `npm ci`.
2. Run npm audit and outdated checks and remediate only verified compatible issues.
3. Add and execute a CI workflow using `npm ci`; add meaningful lint and test scripts only when the project has appropriate checks.
4. Harden the Worker with streamed request-size enforcement and an appropriate rate-limiting strategy before exposing it.
5. Execute CodeQL and Gitleaks and review any findings.
6. Verify CSP and security headers on a Cloudflare preview.
7. Run browser tests at 1920×1080, 1440×900, 768×1024, 390×844 and 360×800.
8. Verify navigation, form behavior, images, console errors, accessibility and direct route refresh.
9. Verify the intended Cloudflare account/project and obtain production confirmation before deployment.

## 13. Recommended Next Steps

Run the npm install/lockfile generation in a network-enabled environment using the project's supported Node version. Commit the resulting lockfile to this working branch, then run `npm ci`, audit and build checks. Only after the security and build gates pass should a Cloudflare preview be configured and tested. Production deployment requires verified project identity and explicit confirmation of the exact target.


## 12. Follow-up validation on 2026-12-30

The latest GitHub Actions runs for commit `ea40589d085c9d230cd3daaf23196112369bcff7` were inspected directly:

| Check | Result | Evidence |
|---|---|---|
| Website CI | **PASS** | Workflow run 52681577688: dependency install, Angular production build, Worker syntax check and artifact upload all succeeded. |
| CodeQL | **PASS** | PR workflow run 52681577700 completed successfully. |
| Gitleaks | **PASS** | PR workflow run 52681577727 completed successfully. |
| Dependency Review | **FAIL / BLOCKED** | Run 52681577891 failed because GitHub reports Dependency Graph is not enabled for this repository. This is a repository setting prerequisite, not a reported vulnerable dependency. |

The initial successful Website CI used the existing `npm install --no-audit --no-fund` workflow. It does **not** establish that `npm ci` works and does not replace the missing lockfile. The existing workflow has not yet been switched to `npm ci`.

### Worker remediation added after initial scan

- Added a 12,000-byte streamed request-body cap; the stream is cancelled when the cap is exceeded.
- Kept Content-Length as an early check and validate malformed values.
- Tightened JSON media-type validation.
- Added constrained preflight handling and exact-origin CORS response headers.
- Preserved exact origin allowlisting and generic provider error handling.
- Added HSTS to the Pages headers file.

These latest changes have been committed to the working branch. Their post-change GitHub Actions results must be checked before marking the new Worker implementation as validated.

### Current blockers and limitations

- **package-lock.json — BLOCKED:** not generated or committed. The local runtime still cannot resolve `github.com`; no lockfile was fabricated.
- **npm audit / npm outdated / npm ls — NOT VERIFIED:** not executed in a network-enabled npm environment.
- **Dependency Review — BLOCKED:** enable the repository Dependency Graph under GitHub Settings → Security → Code security and analysis, then rerun the PR check. Do not disable the workflow.
- **Rate limiting — PARTIALLY FIXED:** the Worker has streamed body limits, but a Cloudflare WAF rate-limiting rule has not been created. A concrete plan and safe starting threshold are documented in `CLOUDFLARE_DEPLOYMENT.md`. Verify rule availability and quotas in the account before public Worker release.
- **Cloudflare Pages Preview — BLOCKED:** the connected Cloudflare account currently lists a Pages project linked to a different repository, not TOSLENGBALL. No TOS LENG BALL Pages project was found. The unrelated project was not changed and no deployment was triggered.
- **Browser/responsive tests — NOT VERIFIED:** no preview exists to test at the requested viewports.
- **Lint/unit tests — NOT CONFIGURED:** package scripts do not define lint or test commands. No tests are claimed as passed.

### Updated acceptance status

The branch contains Worker request-size hardening, stricter CORS/preflight handling, HSTS, and deployment/rate-limit instructions. The task remains **IN PROGRESS**. Do not merge PR #1 or deploy production until the lockfile, dependency review prerequisite, post-change CI, npm audit, rate limiting and dedicated preview verification are complete.


## 14. Latest continuation — 2026-12-30

### Repository state

- Latest branch head after the Content-Length fix: `2154c6809333076e933fba53d807978bc3fcc52a`.
- Branches observed: `main` and `security/github-security-audit`; no other remote branch was changed.
- PR #1 remains open and draft; it is not merged.
- No production deployment, DNS change, Pages project mutation, or Worker deployment was performed.

### Confirmed Worker defect fixed

Review of the current Worker source found that the Content-Length numeric regular expression contained an over-escaped digit token. It was corrected to the JavaScript regular expression `/^\d+$/`, so decimal digit-only Content-Length values are accepted and malformed values are rejected. This is a source-level correction committed as `2154c6809333076e933fba53d807978bc3fcc52a`.

The correction has not yet been runtime-tested against Cloudflare Workers or a local Node test harness. The latest CodeQL and Gitleaks push runs for this commit were queued at the time of report update; no post-fix pass is claimed.

### Current workflow evidence

| Workflow | Run ID | Status at latest inspection |
|---|---:|---|
| Secret scan | 52684069623 | QUEUED |
| CodeQL | 52684069675 | QUEUED |
| Website CI | 52683131854 | PASS on commit `682afdf` |
| CodeQL | 52683131912 | PASS on commit `682afdf` |
| Secret scan | 52683132002 | PASS on commit `682afdf` |
| Dependency Review | 52683131981 | FAIL — Dependency Graph prerequisite unavailable |

The three passing checks above validate commit `682afdf2034e1fad74e13acb1e33232b0480b128`, not the newer Content-Length correction. Runs for the latest commit must complete before the new change can be marked CI-validated.

### Dependency lockfile and audit

- Node version configured in existing CI: Node 22.
- Existing workflow uses `npm install --no-audit --no-fund`.
- `package-lock.json` is still absent.
- No npm lockfile was generated, and `npm ci`, `npm audit`, `npm outdated`, and `npm ls` were not run. Network access to GitHub/npm from the local execution environment is unavailable; no dependency severity or vulnerability count can be responsibly reported.
- CI has deliberately not been changed to `npm ci` before a valid lockfile is committed. Doing so now would cause a deterministic CI failure.

**Required environment:** a network-enabled runner using Node 22 (the existing CI major version) and its bundled npm. From the checked-out `security/github-security-audit` branch, run `npm install --package-lock-only`, inspect the generated lockfile, run `npm ci`, then run `npm audit`, `npm outdated`, and `npm ls`. Commit the npm-generated lockfile only after successful consistency and install checks. After that, change Website CI's install step to `npm ci` and rerun the workflow.

### Dependency Graph

The GitHub repository metadata confirms the connected account has repository administration permission, but the available GitHub connector does not expose a supported repository Dependency Graph toggle. The Dependency Review failure is therefore still blocked. Manually open repository Settings → Security → Code security and analysis and enable Dependency graph (and ensure the dependency graph can be generated for the repository). Then rerun PR #1's Dependency Review workflow. Do not disable Dependency Review.

### Cloudflare and preview

Cloudflare account inspection previously found no Pages project for TOSLENGBALL; the visible Pages project is linked to a different repository. It was not modified. Angular output remains configured as `dist/tos-leng-ball-website/browser`, and `cloudflare/_headers` is included via the Angular assets configuration. The built output has not been generated in this environment, so physical presence of `_headers` in the final output is NOT VERIFIED. Header delivery and CSP compatibility are also NOT VERIFIED because no TOSLENGBALL preview exists.

### Current acceptance status

| Acceptance item | Status |
|---|---|
| Correct branch and PR #1 open/unmerged | PASS |
| Worker Content-Length regex correction committed | FIXED — runtime test pending |
| Streamed 12,000-byte request cap in source | FIXED — runtime test pending |
| Valid lockfile committed | BLOCKED |
| `npm ci` | NOT VERIFIED |
| npm audit / outdated / ls | NOT VERIFIED |
| Website CI using `npm ci` | BLOCKED by missing lockfile |
| Angular build on latest commit | NOT VERIFIED |
| CodeQL / Gitleaks on latest commit | QUEUED |
| Dependency Review | BLOCKED — enable Dependency Graph manually |
| Cloudflare dedicated Pages project | BLOCKED — not found in connected account |
| Preview headers and CSP | NOT VERIFIED |
| Browser/responsive testing | NOT VERIFIED |
| AI Worker deployed | NO — intentionally not deployed |
| Production/DNS changes | NONE |

No unresolved npm vulnerability is classified as low/moderate/high/critical because the audit has not run. This is an evidence gap, not a clean audit result.
