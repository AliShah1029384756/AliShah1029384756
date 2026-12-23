# Original Portfolio Website — Baseline Documentation

> Baseline captured: 23 December 2026  
> Live website: https://alishah1029384756.github.io/AliShah1029384756/  
> Source repository: https://github.com/AliShah1029384756/AliShah1029384756  
> Documentation status: **Initial source inventory completed; runtime and page-by-page QA still pending.**  
> This file records the existing system before any redesign or repair. It is not permission to remove, replace, or rewrite existing features.

## 1. Product identity and purpose

The website is Syed Muhammad Ali Naqvi's original personal portfolio and digital identity site. Its public-facing creative direction is **“I Build Digital Experiences”** and **“Digital Playground.”**

It is not intended to be only a recruiter-facing CV. It should communicate the wider identity: software engineering, practical AI integration, healthcare and education technology, teaching/mentorship, independent experiments, and the user's journey.

The site is a static, GitHub Pages-hosted website. The source is maintained in the repository above and the live URL uses the repository's GitHub Pages deployment.

## 2. Main homepage structure

The current homepage (`index.html`) contains six major sections, in this order:

1. **Creative Hero — “I BUILD DIGITAL EXPERIENCES”**
   - Greeting: “Assalam o Alaikum, I'm Ali”.
   - Positioning: software engineer, creative problem-solver and CS educator.
   - A CSS-built laptop/workspace illustration with project tiles for AutiSmart, Spanish Seekho and digital systems.
   - Floating notes, stage caption, scroll invitation and animated interest marquee.
   - Primary route into Projects.

2. **The Human Behind the Screen**
   - Introduces the person beyond the developer label.
   - Links to About, Projects, Mentorship and Skills through three BUILD / TEACH / EXPLORE tiles.

3. **Selected Experiments & Builds**
   - Curated cards for AutiSmart, Spanish Seekho, and EduConnect & more.
   - Links into project details or the live Spanish Seekho experience.

4. **Arcade Lab**
   - Dedicated playful-project feature with a custom dark showcase panel.
   - Links to the separate Arcade Lab website.
   - Current visual tiles are a promotional preview, not embedded playable games.

5. **The Path So Far — Interactive Journey Map**
   - Four expandable chapters: Teaching & student guidance (2022–present), FAST-NUCES BSCS (2022–2026), Atlas Honda professional exposure (summer 2026), and building what's next.
   - Each chapter includes a learning/reflection note.

6. **Your Turn — Contact outro**
   - Contact CTA, GitHub and LinkedIn links.
   - Footer with identity line and back-to-top link.

Homepage metadata currently includes canonical URL, Open Graph and Twitter large-image fields, a portfolio cover image, and JSON-LD Person + WebSite entities.

## 3. Site page inventory

The current repository tree includes these top-level HTML pages:

| Page | Current purpose |
|---|---|
| `index.html` | Main creative homepage and journey preview |
| `about.html` | Personal story, background, journey and contact |
| `projects.html` | Curated project catalogue |
| `project-archive.html` | Broader searchable/grouped project collection |
| `case-studies.html` | Case-study index / route |
| `cv.html` | CV and professional experience |
| `skills.html` | Skills and technical capability presentation |
| `sites.html` | Digital products / live sites showcase |
| `mentorship.html` | Teaching, mentorship and student-project context |
| `workflows.html` | “How I Build” / engineering workflow |
| `tools.html` | Tools and technology inventory |
| `logs.html` | Logs / update-oriented page |
| `404.html` | Custom not-found page |

Additional page families:
- `projects/*.html` — individual project case studies/details.
- `demos/*/index.html` — self-contained browser previews and interactive demonstrations.
- `demos/index.html` — demo gallery entry point.
- `demos/wordwise/*` — WordWise demo with its own JS and CSS.

## 4. Shared frontend architecture

The project is a static HTML/CSS/JavaScript implementation; no build step or package-based frontend framework is visible in the repository inventory.

### Shared and page-specific JavaScript
- `header.js` — shared navigation/header rendering and responsive menu behavior.
- `script.js` — global interactions, theme handling and shared behavior.
- `home-interactions.js` — homepage-specific interactive elements.
- `projects-data.js` — central `window.PROJECT_REGISTRY` data source; currently contains **46 project records**.
- `projects-view.js` — renders/filter/searches the project catalogue from the registry.
- `project-archive.js` — archive grouping, filtering, sorting, search and card rendering.
- `skills.js` — skills page interactions.
- `demos/gallery.js` — demo gallery behavior.

### Stylesheets
- `styles.css` — global design system and shared site styles.
- `recovery.css` — additional recovery/override styles.
- `home-experience.css` — homepage visual experience and layout.
- `home-interactions.css` — homepage interaction styles.
- `journey.css` — journey-related styling.
- `projects.css` and `project-experience.css` — project catalogue and project experience.
- `project-archive.css` — archive interface.
- `skills.css` and `skills-tools.css` — skills and tools pages.
- Individual case-study styles may also exist alongside page markup (for example `projects/autismart.css`).

### Assets and support files
- `images/portfolio-cover.png` and `images/portfolio-cover.svg` — social/brand cover assets.
- `assets/` — resume PDF/Markdown and visual engineering/project assets.
- `robots.txt`, `sitemap.xml`, Google verification HTML, `llms.txt` — discovery, verification and machine-readable site support.
- `.github/workflows/` — automation workflows, including navigation repair and live CSS recovery workflows.

## 5. Project catalogue — current registry inventory

The central registry contains 46 records. This is the website's current catalogue, not a claim that all entries are equally featured, independently owned, complete products, or standalone repositories.

### AI, healthcare and human-impact work
1. AutiSmart
2. VisionSpeak
3. ClinicOS
4. SchoolIEP
5. CareBridge
6. BODY ATLAS
7. AI Facial Expression Recognition
8. Personal AI Agent
9. VisionSpeak — Student Project

### Education, learning and student-support work
10. Spanish Seekho
11. EduCore Open Learning Hub
12. Bi’that Boys Higher Secondary School
13. EduConnect
14. SmartAttend AI
15. WordWise
16. AI Smart IQ Analyzer
17. Student Result Calculator
18. Web Dev Learning Hub
19. FAST-NUCES Resource Hub
20. High-Impact Student Projects Hub
21. University Course Projects
22. Student Management System

### Engineering, university and systems work
23. P2P Communication System
24. Computer Networks — Multiplayer Chess
25. Compiler Project
26. Discrete Mathematics Project
27. Bus Schedule Optimizer
28. University Banking System
29. E-commerce Website
30. E-commerce Database
31. Inventory Management
32. Operations Research
33. Probability & Statistics
34. Retail Management
35. Auth App
36. REST API

### Experiments, utilities and smaller builds
37. Chess Game (Multiplayer)
38. Snake Game
39. Frontend Application Collection
40. Calculator
41. Expense Tracker
42. To-Do App
43. Notes App
44. Quiz App
45. Weather App
46. HTML Practice Project

The registry carries fields such as identity, category, domain, kind, contribution/role, rank, featured state, description, demo/live URL, source repository, case-study path and tags. Some records deliberately identify student-built/mentored work; public copy must preserve that attribution and must not imply sole authorship.

## 6. Connected project experiences and demos

The repository contains separate demo pages for projects including Air Hockey, AutiSmart, BODY ATLAS, CareBridge, ClinicOS, EduConnect, EduCore, Facial Expression, IQ Test, Personal AI Agent, SchoolIEP, SmartAttend AI, Student Result Calculator, University Banking, Bus Schedule, Chess, Compiler, Computer Networks, Discrete Mathematics, E-commerce (website/database), Inventory, Operations Research, Probability & Statistics, Retail Management, Snake, Student Management, VisionSpeak (and student variant), WordWise, and other listed learning experiments.

A demo is not automatically equivalent to the original project's full backend or model. Each demo must be checked for whether it is a local browser simulation, illustrative preview, or a working connection to a live service before its description is changed.

## 7. Existing project documentation source of truth

A separate documentation archive exists:

- **Repository:** https://github.com/AliShah1029384756/portfolio
- **Purpose:** long-term project/repository documentation archive; it is not the live portfolio website.
- **Master tracker:** https://github.com/AliShah1029384756/portfolio/blob/main/docs/REPOSITORY_TRACKER.md
- **Documentation index:** https://github.com/AliShah1029384756/portfolio/blob/main/docs/README.md
- **Per-project records:** https://github.com/AliShah1029384756/portfolio/tree/main/docs/repositories/

The archive records project purpose, audience, features, technology/architecture, modules, relationships to other projects, engineering changes, important commits, security/privacy notes, status, portfolio value and future-change constraints.

Relevant existing records include:
- `fyp-autismart.md`
- `clinicOS.md`
- `schoolIEP.md`
- `educonnect.md`
- `educore-open-learning-hub.md`
- `high-impact-student-projects.md`
- `high-impact-student-projects-hub.md`
- `fast-nuces-resources.md`
- `university-course-projects.md`
- `university-course-projects-hub.md`
- `compiler-project.md`
- `p2p-communication-system.md`
- `bus-schedule-optimizer.md`
- `ecommerce-website.md`
- `auth-app.md`
- `portfolio-3d.md`

The tracker is a historical status snapshot and must be reconciled with current GitHub repository state before relying on its counts/statuses as current. The archive explicitly distinguishes the final team FYP repository from the separate personal/experimental AutiSmart repository, standalone showcases from academic collections, and the documentation hub from the final public portfolio.

## 8. Existing audit standards already present in this website repository

`UI-UX-AUDIT-PLAYBOOK.md` defines a reusable audit order:
1. Navigation and return flow.
2. Visual hierarchy and scannability.
3. CTA clarity and interaction states.
4. Mobile-first spacing and touch targets.
5. Accessibility and performance basics.

It also specifies:
- Core pages should link to Home, Projects, CV, About, Sites and GitHub.
- Project detail pages should link back to Projects and Home.
- No orphan pages.
- Clear hero headline, supporting copy and primary CTA.
- Visible keyboard focus.
- Mobile tap targets of at least 44px.
- No horizontal overflow at 375px viewport.
- Mobile navigation should lock body scroll while open.
- Canonical and Open Graph metadata should exist on core pages and social images must resolve.

## 9. Important constraints for future work

- Preserve the existing original identity and creative direction; do not turn the site into a generic template.
- Do not remove a section, project, interaction, demo or page simply to simplify the code.
- Keep public claims accurate and aligned with the project documentation archive.
- Clearly distinguish personal work, team work, coursework, student-built/mentored projects, demos and live products.
- Do not treat every registry entry as a flagship project.
- Keep the site mobile-first, accessible, fast and usable; motion must respect reduced-motion preferences.
- Preserve public/private boundaries; never add private grades, transcripts, credentials, API keys or private repository details.
- Use the project documentation archive before rewriting project descriptions or changing project positioning.
- Make changes in small, verifiable batches and update the documentation/tracker after each meaningful batch.

## 10. Audit work still required

This baseline is a source-tree and source-code inventory, not a completed quality audit. The following checks remain open and must be completed before implementation work:

1. Inspect every page's actual rendered layout and navigation behavior.
2. Test mobile navigation and every page at narrow, medium and desktop widths.
3. Verify every internal, external, demo, case-study, CV and contact link.
4. Audit the 46 registry records against the documentation archive and live source repositories; flag stale URLs, missing documentation, duplicate entries and inaccurate ownership/role wording.
5. Inspect each demo's actual behavior and label simulations/illustrative previews accurately.
6. Check console/runtime errors, missing assets, iframe restrictions and failed network resources.
7. Check accessibility: keyboard flow, focus visibility, semantic headings, labels, contrast and reduced motion.
8. Check performance: image formats/sizes, lazy loading, iframe loading, CSS/JS duplication and animation cost.
9. Check SEO and sharing: metadata on every important page, canonical URLs, social image availability and sitemap coverage.
10. Create a prioritized issue register with severity, evidence, affected files, recommended fix and verification steps.

**No visual or functional fixes are included in this baseline commit.** The purpose is to establish a reliable map before making changes.
