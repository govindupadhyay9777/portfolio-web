# Govind Upadhyay — Portfolio

A Modern Developer Studio themed, light-only, portrait-free responsive portfolio for Govind Upadhyay, a BCA student and aspiring software developer. It presents current projects, GitHub repositories, learning goals, and an interactive Data Structures playground in a clear, human-centered interface.

[Visit the live portfolio](https://portfolio-web-ten-gilt.vercel.app/)

## GitHub projects featured

- [Forest Rider](https://github.com/govindupadhyay9777/Forest-Rider) — a forest-themed bike racing game.
- [Digital Marketing Company](https://github.com/govindupadhyay9777/Digital-Marketing-Company) — a responsive lead-generation and SEO service website.
- [SpamGuard AI](https://github.com/govindupadhyay9777/spamguard-ai) — an educational Python spam-detection project.
- [Portfolio Web](https://github.com/govindupadhyay9777/portfolio-web) — this personal portfolio and interactive playground.
- [CampusFlow](https://github.com/govindupadhyay9777/campusflow-college-management) — a college management system concept.
- [InsightDash](https://github.com/govindupadhyay9777/Insightdash-Data-Analytics) — a CSV analytics dashboard with Python and Streamlit.

## What the site includes

- Humanized project descriptions and a clear portfolio narrative.
- Responsive layouts for mobile, tablet, and desktop.
- Accessible keyboard focus states and readable content without JavaScript.
- Interactive syntax-highlighted code tabs and stack/queue playground.
- Off-white and charcoal styling, orange actions, and a full-width header.
- Expanded footer with navigation, skills, and contact links.
- Light-only design with no theme toggle or dark-mode persistence.
- SEO metadata, canonical URL, Open Graph tags, and ProfilePage structured data.

## Run locally

Run `python3 -m http.server 8000`, then open `http://localhost:8000`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic content, project details, and repository shelf |
| `style.css` | Design tokens, responsive layouts, animations, and footer styling |
| `script.js` | Code tabs, stack/queue playground, and navigation behavior |
| `favicon.svg` | GU monogram favicon |
| `tests/portfolio.cjs` | Responsive and interaction checks |

## Validate

Run `node --check script.js`. With Playwright and its Chromium browser installed, start the local server and run `node tests/portfolio.cjs`.

The site is deployed through Vercel from the `main` branch and uses no runtime dependencies or API keys.

