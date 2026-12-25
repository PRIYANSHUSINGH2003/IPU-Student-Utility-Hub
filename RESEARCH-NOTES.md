# Research notes — IPU Student Utility Hub

Reviewed: 25 December 2026

This is a concise record of primary-source findings used to shape the app. It is not legal or official university advice.

## GGSIPU academic rules

**Revised Ordinance 11 notification**  
https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf

- Notification dated 29 December 2023; Board of Management 80th meeting held 3 November 2023; revised Ordinance 11 applicable from academic session 2023–24.
- Applicability: semester-system Bachelor's/Master's degree and UG/PG Diploma programmes, except programmes covered by a separate ordinance.
- Clause 9.1: 75% aggregate attendance across all courses taken together in a semester; shortage up to five percentage points may be condoned for recorded individual reasons at the specified authority's discretion; aggregate below 70% is not eligible for the semester-end exam. Additional syllabus/scheme or statutory regulatory-body requirements may apply.
- The same official PDF then contains separate Ordinance 25 for weekend programmes. Clause 8 states a 70% aggregate attendance requirement for that programme category and says a student below 65% cannot appear in the semester-end examination. Do not apply Ordinance 11's 70% examination floor to weekend programmes.
- Clause 10.3: guidance distribution for theory and practical/laboratory/studio courses is 40% continuous teacher evaluation / 60% semester-end exam; the programme scheme prescribes the detailed distribution. Other components may be separately prescribed.
- Clause 11.2: rechecking application can be made within two weeks after result declaration with prescribed fee; scope is checking that all questions/parts were marked and totaling is correct, not fresh evaluation.
- Clause 11.3: failed course reappearance is available in subsequent years when the course is offered, within maximum programme duration, through School/Institute with prescribed fee.
- Clause 13: SGPA/CGPA are credit-weighted from course grade points; audit papers are excluded; GPAs rounded to two decimal places; CGPA × 10 is deemed percentage equivalence for covered programmes.

## Official university services

https://examdept.ggsipu.ac.in/  
The official Examination Department page provides destinations for notices, datesheets, results, regulations, and NAD/digital academic record information. The hub therefore links to official destinations instead of copying notices into an unofficial database.

The main university academic-calendar page listed the 2026–27 academic calendar with an upload date of 1 July 2026 when checked on 25 December 2026. The official result-information page listed result notices uploaded through 24 December 2026 when checked on the same date. These dates are research snapshots, not live status claims in the app; the site sends students to the official pages to verify current notices.

- Academic calendar: https://www.ipu.ac.in/acadcalendar.php
- Result information: https://www.ipu.ac.in/exam_results.php

## Competition and differentiation

Public IPU calculators already offer grade/credit-based weighted calculations and separate SGPA/CGPA tool destinations. OpenCGPA's GGSIPU page, for example, exposes separate paths for CGPA, percentage conversion, SGPA-to-CGPA, and target CGPA, and presents its grading table and source references on-page. Another public benchmark is cgpa.app. A calculator alone is easy to copy and does not give a student a strong reason to return. This build therefore gives course-wise SGPA its own crawlable route and extends the workflow with attendance planning, editable weighted-marks estimation, current official resource links, and clause-specific student guidance.

Benchmarks: https://opencgpa.com/ipu and https://cgpa.app/p/ipu-cgpa-calculator.html

The competitor pages are independent products, not official GGSIPU sources. Their page structure is useful as a product benchmark; their academic rule wording should not replace the University's current ordinance. The hub's differentiation should come from transparent assumptions, accurate source links, useful end-to-end workflows, privacy, and accessible mobile behaviour.

## Google Search / usability guidance

- Google's people-first guidance prioritizes a satisfying answer for the intended audience and warns against mass-producing search-first pages. Do not create near-duplicate pages just to target keyword variations.
- Google mobile-first indexes using the mobile version of the content; use responsive design and ensure mobile contains the same meaningful content.
- Google recommends unique, concise, descriptive page titles and accessible, crawlable pages.
- Google processes JavaScript in crawling, rendering, and indexing phases. Static prerendered HTML is used here so every route starts with meaningful page content rather than an empty app shell. Test the published route with URL Inspection.
- Good Core Web Vitals thresholds: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. These are targets only; the site needs actual field/lab measurement before making any performance claims.
- Search Console Performance should be reviewed by both Pages and Queries. Some low-volume queries are anonymized and omitted from the table while still contributing to chart totals, so a blank query table alone cannot establish that no searches occurred or that indexing is broken.
- Netlify now documents an optional prerender extension for JavaScript SPAs. This project already creates route HTML at build time; do not add a second prerendering layer without comparing output and testing canonical/meta tags, caching, and bot responses.

## Product engagement principles

- Keep the first task visible immediately: CGPA conversion on the homepage, with standalone course SGPA and attendance routes. Avoid hiding primary tools inside accordions or multi-step onboarding.
- After a calculation, show the assumptions, formula source, and one logical next action. A result without a clear next step is a dead end.
- Make every student workflow short: input → result → explanation → official source or next tool.
- Use privacy-safe feedback. Ask which tool or instruction was confusing, never request roll numbers, credentials, result screenshots, CGPA values, or grade-card uploads.
- Add print/save locally only after testing on actual student phones. A future PWA/offline shell may help on unreliable connections, but measure demand before adding complexity.
- Ask 5–10 students across different programme types to complete realistic tasks and record task completion, confusion, and device issues—not their academic records.

References:
- https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/appearance/page-experience
- https://developers.google.com/search/docs/appearance/core-web-vitals
- https://support.google.com/webmasters/answer/17010961


## Student support and result-discrepancy workflow (25 December 2026)

A further product gap is that a calculator cannot help when a student finds a discrepancy in a declared result or needs to know where to raise an academic concern. The new `/student-support` page is designed as a signposting tool, not an online grievance submission system.

Primary sources checked:

- Revised Ordinance 11, clause 11.2: https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf — an application for rechecking may be made within two weeks from the date of result declaration on payment of prescribed fees. The ordinance defines rechecking as verifying that all questions and sub-parts were marked and marks totalled; it does not describe a fresh academic re-evaluation.
- GGSIPU USGRC page: https://ipu.ac.in/usgrcmain.php — publishes the committee contact, grievance guidelines, and application-format link. At the time checked, the page listed `usgrc [AT] ipu.ac.in` and phone `+91-25302998`. The app normalises the email address and uses the published phone digits; students are told to re-check the official page before submitting information.
- USGRC guidelines: https://ipu.ac.in/usgrc/usgrcguidelines.pdf — the published sequence advises students to first approach the relevant institution/college or University School/department committee or office. If unresolved, the student may represent the matter to the University USGRC and include the earlier committee's disposal/decision. The official process and application format take precedence over the site's editable letter outline.
- Current committee order: https://www.ipu.ac.in/Pubinfo2026/nt131020260346.pdf — GGSIPU order dated 13 October 2026 reconstituting the University Students Grievances Redressal Committee.
- Official Contact Us page: https://ipu.ac.in/Contact_Us.php — used as a second official contact directory, while the USGRC's own page remains the source for the committee phone.

Implementation notes:

- `StudentSupport.jsx` adds a two-week date-reference helper and labels it as a calculation only, not a definitive deadline. Actual notices, holidays, programme rules, submission channel, fees, and directions from the concerned office must be checked.
- The page explains the difference between rechecking and fresh evaluation, shows the escalation steps supported by the published guideline, and links to the official application format.
- The copied representation outline is local-only and explicitly not the official form. It tells students not to include passwords or OTPs. No documents or grievance details are submitted to this website.
- The CGPA result view now also shows an indicative Ordinance 11 division band. Clause 13's division placement is conditional on successful completion and meeting the programme's minimum CGPA for degree award, so the UI states that it is not a degree-award eligibility check. CGPA 10 Exemplary Performance additionally requires every course to be passed at first chance and no academic break.

Validation note: 39 unit tests cover the calculation library. The complete Vite production build remains unverified in this environment because project dependencies could not be installed from the package registry.


### Separate weekend-programme attendance rule

The current official Ordinance 11 PDF also publishes a separate Ordinance 25 for weekend programmes. Ordinance 25, clause 8, describes 70% aggregate attendance and says that a student below 65% cannot appear in the semester-end examination. The Attendance Planner is explicitly based on Ordinance 11 for standard semester programmes; its 70% floor must not be used to judge weekend-programme examination eligibility. Source: https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf (Ordinance 25, clause 8).


## Academic-year promotion credit checker (25 December 2026)

Revised Ordinance 11, clause 11.5, requires at least 50% (rounding to full digits) of the total credits of the existing academic year to be obtained for promotion to the next academic year. The same clause describes academic-break treatment when the credit requirement is deficient or a student is detained, limits a student to two academic breaks, and states that admission automatically stands cancelled if another break arises after two have been exhausted. Source: https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf (clause 11.5).

The new `/promotion-checker` tool asks for total credits offered in the academic year and credits earned. It compares earned credits against exactly half of the annual total, while disclosing that the ordinance says 'rounding to full digits' and the programme scheme must determine the official treatment of fractional credits and rounding. The checker is expressly not a complete promotion eligibility decision and does not evaluate detentions, course prerequisites, scheme-specific requirements, or regulator rules.
