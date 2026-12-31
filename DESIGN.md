# Modern Developer Studio

A light-only developer portfolio for Govind Upadhyay, with no portrait or face imagery. The visual identity uses off-white (#faf9f6), charcoal (#242522), and burnt orange (#b94017). System typography and local assets avoid external font or tracking requests.

## Layout and content

- Full-width sticky header with GU monogram and orange contact action. On phones, navigation wraps into a second row with every destination visible.
- Typographic introduction beside a syntax-highlighted JavaScript panel. Three buttons show the developer profile, tools, and learning goals. The cursor animation stops after five cycles.
- Existing project descriptions and links are preserved. Project visuals are typographic artwork and a classification workflow, not application screenshots.
- Repository cards, biography, skills, Data Structures playground, contact section, and expanded footer remain available.
- Redundant process, signal, and planned-project sections were removed to keep attention on existing work.
- No proficiency percentages, invented employment claims, portrait, or nonfunctional contact form.

## Accessibility and behavior

Semantic headings, skip link, visible focus, pressed states on code and playground selectors, and status announcements for stack/queue operations. Content remains visible without JavaScript. Motion respects reduced-motion preferences. No local storage, runtime framework, or API keys are required.

## Validation

Run the existing Playwright suite after starting a local static server. Checks cover nine widths from 320 to 1920 pixels, anchor targets, code tabs, project disclosures, stack and queue behavior, capacity, empty states, literal input rendering, keyboard focus, reduced motion, and no-JavaScript content. The obsolete dark-theme checks have been replaced with light-only and code-panel checks.
