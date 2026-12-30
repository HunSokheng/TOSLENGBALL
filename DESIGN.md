# TOS LENG BALL Club — Design Direction

## Reference source
The visual source of truth is the 8B Football Club Website Template distributed through 21st.dev:
https://21st.dev/@8b/templates/football-club-website-template-with-skill-md-and-design-md-free-html-youth-club-site-for-ai-agents
Live reference:
https://football-club-website-template-with-skill-md-and-d-v1.21st.app/
Upstream source:
https://github.com/8bsite/football-club-website-template

Retain the template's original structure, type hierarchy, poster-scale headings, alternating full-bleed sections, card composition, fixture table, form, navigation behavior, and scroll-driven scenes. Do not substitute another generic football design.

## Brand
- Club name: TOS LENG BALL Club.
- Use the existing club crest at `assets/tos-leng-ball-crest.svg` for the favicon and brand mark where appropriate.
- Do not invent the club's location, history, founding year, squad details, staff, fixtures, fees, testimonials or contact channels.

## Reference palette
- Ink: #141414
- Signal orange: #ff4d1f
- Warm cream: #ece6d8
- Page surface: #f6f3ec
- Muted light-surface text: #5c5a55
- Muted dark-surface text: #a7a194

## Typography
- Display: Pliant, heavy and wide for navigation name, section headings, promise lines, fees and footer wordmark.
- Body: Reddit Sans for body copy, labels, tables and form fields.

## Motion and responsive behavior
- Preserve upstream `data-8b-*` hooks and the motion runtime.
- Respect `prefers-reduced-motion`.
- Preserve the template's pinned squad deck, horizontal week track, promises, coach rows, join steps, testimonial loop and fees scene where supported.
- Keep the static layout readable when scroll-driven animation support is unavailable.
- Verify desktop, laptop, tablet and mobile widths; prevent horizontal overflow.

## Content placeholders
All unknown club facts must remain explicit editable placeholders. Do not leave Kilnfield demo names, claims, fixture data, coach identities, parent quotes, prices, contact details or location information presented as club facts.
