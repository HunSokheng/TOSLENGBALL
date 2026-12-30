# TOS LENG BALL Club Website — Agent Skill

## Purpose
Maintain the official TOS LENG BALL Club website in this repository.

## Framework and implementation
- Angular 22 standalone application; keep Angular as the application framework.
- App entry: `src/main.ts`; root component: `src/app/app.component.ts` and `src/app/app.component.html`.
- The page is an Angular adaptation of the 8B / 21st.dev Football Club Website Template. Preserve its section IDs, layout classes, `data-8b-*` attributes, original design system, and MIT copyright notice.
- The upstream template's isolated scroll-motion runtime is in `assets/8b-template-motion.js`; initialize it only after Angular renders the page.
- Global template styles are in `styles.css`; static club assets are in `assets/`.

## Content integrity
- Do not invent club history, founding year, age groups, training times, fixtures, opponents, scores, coach identities or qualifications, testimonials, fees, bursaries, ground location, opening hours, contact details or social profiles.
- Keep unknown information explicitly labelled `[TO BE CONFIRMED]` until the club owner provides it.
- Do not display demo player/coach identities or the template's demo results as real club facts.
- The registration form currently validates locally and shows a confirmation only. It does not transmit or store personal information; connect a secure, approved backend before accepting real registrations.

## Security and operations
- Never commit secrets or expose API keys in browser code.
- Do not activate paid API usage, deploy the AI Worker, change external services, or deploy production without explicit owner approval.
- Preserve accessibility, keyboard operation, semantic HTML, descriptive alt text, reduced-motion support and responsive layouts.

## Development
- Install dependencies with `npm install`.
- Start locally with `npm start`.
- Run the production build with `npm run build`.
- Validate the site at 1920x1080, 1440x900, 768x1024, 390x844 and 360x800.
