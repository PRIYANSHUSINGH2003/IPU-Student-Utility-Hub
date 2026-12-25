# Deep research addendum — IPU Student Utility Hub

**Research snapshot:** 25 December 2026  
**Purpose:** Turn the project from a one-off grade converter into a dependable, privacy-first academic task desk for GGSIPU students.

This document separates verified facts from product recommendations. It is not an official university publication, and the project is independent of GGSIPU.

## 1. What the deeper review changed

The latest source and competitor review supports five concrete product decisions:

1. Keep the CGPA converter easy to reach from the homepage.
2. Give course-wise SGPA a dedicated URL (`/sgpa-calculator`) rather than hiding it in a tab. Public competitor pages already use separate calculator destinations, so a clear route is a familiar user pattern and gives the route a distinct search intent.
3. Add an attendance planner because the revised Ordinance 11 has consequential aggregate attendance rules; explain the rule and the calculator's limits together.
4. Add a weighted marks estimator, but allow the student to edit the weighting and explain that their course scheme overrides the default.
5. Route students to official results, notices, datesheets, regulations, and calendars rather than copying live notices into an unofficial site.

The project source has these improvements implemented. The 27 calculation tests currently pass. A production Vite build still needs to be run in a network-enabled local environment because package installation in the build environment could not reach the npm registry.

## 2. Live-site deployment check

The deployed homepage was opened on 25 December 2026. The available page title was still “IPU Student Utility Hub | CGPA, SGPA & Student Guides”, while this source package now defines a more specific title that describes the calculator tools. The inspection tool did not return readable body text, so this is not evidence that the page is blank; it is evidence that the new source package has not yet been confirmed on the live domain. The new `/sgpa-calculator` route also could not be independently verified by that fetch. After deploying, use Search Console URL Inspection → Test Live URL and verify the response HTML for each route.

## 3. Verified academic facts used in the product

Primary source: [Revised GGSIPU Ordinance 11](https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf).

- The revised Ordinance 11 notification is dated 29 December 2023, was approved at the Board of Management's 80th meeting on 3 November 2023, and applies from academic session 2023–24 to covered semester-system programmes. Some programmes are governed by separate ordinances.
- Clause 13 sets out credit-weighted SGPA/CGPA, excludes audit papers, rounds grade-point averages to two decimal places, and states CGPA × 10 as the percentage equivalence for covered programmes.
- Clause 9.1 sets a general 75% aggregate attendance requirement across all courses taken together in a semester. It includes discretion to condone up to five percentage points for recorded individual reasons; below 70% aggregate attendance does not qualify a student to appear in the semester-end examination under this ordinance. Programme schemes and regulators may add requirements.
- Clauses 9.2–9.3 describe formal attendance detention consequences, including non-promotion and repeating the courses of that semester with the next batch. The calculator cannot determine whether a university has formally detained a student.
- Clause 10.3 gives a 40% continuous-evaluation / 60% semester-end split for covered theory and practical/lab/studio courses, with the detailed scheme and other course-specific rules taking precedence.
- Clause 11.2 concerns rechecking within two weeks of result declaration. Rechecking verifies that answer parts were marked and marks were totalled; it is not a fresh evaluation.
- Clause 11.3 covers reappearance in a failed course in a subsequent year when the course is offered, subject to programme duration and prescribed procedure.

**Implementation safeguard:** The app labels these as general rules under the revised ordinance and tells students to check the ordinance and scheme applicable to their programme. The alternative `(CGPA − 0.75) × 10` is not described as a universal GGSIPU formula.

## 4. Live official source snapshot

The following were checked on 25 December 2026:

| Official source | What was visible at check time | Product decision |
|---|---|---|
| [Academic calendar](https://www.ipu.ac.in/acadcalendar.php) | 2026–27 University Academic Calendar, uploaded 1 July 2026 | Link to the official page; do not copy the calendar into a static unofficial page |
| [University result information](https://www.ipu.ac.in/exam_results.php) | Results notices listed through 24 December 2026 | Link students to the official live index; do not hard-code “latest result” content |
| [Examination Department](https://examdept.ggsipu.ac.in/) | Official destinations for notices, datesheets, results, regulations, and academic record services | Provide clear resource shortcuts |

This is a dated observation, not a guarantee that the pages will remain unchanged. Check the official pages at the time of use.

## 5. Competitor benchmark: what to learn and what not to copy

[OpenCGPA's GGSIPU page](https://opencgpa.com/ipu) exposes separate paths for CGPA, CGPA-to-percentage, percentage-to-CGPA, SGPA-to-CGPA, and target-CGPA planning. It presents grading tables, rules, sources, and an explicit independent-site disclaimer. [cgpa.app](https://www.cgpa.app/p/ipu-cgpa-calculator.html) is another public IPU calculator benchmark.

**What this means for this project:**

- Separate routes for high-intent tasks are worth having when each page delivers a distinct working tool and explanatory content.
- An academic source table and visible assumptions are part of the product, not a footer afterthought.
- A plain converter is not a durable differentiator. Course-wise SGPA, attendance planning, marks estimation, next-action guidance, and official-resource links add workflow value.
- Do not copy competitor prose, design, or code. The product should differentiate with independently checked current GGSIPU sources and better task completion.

## 6. Google Search Console: how to interpret the screenshot

The supplied Search Console screenshot showed the performance chart for 8–23 December 2026 but no rows in the Top queries table. This alone does not tell us whether Google has discovered or indexed every route.

Google says anonymized queries are omitted from the Queries table to protect privacy, while still contributing to chart totals in ordinary report views. The Search Console Performance report also has a Pages dimension for identifying which pages receive clicks and impressions.

**Recommended diagnostic order:**

1. Search Console → Indexing → Pages: inspect indexed, excluded, and error URLs.
2. Search Console → Sitemaps: confirm `sitemap.xml` was read successfully.
3. URL Inspection → Test Live URL: test the homepage and every important route after deployment.
4. Performance → Search results → Pages: sort by impressions, then inspect low-CTR pages.
5. Performance → Queries: group obvious wording variants with filters; do not interpret a blank table as zero demand.

Do not create dozens of pages from guessed keywords. Use query and page evidence after the deployed routes have had time to collect data.

## 7. Search and content strategy

Keyword themes below are hypotheses, not keyword-volume claims:

- GGSIPU CGPA calculator / IPU CGPA to percentage calculator
- GGSIPU SGPA calculator / IPU course-wise SGPA calculator
- IPU attendance calculator / 75 percent attendance calculator
- IPU target SGPA / target CGPA planner
- GGSIPU rechecking rules / IPU reappear rules
- GGSIPU result notices / IPU academic calendar

Each route should have one primary student task, a descriptive title/H1, input guidance, a real worked example, formula or rule explanation, limitations, a primary official source, and links to the next useful tool. Do not publish a keyword page unless it adds a distinct answer or function.

## 8. Product engagement roadmap

### Do now / before further promotion

- Deploy the new source package and verify every route returns its own prerendered HTML.
- Test the calculators against programme-specific scheme documents and synthetic edge cases.
- Ask 5–10 students from different programme types to finish real tasks on low-end Android and narrow desktop/mobile layouts. Measure task completion and confusion, not their marks.
- Confirm the official-source links still work and clearly distinguish “rechecking” from “re-evaluation”.

### Next release after student feedback

- Add print-friendly calculation summaries (browser print, no third-party PDF API).
- Add an optional local export/import of course rows, initiated by the user. Do not upload or sync records to a server.
- Add a contextual next action after results: compare eligibility, open the relevant official rule, or plan future SGPA.
- Add a privacy-safe feedback control that collects only the tool name and a short issue description; warn users not to include roll numbers, credentials, or marks.

### Later, only if demand is measured

- Add an offline-capable PWA shell if students report connectivity issues or repeat calculator usage.
- Add programme-specific rules only after retrieving the programme's primary ordinance/scheme and checking the calculation against representative grade cards.
- Add Hindi/English language support only with human-reviewed academic wording in both languages.

## 9. Technical SEO and performance checks

- The project has a shared route metadata file, static prerendering, one canonical host, an XML sitemap, robots.txt, and Netlify's SPA fallback.
- The homepage, `/sgpa-calculator`, `/planner`, `/attendance`, `/guides`, `/resources`, `/about`, `/privacy`, and `/disclaimer` each have their own route metadata and prerendered output.
- Google can render JavaScript, but static HTML gives crawlers, previews, and non-JavaScript clients meaningful initial content. Google still requires crawlable links and unique helpful page content.
- Measure Core Web Vitals rather than guessing. Good targets are LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1 at the 75th percentile.
- Keep the page light: no autoplay video, large animation dependency, intrusive modal, or ad near calculator actions. Ad placeholders remain disabled by default.
- The custom build currently uses static prerendering. Netlify also offers a prerender extension for JavaScript SPAs, but do not stack both systems without testing canonical metadata, cache behaviour, and crawler responses.

## 10. Frontend toolchain check (25 December 2026)

Package registry checks show the versions currently selected in the manifest remain on the supported React/Vite/Tailwind lines. The project manifest is aligned to React 19.3.1, Vite 8.4.6, `@vitejs/plugin-react` 6.4.0, and Tailwind CSS / `@tailwindcss/vite` 4.3.5. It pins pnpm 10.34.10, the latest patch in the supported pnpm 10 line; this avoids an unnecessary major package-manager migration while preserving the maintenance fixes in that line. Node 22.16.0 is selected in `.nvmrc` and Netlify config, above the Vite 8 / plugin React 6 minimums. The package lockfile should be generated and committed on the developer's machine after install.

Registry references: [React](https://www.npmjs.com/package/react), [Vite](https://www.npmjs.com/package/vite), [React plugin](https://www.npmjs.com/package/@vitejs/plugin-react), [Tailwind](https://www.npmjs.com/package/tailwindcss), [Tailwind Vite plugin](https://www.npmjs.com/package/@tailwindcss/vite), [pnpm 10 release line](https://www.npmjs.com/package/pnpm).

## 11. Primary research references

- [GGSIPU Revised Ordinance 11 PDF](https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf)
- [GGSIPU Academic Calendar](https://www.ipu.ac.in/acadcalendar.php)
- [GGSIPU Result Information](https://www.ipu.ac.in/exam_results.php)
- [GGSIPU Examination Department](https://examdept.ggsipu.ac.in/)
- [OpenCGPA GGSIPU benchmark](https://opencgpa.com/ipu)
- [cgpa.app IPU calculator](https://www.cgpa.app/p/ipu-cgpa-calculator.html)
- [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google Search Console: Performance report](https://support.google.com/webmasters/answer/17010961)
- [Google Search Console: Query anonymization and dimensions](https://support.google.com/webmasters/answer/17011259)
- [Google: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Netlify: Prerendering](https://docs.netlify.com/build/post-processing/prerendering/)


## 12. Result discrepancy and student grievance workflow (25 December 2026)

The previous release focused on academic planning; the next high-value user journey is what happens after a student finds a result discrepancy or an administrative issue. This is a real workflow that cannot be solved by a calculator, so the app now includes `/student-support`.

### What the official sources say

- Revised Ordinance 11, clause 11.2 permits a rechecking application within two weeks from the result declaration date, with the prescribed fee. It defines rechecking narrowly: verify that all questions/sub-parts were marked and that marks were totalled. It is not a fresh evaluation of answer quality. Source: https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf
- GGSIPU's USGRC page publishes its current information, guidelines, and application-format destination. It lists `usgrc [AT] ipu.ac.in` and phone `+91-25302998` as the committee contact when checked on 25 December 2026. Source: https://ipu.ac.in/usgrcmain.php
- The official grievance guidelines advise beginning with the appropriate college/institute committee or University School/department route. If the issue remains unresolved, a student may approach the University USGRC and should include the previous committee's decision/disposal. Source: https://ipu.ac.in/usgrc/usgrcguidelines.pdf
- A University order dated 13 October 2026 reconstitutes the USGRC. Source: https://www.ipu.ac.in/Pubinfo2026/nt131020260346.pdf

### What changed in the application

1. Added a rechecking date-reference helper. It calculates 14 calendar days from the entered result date but expressly does not guarantee a filing deadline. Current notices and programme-specific instructions must be checked.
2. Added a rechecking-versus-re-evaluation explanation.
3. Added a three-step escalation guide and live links to the USGRC guidelines and prescribed application format.
4. Added an optional copyable representation outline that is labelled as independent and not the official application form. All text is prepared in the browser; the website does not receive it.
5. Added an indicative division band to the CGPA result and copyable result summary. The app warns that official division placement applies only after successful completion and satisfaction of the programme's minimum CGPA/credit requirements.
6. Added `/student-support` to shared page metadata and the sitemap. The site now has 10 prerendered routes.

### Source discipline and limits

The site does not accept grievances, upload supporting documents, or promise a resolution. It does not infer which committee is legally competent for every dispute. Students must use the current official application format and approach the appropriate authority. The two-week helper is a reminder aid only.

The committee contact page displayed phone `+91-25302998`; the number in the site was normalised to `tel:+9125302998`. Confirm this on the official page before use because university contact information can change.

### Validation status

The calculation suite now has 39 passing tests. Sitemap, route metadata, source references, and JSX/JavaScript syntax are checked. A Vite production build and Oxlint run still require a local dependency install; npm registry access was unavailable in this environment.


## 13. Important separate rule for weekend programmes

A close reading of the same official ordinance PDF shows that it also contains a separate Ordinance 25 for weekend programmes. Its clause 8 describes 70% aggregate attendance and says a student below 65% cannot appear in the semester-end examination. This is different from Ordinance 11, clause 9.1 (75% attendance and a 70% examination floor). The Attendance Planner is designed around Ordinance 11; the app now prominently warns weekend students not to use its 70% floor result to infer examination eligibility. Source: https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf (Ordinance 25, clause 8).


## 14. Academic-year promotion checker from Ordinance 11 clause 11.5

Another official student decision point emerged from clause 11.5: promotion to the next academic year depends on earning at least 50% (rounding to full digits) of the total credits of the existing academic year. The clause also describes how credit deficiency or attendance detention can result in an academic break, limits students to two academic breaks, and says admission stands cancelled if a student who has exhausted two breaks faces another occasion requiring a break.

The new `/promotion-checker` route estimates the credit threshold from the annual credit total and credits earned. The arithmetic compares earned credits against exactly half of the annual total. The page discloses that clause 11.5 mentions rounding to full digits and students must confirm how their programme scheme treats fractional credits and rounding. The tool does not assess all promotion requirements, such as attendance detention, programme-specific credit rules, regulator rules, or official decisions.

Source: revised GGSIPU Ordinance 11, clause 11.5: https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf
