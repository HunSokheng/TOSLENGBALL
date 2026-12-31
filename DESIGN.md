# TOS LENG BALL Club — Official Brand Direction

## Reference structure
The visual reference is the 8B / 21st.dev Football Club Website Template:
https://football-club-website-template-with-skill-md-and-d-v1.21st.app/

Use its editorial hierarchy, section rhythm, bold football headlines, image-led squad and coach cards, match presentation, community testimonials, fees, FAQ and contact flow as inspiration. Do not copy its club identity, facts, names, quotes, imagery or location.

## Official club identity
- Club name: TOS LENG BALL Club.
- Official crest: `assets/tos-leng-ball-crest.svg`, an SVG wrapper containing the user-supplied transparent WebP artwork.
- Preserve the supplied lion, football, shield, typography, navy, gold and cyan details. Do not redraw or recolor.
- The original uploaded image remains the source; the web asset is a transparent derivative with white background pixels connected to the outside canvas removed.

## Brand tokens
- Deep navy: #061A2E
- Club navy: #0B2A45
- Secondary navy: #123A59
- Gold: #D7AE55
- Light gold: #F1D58C
- Cyan: #22B8D4
- White: #FFFFFF
- Warm white: #F8FAFC
- Light background: #F2F5F8
- Main text: #101D2B
- Secondary text: #5D6B79
- Muted text: #8793A0
- Border: #E1E7ED

Colors are centralized in the global CSS token layer. Use navy for primary surfaces, gold sparingly for emphasis, and cyan for focus and small interactive accents.

## Typography
- Display/headings: Space Grotesk, with system fallbacks.
- Body/navigation/forms: Inter, with system fallbacks.
- Responsive sizes use clamp() and body copy keeps comfortable line-height.

## From the Touchline
This is a community testimonial section, not news. Only club-supplied and approved quotes may be added. It has a data-driven carousel model, scroll-snap/touch behavior, previous/next controls, pagination and reduced-motion handling. It intentionally displays an honest empty state until approved testimonials are provided.

## Architecture and content integrity
- Preserve Angular 22 standalone architecture, strict TypeScript, existing section IDs and the upstream `data-8b-*` motion hooks.
- Keep the isolated motion runtime at `assets/8b-template-motion.js`.
- Do not invent club history, player identities, age groups, training schedules, fixtures, scores, coach credentials, testimonials, fees, location or contact details.
- Registration remains frontend-only validation and confirmation; it does not send or store personal information.
- Do not deploy the Worker, change DNS or deploy production without separate owner approval.
