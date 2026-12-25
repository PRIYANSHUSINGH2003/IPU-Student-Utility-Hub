# IPU Student Utility Hub

An independent, mobile-first student utility for Guru Gobind Singh Indraprastha University (GGSIPU) students. Built with React 19, Vite 8, and Tailwind CSS 4. All calculator inputs are processed in the browser; no login, student account, or application backend is required.

## What students can do

- **CGPA to percentage:** use the general CGPA × 10 equivalence from the revised GGSIPU Ordinance 11 where that ordinance applies, or choose the clearly labelled alternative only when the applicable official rule specifically requires it.
- **Semester SGPA to CGPA:** calculate an equal-weight estimate when credits are unknown or a weighted estimate when credits are entered for every semester.
- **Course-wise SGPA:** enter course credits and final grade letters to calculate the credit-weighted SGPA. The tool uses the Ordinance 11 grade-point table and reminds students to exclude audit papers.
- **Marks estimator:** combine internal and end-term marks using editable weightages, with an optional target-score calculation. The default 40/60 split follows the revised Ordinance 11 guidance for covered theory and practical/lab/studio courses, but the scheme for a particular course may prescribe a different split or components.
- **Eligibility cutoffs:** compare a calculated percentage against 55%, 60%, 65%, 70%, and 75%. These are arithmetic checks, not placement or admission guarantees.
- **Target SGPA planner:** calculate the required average grade point using completed and remaining credits (recommended), or use an explicitly labelled equal-semester estimate.
- **Attendance planner:** estimate aggregate attendance and upcoming classes, explaining the general 75% requirement, 70% examination floor, and discretionary condonation provisions in revised Ordinance 11. The page separately warns that weekend programmes use Ordinance 25, including a different 65% examination floor.
- **Student guides:** read source-linked guidance on conversion rules, result checking, rechecking, reappear, attendance, and FAQs.
- **Official resource centre:** go to the 2026–27 academic calendar, GGSIPU notices, datesheets, result information, exam portal, regulations, and revised Ordinance 11.
- **Student support desk:** calculate a two-week rechecking date reference, understand the scope of rechecking, follow the University-published grievance escalation sequence, and open the official USGRC guidance/application format. An editable representation outline is provided locally; it is not the prescribed University form.
- **Division band estimate:** show the division bands stated by Ordinance 11 and flag the CGPA 10.00 exemplary-performance conditions. This is not a degree-award eligibility decision.
- **Academic-year promotion credit checker:** compare earned credits with the 50% threshold in clause 11.5 and warn when two academic breaks have already been taken. It tells students to confirm the official rounding and fractional-credit treatment with their programme office. It does not decide overall promotion eligibility.
- Read the About, Privacy Policy, and Disclaimer pages.

## Academic source and scope

The project's primary academic reference is the **revised GGSIPU Ordinance 11** notified on 29 December 2023, approved by the Board of Management at its 80th meeting on 3 November 2023, and applicable from academic session 2023–24. It applies to semester-system bachelor’s/master’s degree and UG/PG diploma programmes except programmes governed by a separate ordinance.

Important provisions used in the calculators and guides:

- Clause 13 specifies credit-weighted SGPA and CGPA; audit papers are excluded. SGPA and CGPA are rounded to two decimal places. Clause 13 also states CGPA × 10 as percentage equivalence for covered programmes.
- Clause 9.1 sets a 75% aggregate attendance requirement across all courses taken together in a semester, allows up to five percentage points of condonation for recorded individual reasons at the discretion of the specified authority, and says aggregate attendance below 70% does not qualify for the semester-end examination. Programme schemes and statutory regulator requirements may add rules.
- Clauses 9.2–9.3 describe consequences after formal attendance detention, including non-promotion and re-admission/repeating all courses of the detained semester with the next batch. The attendance calculator does not determine formal detention.
- Clause 10.3 provides a 40% continuous-evaluation / 60% semester-end split for theory and practical/laboratory/studio courses, while the relevant scheme prescribes component distribution and other course types may have separately approved weightage.
- Clause 11.2 permits an application for rechecking within two weeks after result declaration on payment of the prescribed fee. Rechecking means checking whether questions/parts were marked and marks totalled, not a fresh evaluation.
- Clause 11.3 describes reappearance in a failed course in a subsequent year when the course is offered, subject to the programme's maximum duration and the prescribed application/fee process.
- Clause 11.5 requires at least 50% of the total credits of the existing academic year (with rounding to full digits) for promotion to the next academic year. It describes an academic break when the credit requirement is not met or attendance detention occurs, limits students to two academic breaks, and states that admission stands cancelled if a further break is needed after two have been exhausted.
- Clause 13 lists Third Division (4.00–4.99), Second Division (5.00–6.49), First Division (6.50 or above), and Exemplary Performance (CGPA 10 with every course passed at first chance and no academic break). Division placement is for successful candidates who also meet the programme scheme's minimum CGPA for degree award. The app presents only an indicative band.

**Official primary source:** [Revised GGSIPU Ordinance 11 notification and PDF](https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf).

The alternative `(CGPA − 0.75) × 10` is not presented as a universal GGSIPU rule. Use it only if a later notice, separate programme ordinance, recruiter, or receiving institution explicitly requires it. Weekend and trimester programmes may be governed by separate ordinances. For example, Ordinance 25, clause 8, sets a separate 70% aggregate attendance requirement for weekend programmes and states that students below 65% cannot appear in the semester-end examination; the Attendance Planner's 70% examination-floor output is specifically based on Ordinance 11 and must not be used to judge weekend-programme eligibility.

## Official university destinations

- [GGSIPU Academic Calendar (2026–27)](https://www.ipu.ac.in/acadcalendar.php)
- [GGSIPU Examination Department](https://examdept.ggsipu.ac.in/)
- [Examination notices](https://examdept.ggsipu.ac.in/notices/)
- [Datesheets](https://examdept.ggsipu.ac.in/datesheets/)
- [Results](https://examdept.ggsipu.ac.in/results/)
- [Regulations](https://examdept.ggsipu.ac.in/regulations/)
- [Official result information page](https://www.ipu.ac.in/exam_results.php)
- [Student result portal](https://examweb.ggsipu.ac.in/web/login.jsp)
- [University Students Grievances Redressal Committee (USGRC)](https://ipu.ac.in/usgrcmain.php)
- [USGRC grievance guidelines](https://ipu.ac.in/usgrc/usgrcguidelines.pdf)
- [USGRC application format](https://ipu.ac.in/usgrc/usgrcapplication.pdf)

The hub links to official destinations; it does not scrape, mirror, republish, or claim to monitor live notices.

## Requirements

- Node.js **22.12 or later** (Vite 8 requirement)
- pnpm 10+ recommended

## Run locally

```bash
corepack enable
corepack prepare pnpm@10.34.10 --activate
pnpm install
pnpm dev
```

Open the local Vite URL, normally `http://localhost:5173`.

The first install generates a fresh `pnpm-lock.yaml`; commit it so future dependency installs are reproducible.

## Test, lint, and build

```bash
pnpm test
pnpm lint
pnpm build
pnpm preview
```

Calculation tests use Node's built-in test runner. The latest source handoff was validated with 39 passing calculation tests, JavaScript/JSX syntax parsing, sitemap/robots consistency checks, and metadata checks for all 11 routes. A full Vite production build and Oxlint run still need to be executed locally after installing dependencies; the package registry was unreachable in the generation environment. The build performs:

1. `vite build` to compile the browser application.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` to create a server renderer.
3. `node scripts/prerender.mjs` to emit static HTML for all routes listed below.

## Routes and SEO

The project prerenders these routes with unique page titles, meta descriptions, canonical URLs, Open Graph fields, and WebPage/BreadcrumbList JSON-LD:

- `/` — main CGPA and percentage calculator
- `/sgpa-calculator` — course-wise credit-weighted SGPA calculator and grade-point guide
- `/planner` — credit-weighted/equal-semester target planner
- `/attendance` — attendance calculator
- `/guides` — exam, result, rechecking, and attendance guides
- `/resources` — official GGSIPU resource links
- `/student-support` — rechecking date reference and official grievance support route
- `/promotion-checker` — 50% academic-year credit-threshold estimator
- `/about`, `/privacy`, `/disclaimer` — informational/legal pages

If you add or remove a route, add its title, description, and breadcrumb to `src/lib/pageMetadata.js`, add the matching page render branch in `src/App.jsx`, and update `public/sitemap.xml`. The prerender script imports the shared metadata automatically. Internal navigation uses the History API and Netlify serves the prerendered pages with an SPA fallback for unmatched routes.

## Deploy to Netlify

1. Push the project to GitHub and import the repository in Netlify.
2. Set **Build command** to `pnpm build`.
3. Set **Publish directory** to `dist`.
4. Use Node.js **22.16.0** (configured in `netlify.toml`).
5. Deploy. `public/_redirects` is copied into `dist`; prerendered pages are served directly and unmatched paths fall back to the app shell.

For a manual deploy, run `pnpm build` and deploy the generated `dist/` directory.

## Search Console checklist after deployment

- Open `/sitemap.xml` and submit it under Search Console → Sitemaps.
- Use URL Inspection and Live Test for `/`, `/sgpa-calculator`, `/planner`, `/attendance`, `/guides`, `/resources`, `/student-support`, and `/promotion-checker`.
- In the Performance report, inspect both **Pages** and **Queries**; compare 28-day and 3-month periods, devices, countries, clicks, impressions, CTR, and average position.
- A blank query table by itself does not prove indexing is broken. Check the chart, page-level data, and Page indexing report too.
- Check that the live rendered HTML contains real content and that canonical URLs use the preferred domain.

## Set the canonical domain before deploying

The project currently uses `https://ipu-student-utility-hub.netlify.app`. If your Netlify site name or custom domain differs, update the origin in:

- `index.html`
- `src/lib/pageMetadata.js`
- `public/robots.txt`
- `public/sitemap.xml`

Keep the same preferred HTTPS host in canonical and sitemap URLs. After deployment, submit the sitemap again if URLs change.

## Privacy and advertising

The app does not intentionally persist calculator inputs to local storage, cookies, or a backend. No analytics or advertising provider script is bundled or enabled. Ad placeholder components remain inactive by default. Before enabling analytics or advertising, identify the provider, update the Privacy Policy, and add any required consent controls. Keep ads visually separated from calculator inputs and result actions.

## Project structure

```text
src/
  components/
    AdSlot.jsx
    Attendance.jsx
    Calculator.jsx
    CourseSgpaCalculator.jsx
    Guides.jsx
    Icons.jsx
    InfoPage.jsx
    MarksCalculator.jsx
    Planner.jsx
    PromotionChecker.jsx
    Resources.jsx
    SgpaPage.jsx
    StudentSupport.jsx
    SiteFooter.jsx
    SiteHeader.jsx
  lib/
    pageMetadata.js
    calculations.js
    calculations.test.js
  App.jsx
  App.css
  entry-server.jsx
  index.css
  main.jsx
scripts/
  prerender.mjs
public/
  _redirects
  favicon.svg
  robots.txt
  sitemap.xml
```
