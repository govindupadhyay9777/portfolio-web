# Portfolio design notes

## Direction

A professional developer portfolio with a signal-board direction: a navy grid hero, blue actions, orange emphasis, restrained cards, clear spacing, and structured project-first content. The primary action is to inspect real work. Intended readers are collaborators and people considering an early-career developer for learning or internship opportunities.

The portfolio keeps its original HTML/CSS/JavaScript stack. It does not need a framework or backend. The redesign replaces the old layered CSS overrides with one token-driven stylesheet.

## Content and interactions

- Name, BCA studies, skills, professional aspiration, and collaboration availability come from the existing portfolio and user-provided profile.
- JavaScript/TypeScript learning interest comes from the user's previous learning request. No proficiency in TypeScript is claimed.
- SpamGuard AI is verified against its public README, `app.py`, and `train.py`: Flask, TF-IDF, Multinomial Naive Bayes, and three categories. Its small synthetic dataset is explicitly described as an educational limitation.
- The current `Ask_AI` README identifies it as the digital marketing website. The project is named by its actual contents, not the old repository title.
- The existing planned student-record and analytics projects remain clearly labeled as planned.
- The profile selector preserves the original three-choice interaction using plain buttons and text updates, without presenting a fake terminal.
- The original stack demo now also illustrates queue removal. Values are stored in insertion order; a stack removes the newest and a queue removes the oldest. The diagram lists values in removal order, with a visible and announced next-out value.
- Contact links go to the user's existing public GitHub. No nonfunctional contact form is shown.

## Visual tokens

| Role | Value |
| --- | --- |
| Primary action | `#2457e6` |
| Interactive highlight | `#dbeafe` |
| Paper | `#f5f7fb` |
| Ink | `#132238` |
| Secondary project artwork | `#e9faf3` |
| Signal accent | `#ff7849` |
| Main type | Inter / system sans-serif |
| Section accent type | Georgia / Times New Roman / serif |
| Technical values | Courier New / monospace |

Project artwork is authored HTML/SVG typography and a factual workflow illustration, not a purported application screenshot. No external images, fonts, tracking scripts, or AI calls load for visitors.

## All ten repository references

These repositories were reviewed as source material. This is a hand-implemented redesign informed by their relevant guidance, not a claim that every tool was installed or executed. No third-party runtime code is bundled.

| Repository | Application or scope decision |
| --- | --- |
| [Astryx](https://github.com/meta/astryx) | Used its token-driven, reusable-component mindset for the portfolio's color roles, navigation states, cards, and responsive interaction surfaces. Astryx runtime code was not copied into this static site. |
| [REA](https://github.com/morluto/rea) | Reviewed its evidence-first inspection approach. The existing portfolio source was already available, so no binary analysis or REA runtime was needed. |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Applied the simple-implementation approach: browser-native details, no framework, no backend, and focused interaction checks. |
| [Hallmark](https://github.com/Nutlope/hallmark) | Referenced its typography, real-content, responsive layout, focus, and reduced-motion guidance. Chose a custom playful direction; this is not a full automated Hallmark run. |
| [Impeccable](https://github.com/pbakaus/impeccable) | Used its design-review priorities: clearer hierarchy, stronger visual direction, consistent spacing, and responsive/accessibility review. CLI audit was not run. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Referenced touch target, labelled control, contrast, and mobile layout guidance. No generated design-system search result is claimed. |
| [Diagram Design](https://github.com/cathrynlavery/diagram-design) | Used branded colours, direct labels, a small node budget, and orthogonal connectors for the factual SpamGuard workflow. The interactive playground uses semantic HTML. |
| [Humanizer](https://github.com/blader/humanizer) | Applied straightforward personal wording and retained distinctions between prototype, built work, and planned work. |
| [Onyx](https://github.com/onyx-dot-app/onyx) | Reviewed document-search capabilities. A document index and model backend are not needed for this static portfolio. |
| [Last 30 Days](https://github.com/mvanhorn/last30days-skill) | Reviewed research capabilities. Social trend research is not a source for the user's personal biography or project claims; it was not run. |
| [Scrapling](https://github.com/D4Vinci/Scrapling) | Reviewed extraction capabilities. Project content came directly from the user's repositories, so a scraping service was unnecessary. |

## Review criteria

- Page content remains readable with JavaScript disabled.
- At narrow widths, columns stack and every navigation destination remains available.
- Every interactive element has visible keyboard focus.
- Profile selectors and data-structure selectors expose pressed state.
- Stack and queue operations handle empty, full, whitespace-only, and literal HTML input safely.
- Theme storage failures do not prevent interactions.
- Real work, learning interests, and planned projects are distinct.
- Motion is limited to brief interaction feedback and disabled when reduced motion is preferred.
