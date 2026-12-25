# Govind Upadhyay — Portfolio

A personal portfolio for a BCA student and aspiring software developer. The professional navy-and-white design combines project write-ups, a learning profile, and an interactive Data Structures playground.

[Visit the portfolio](https://portfolio-web-ten-gilt.vercel.app/)

## Included

- Three real projects: SpamGuard AI, the digital marketing website in `Ask_AI`, and this portfolio.
- Project details that open without JavaScript, with source and website links.
- BCA education, programming interests, current learning goals, and separately labeled planned projects.
- Interactive profile selector and stack/queue playground with six-item capacity, input validation, reset, and accessible status messages.
- Light/dark preference saved locally when browser storage is available.
- Responsive layouts, keyboard focus indicators, reduced-motion support, and readable content without JavaScript.
- Canonical URL, Open Graph metadata, and ProfilePage structured data.

No runtime dependencies, API keys, build command, or external font requests.

## Run locally

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page content and project workflow illustration |
| `style.css` | Design tokens, responsive layouts, dark and print themes |
| `script.js` | Theme preference, profile selector, stack/queue behaviour |
| `favicon.svg` | Personal monogram |
| `DESIGN.md` | Design decisions, content provenance, and repository references |
| `tests/portfolio.cjs` | Browser checks for navigation, responsive layout, and interactions |

## Validate

```sh
node --check script.js
# In a separate terminal, start the local server first.
# Install Playwright in your own development environment if it is not available.
node tests/portfolio.cjs
```

The browser check accepts `BASE_URL` (default `http://127.0.0.1:8000`), `BROWSER_PATH` for an existing Chromium executable, and `SCREENSHOT_DIR` for optional screenshots. `CHROMIUM_MODULE` may point to an installed `@sparticuz/chromium` package when a system browser is unavailable. These are development tools only.

## Deployment

The existing Vercel project is `portfolio-web`, connected to this repository's `main` branch. This is a static site: use Framework Preset **Other**, the repository root, and no install or build command.

## Updating content

Edit the project descriptions and profile sections in `index.html`. The small profile selector has its three responses in `script.js`. Colours and typography are defined in the `:root` tokens in `style.css`.

The student management system and analytics dashboard are planned projects. SpamGuard AI is an educational prototype trained on synthetic messages; the portfolio does not claim production accuracy. No graduation date, college name, private email, employment, or credentials are invented.

## Repository references

All ten repositories requested for this redesign are recorded in [DESIGN.md](./DESIGN.md). The relevant design and writing guidance informed the implementation. Research platforms and reverse-engineering services were reviewed for fit, not installed as website dependencies.
