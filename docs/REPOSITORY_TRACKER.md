# Repository Tracker

## Portfolio Presence Audit — Progress Log (20 Aug 2026)

### Already completed (pre–Social Preview)

- FYP public-positioning cleanup
- GitHub README positioning
- SchoolIEP / ClinicOS additions
- CV consistency + AutiSmart stack correction
- Home page consistency
- 13 featured projects vs complete archive structure
- `project-archive.html` creation/expansion
- AutiSmart case-study correction
- EduConnect verification
- Rules to avoid repeating the same work

### Social Preview / Open Graph Audit — ACTIVE → mostly DONE

**Goal:** LinkedIn / WhatsApp / Facebook / X share previews work on all public hubs.

**Standard block used everywhere:**
- `link rel="canonical"` (absolute)
- `og:title`, `og:description`, `og:type=website`, `og:url`
- `og:image` → `https://alishah1029384756.github.io/AliShah1029384756/images/portfolio-cover.png`
- `og:image:width=1200`, `og:image:height=630`
- `twitter:card=summary_large_image` + matching title/description/image

**Temporary image policy:** all hubs share `portfolio-cover.png` until hub-specific 1200×630 assets exist.

#### Live-verified ✅ (20 Aug 2026)

| Hub | Repo / path | Commit (approx) | Live OG |
|-----|-------------|-----------------|---------|
| Main portfolio home | `AliShah1029384756` | prior | ✅ |
| Sites directory | `sites.html` | prior | ✅ |
| University Course Projects Hub | `university-course-projects-hub` | `c8a90166…` | ✅ |
| EduCore Open Learning Hub | `educore-open-learning-hub` | `32eda568…` | ✅ |
| Web Dev Learning Hub | `web-dev-learning-hub` | `0c72725a…` | ✅ |
| High-Impact Student Projects Hub | `high-impact-student-projects-hub` | `41965eca…` | ✅ |

#### Pending

| Hub | Status |
|-----|--------|
| **FAST-NUCES Resources** | Meta block prepared; full `index.html` ~92KB — connector full-file replace deferred to avoid risk. Apply the standard OG/Twitter block after the existing description meta, then deploy. |

### Safety rules (do not violate)

1. Do **not** force incomplete HTML overwrites on large hubs.
2. Prefer additive head/meta patches; never destroy body/CSS/JS.
3. Re-verify live pages after GitHub Pages deploy before marking done.
4. Shared cover image is temporary — plan hub-specific previews later.
5. Document every hub fix here so the next session does not re-audit completed pages.

### Next steps after FAST is patched

1. Live re-check FAST OG tags
2. Optional: hub-specific 1200×630 preview images
3. Final cross-page consistency pass (title/description vs on-page H1)
4. Close Social Preview phase in this log


## University Coursework Demo Continuation — 17 Dec 2026

- **Artificial Intelligence Project:** closed for this demo pass — the repository README only points to `AI Complete project.docx`; the document could not be located, so no implementation was guessed or fabricated.
- **Bus Schedule Optimizer:** browser preview added at `demos/university-bus-schedule/`; case study added at `projects/university-bus-schedule.html`; linked from the demos gallery and university archive.
- Preview scope is intentionally disclosed: two-variable corner-point LP, Hungarian assignment, and North-West Corner / Least-Cost transportation initial allocation. Original Python/Pygame source remains authoritative; the preview does not execute the original runtime or MODI optimization.

- **Operations Research:** first browser demo was found to be too simplified and was revised on 17 Dec 2026 to follow all 14 Python menu options with actual inputs/calculations: graphical LP, Simplex tableau pivots, Big M pivots, tableau sensitivity indicators, primal-to-dual conversion, source-style assignment reduction, Northwest Corner, Least Cost, VAM, binary ILP branch-and-bound, min/max stage-wise DP, 0/1 and fractional knapsack, and TSP branch-and-bound. Case-study wording updated to match. The Python source is the fuller implementation; C++ contains placeholders for several options.\n\n- **Probability Semester Project:** added browser companion at `demos/university-probability-statistics/` and case study at `projects/university-probability-statistics.html`; linked from demos gallery and university archive. It follows the R/Shiny app's six workflows: overview, regional averages, Radiant comparison, win-rate bins, manual player-score equation/normal distribution, and summary statistics. The source repository does not include its referenced `valo` dataset or `Picture2.png`; preview labels its small sample as illustrative and accepts CSV uploads rather than fabricating the original 85,000+ records.

- **Snake Game:** added a responsive browser adaptation at `demos/university-snake-game/` and case study at `projects/university-snake-game.html`; linked from the demos gallery and university archive. Based on the original NASM x86 Assembly source: 320×200 retro-style board, arrow/touch controls, food +10, growth, three lives, wall/self collision, pause and 120-segment win condition. Browser version is a gameplay recreation, not a DOS emulator; original attribution to Lukasz (Cepa) Cepowski (2004) is retained.
