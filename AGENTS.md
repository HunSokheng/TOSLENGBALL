# ChatGPT / coding-agent guidance

Read SKILL.md and DESIGN.md before editing. This repository is the Tos Leng Ball WEBSITE ONLY.

## Framework and structure
- The website uses Angular 22 with standalone components and strict TypeScript.
- Main application entry: `src/main.ts`.
- Root component: `src/app/app.component.ts` and `src/app/app.component.html`.
- Global design system: root `styles.css`; static club assets: `assets/`.
- Build with `npm run build`; run locally with `npm start`.
- Do not reintroduce Vite or direct DOM scripting for Angular UI behavior. The old root `index.html` and `script.js` are legacy files and are not application entry points.

## Product and safety rules
- Preserve the existing club identity, responsive layout, accessibility, and current page sections unless explicitly asked to change them.
- Do not invent club facts, player identities, fixtures, scores, location, or contact details.
- Never commit secrets or expose API keys in frontend files.
- Chatbot requests use same-origin `/api/chat`; provider keys remain server-side in Cloudflare Worker secrets.
- Do not activate paid API usage, deploy the Worker, or change external services without owner approval.
- Make focused changes, run the Angular production build, and report actual test results.
