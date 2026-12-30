# ChatGPT / coding-agent guidance

This repository is the TOS LENG BALL Club WEBSITE ONLY.

## Framework and structure
- The website uses Angular 22 with standalone components and strict TypeScript.
- Main entry: `src/main.ts`.
- Root component: `src/app/app.component.ts` and `src/app/app.component.html`.
- Global styles: `styles.css`; static assets: `assets/`.
- The UI is adapted from the 8B / 21st.dev Football Club Website Template. Preserve its markup classes, section IDs, `data-8b-*` hooks, MIT copyright notice and visual composition.
- The isolated upstream scroll-motion runtime is `assets/8b-template-motion.js`. It must initialize after Angular renders the template DOM. Do not add unrelated DOM scripts or animation libraries.
- Build with `npm run build`; run locally with `npm start`.

## Product and safety rules
- Do not invent club history, player identities, age groups, training schedules, fixtures, scores, coach credentials, testimonials, fees, location, or contact details.
- Keep unknown facts explicitly labelled as editable placeholders.
- The registration form is currently a frontend-only validation and confirmation; no information is transmitted or stored.
- Never commit secrets or expose API keys in frontend files.
- Do not activate paid API usage, deploy the Worker, change external services, or deploy to production without owner approval.
- Make focused changes and report actual test results.
