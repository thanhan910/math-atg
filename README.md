# Arithmetic tensor geometry · lecture reader

A chat-style reader for a slow, complete course that starts at "what is a matrix?" and continues through the arithmetic tensor geometry (ATG) preprint to four applications. The interface follows the layout of ChatGPT and Claude desktop: a compact sidebar, a centred reading column, a composer at the bottom, a charcoal theme by default with a light mode, and 14 px body text in a book serif.

Lectures render Markdown (lists, tables, links), LaTeX via KaTeX, highlighted code with a copy button, Mermaid diagrams, coloured definition/theorem/claim callouts, quick checks with answer checking, and interactive labs.

## Open the course

With Node.js 22 or later, run once:

```powershell
npm install --ignore-scripts
```

This installs `katex`, `markdown-it` and `mermaid` from registry.npmjs.org. Then double-click **Open lectures.cmd**, or run `npm run build` and open `reader.html`. The build inlines KaTeX, markdown-it, Mermaid and all fonts, so `reader.html` is a single self-contained file of about 6 MB that works offline.

For live editing run `npm start` and open http://127.0.0.1:4173. The server rereads the Markdown on every refresh.

Without `node_modules`, the build falls back to a portable renderer (native MathML and simple SVG flowcharts) that handles most of the course.

## The 18 stages and 121 lectures

| Stage | Topic | What it builds |
| --- | --- | --- |
| 1 | Linear algebra | Vectors, independence, rank, dimension and determinants |
| 2 | Matrix decomposition | How complicated matrices arise from simple rank-one pieces |
| 3 | Tensors | Arrays with three or more indices and the tensor product |
| 4 | Tensor rank | Growth rates, rank, border rank, restrictions and subrank |
| 5 | Tensor networks | Connecting tensors by shared indices and bounding cut ranks |
| 6 | Number theory | Divisibility, primes and modular arithmetic |
| 7 | Abstract algebra | Groups, rings, fields, polynomials, modules and quadratic reciprocity |
| 8 | p-adic numbers | Measuring size by divisibility: valuations, Z_p and Q_p |
| 9 | Arithmetic geometry | Number fields, places and heights, then conics, varieties and elliptic curves |
| 10 | Arithmetic tensor geometry | Two errors, fixed-cut rank, triangle constructions, spectral points, distances and an outline of the main proof |
| 11 | Convex geometry | Projections, cut integrals, exact cost on a line and shared wire layouts |
| 12 | Asymptotic spectrum | Semirings, Strassen duality, exact interpolation of W powers and the Shannon capacity of graphs |
| 13 | Entropy and quantum functionals | Reduced matrices, single-site weights, slice rank, subrank bounds and cap sets |
| 14 | Adeles and comparison | Weak approximation, tensor heights, small integer solutions, rank loss at primes and local comparison gaps |
| 15 | Algebraic independence | Polynomial relations, transcendence bases, the Jacobian test and an explicit transcendental number |
| 16 | Periods and Hodge structures | Integrating along cycles, filtrations, rational tensors of type (1,1) and maps of a torus |
| 17 | Reading applications | Matrix multiplication, Schanuel, abc for integers and polynomials, and the rank part of BSD |
| 18 | Research | Open questions and reading the manuscript |

The first 10 stages form the core. Follow stages 11–13 for geometry and complexity or 14–16 for arithmetic and periods. Stage 17 separates worked deductions from the claims in four manuscripts, and stage 18 plans a reading of the preprint. Each lecture includes a check and a worked exercise.

A **short route** of 50 lectures leads to the statement of the main theorem and the outline of its proof. Its lectures carry a dot in the sidebar and a badge above the title, and the course map shows the next one to read. The list is `shortRoute` in `src/reader.js`. Keep it in course order.

Open **Course map** in the sidebar for a diagram of how the stages and topics depend on each other, and the same table with your progress. The arrows live in `topicMap` in `src/reader.js`.

## Established mathematics versus preprint claims

Every lecture carries a label:

- **Established**: standard, reviewed mathematics.
- **Elementary proof**: proved in full in the course (for example, the fixed-cut bound and the exact single-term triangle rate in stage 10).
- **Model definitions**: definitions taken from the ATG preprint.
- **Preprint claim**: stated in the preprint and not verified here. Such statements also sit in amber "Preprint claim · not verified here" callouts.
- **Research**: questions to investigate, not results.

The ATG material follows the December 11, 2026 edition of [Arithmetic tensor geometry](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026). The course does not verify the full preprint.

## Routes through stage 10

Start at [the ATG overview](https://thanhan910.github.io/math-atg/#atgintro) and choose a route in either language.

- For the proof, follow the three matrix steps through [block selection](https://thanhan910.github.io/math-atg/#onecut).
- For the construction, start with [subrank](https://thanhan910.github.io/math-atg/#subrank), then try [projecting a triangle](https://thanhan910.github.io/math-atg/#geometry) and [testing three local maps](https://thanhan910.github.io/math-atg/#triangle-rate).
- For the manuscript, the [spectral points lecture](https://thanhan910.github.io/math-atg/#spectral) explains the sum rule and derives the asymptotic bound assuming Theorem 1.1. The [proof outline](https://thanhan910.github.io/math-atg/#proof-outline) describes how the preprint argues for that theorem. The general stability inequality remains unverified here.

## How to study

Ctrl+K searches all lectures. The **EN / VI** switch in the top bar changes the whole course, interface included, between English and Vietnamese, and keeps your place. The sun or moon button beside it switches between dark and light. **Aa** changes language, theme (charcoal, light or system), font (book serif or chat sans) and text size. Try each quick check before opening the hint. Bookmarks, notes, completion and reading position are stored in the browser's local storage. The composer at the bottom is a local study guide: it finds passages in the course by keyword and links to them. It does not call any model or service.

## Authoring

Each stage is one file in `lectures/`. The first line is `# N. Stage title | goal`. Each lecture starts with `## Title | id | Vietnamese title | Level`. Separate blocks with blank lines. Use inline $...$ math in section headings. The page outline reuses the rendered heading, while study-guide jumps match its original source.

The Vietnamese edition lives in `lectures/vi/`, one file per stage with the same file name. Its headers read `# N. Tên chặng | mục tiêu` and `## Vietnamese title | id | English title | Level`, with the id and level unchanged. Each Vietnamese lecture must mirror its English one: the same math, callouts, checks, exercises, labs and diagrams in the same order. Check answers keep the English answer and may add Vietnamese alternatives after `|`. `npm test` fails when a lecture has no translation or the two versions drift apart. A lecture without a translation is shown in English with a notice.

````text
## An example | example | Một ví dụ | Established

One opening paragraph.

:::definition Square
The **square** of $x$ is $x\cdot x$.

### A calculation

$$3^2=9.$$

- Lists and | tables | work.

```python
print(3 ** 2)  # 9
```

```lab
rank
```

:::check
What is $3^2$?
Multiply three by itself.
The product is nine.
9

:::exercise
Can a different real number have the same square?
Try the other sign.
Yes. $(-3)^2=9$.
````

Callout kinds: `definition`, `theorem`, `proof`, `example`, `note`, `warning`, `claim`. Each check and exercise field is one line. Several accepted answers are separated by `|`. Register new labs in `src/labs.js`.

## Fonts

Headings, text, controls and diagram labels share one font, set by `--font` in `src/style.css`. Code stays monospaced and formulas use KaTeX's own fonts.

| Setting | First choice | Bundled fallback |
| --- | --- | --- |
| Book serif (default) | Anthropic Serif, if installed on the device | Source Serif 4 |
| Chat sans | Anthropic Sans, if installed on the device | Inter |

Anthropic's typefaces are proprietary, so their files must not be added to this repository. Source Serif 4 and Inter are under the SIL Open Font License. Their files, licences and `@font-face` rules are in `fonts/`, and both cover Vietnamese.

## Validation

`npm test` runs the Node tests: course structure, rendering with the real KaTeX and markdown-it, every check answer, links, labs and their arithmetic, persistence and the study guide.

`npm run test:browser` writes `test-reader.html`. Opening it renders every lecture in a real browser, checks KaTeX layout, Mermaid output, labs at slider extremes, answers, horizontal overflow, bookmarks, the course map and the study guide, then prints PASS or FAIL. Run it at desktop and phone widths.

## Publishing

`.github/workflows/pages.yml` tests, builds and publishes the reader to GitHub Pages on every push to `main` of a public repository, and skips private ones. It needs **Settings → Pages → Source: GitHub Actions**. `npm run build:site` writes the same files to `site/`, including the licence notices of the bundled libraries. A Pages site on a personal account is visible to anyone with the link, even when the repository is private.
