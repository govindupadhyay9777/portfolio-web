# Govind Upadhyay — Developer Portfolio

A lightweight, portrait-free portfolio using HTML, CSS and JavaScript, with charcoal typography, a light background and orange accents.

**Live website:** https://portfolio-web-ten-gilt.vercel.app/

## Page sections
Hero → About → Skills → Featured Projects → Other GitHub Projects → Interactive Playground → Contact → Footer.

## Featured projects
| Project | Status | GitHub |
| --- | --- | --- |
| Forest Rider | Playable browser game | [Source](https://github.com/govindupadhyay9777/Forest-Rider) |
| CampusFlow | Frontend prototype; localStorage demo authentication | [Source](https://github.com/govindupadhyay9777/campusflow-college-management) |
| Digital Marketing Company | Static business site | [Source](https://github.com/govindupadhyay9777/Digital-Marketing-Company) |
| SpamGuard AI | Educational classifier trained on 72 synthetic messages | [Source](https://github.com/govindupadhyay9777/spamguard-ai) |
| InsightDash | Local-first Streamlit dashboard; no verified public demo | [Source](https://github.com/govindupadhyay9777/Insightdash-Data-Analytics) |

Project covers are *concept artwork*, not screenshots. Source links and limitations are explicitly described.

## Highlights
- Full-width sticky navbar with mobile expandable menu (Escape key closes it).
- Semantic headings, keyboard focus states, skip link and reduced-motion support.
- Five clear project case studies.
- Interactive developer profile tabs and Stack/Queue learning playground.
- Responsive layouts, lazy-free lightweight typographic artwork, no CSS framework or runtime dependencies.
- SEO metadata, sitemap and robots directives.

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Testing
```bash
node --check script.js
# with Playwright + Chromium installed:
node tests/portfolio.cjs
```
The test suite checks nine viewport widths, the mobile menu, keyboard focus, tab interactions, and Stack/Queue behavior. A passing test result requires executing the suite; having the script in the repository is not proof that it passed.

## Files
- `index.html`: semantic page and content
- `style.css`: styling and responsive design
- `script.js`: accessible menu, code tab controls and playground
- `tests/portfolio.cjs`: browser integration checks
- `favicon.svg`, `robots.txt`, `sitemap.xml`: public metadata

## Notes
Contact email, LinkedIn and resume buttons are intentionally excluded until genuine details/files are supplied. Lighthouse/Core Web Vitals targets are goals, not measured results. This remains a static Vercel site, with no backend.
