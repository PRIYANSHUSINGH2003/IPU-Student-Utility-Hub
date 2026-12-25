import Icon from './Icons.jsx'

const pageContent = {
  '/about': {
    eyebrow: 'WHO WE ARE',
    title: 'About IPU Student Utility Hub',
    lead: 'A small, independent utility built to make common academic calculations and student checklists easier to understand.',
    icon: 'graduation',
    sections: [
      {
        title: 'Why this hub exists',
        body: 'IPU Student Utility Hub was created as a clean, fast, student-friendly calculation and checklist hub for students of Guru Gobind Singh Indraprastha University (GGSIPU). It brings together CGPA and course-wise SGPA calculations, percentage comparisons, semester target planning, plain-language student guides, and direct links to official examination resources in one place.',
      },
      {
        title: 'Independent, not an official university service',
        body: 'This website is not affiliated with, endorsed by, or operated by GGSIPU or any of its affiliated colleges. It does not issue marksheets, verify academic records, or make eligibility decisions. Official university records and instructions always take precedence.',
      },
      {
        title: 'Designed around privacy and clarity',
        body: 'The tools run in your browser without requiring an account. The interface explains the assumptions behind its calculations and encourages students to verify programme-specific academic rules before using a result in a formal application.',
      },
    ],
  },
  '/privacy': {
    eyebrow: 'YOUR DATA, YOUR DEVICE',
    title: 'Privacy policy',
    lead: 'The calculator is designed to work without collecting your academic information.',
    icon: 'lock',
    sections: [
      {
        title: 'No login and no academic-data upload',
        body: 'No login or signup is required. CGPA, SGPA, credits, target values, and calculator results are processed locally in your browser. This website does not send those values to a backend database or store personal academic records on a server.',
      },
      {
        title: 'Browser storage',
        body: 'The current version does not intentionally save calculator inputs to local storage, cookies, or a user profile. Your entries remain in the active browser session and may be cleared when the page is refreshed or closed.',
      },
      {
        title: 'Analytics and advertising',
        body: 'No analytics or advertising scripts are enabled by default in this project. If analytics or advertising cookies are enabled in a future version, this policy should be updated to identify the providers, explain the data they collect, and describe available consent and opt-out controls before those services are activated.',
      },
      {
        title: 'External websites',
        body: 'Links to GGSIPU and other external websites are provided for convenience. Those websites have their own privacy practices and policies. Review them before sharing information.',
      },
      {
        title: 'Policy updates',
        body: 'This policy may be revised when the website adds new features or integrations. The latest version will be published on this page with an updated effective date.',
      },
    ],
  },
  '/disclaimer': {
    eyebrow: 'PLEASE READ BEFORE RELYING ON A RESULT',
    title: 'Disclaimer',
    lead: 'This website is an informational aid, not an official academic record or eligibility authority.',
    icon: 'shield',
    sections: [
      {
        title: 'Independent student utility',
        body: 'IPU Student Utility Hub is an independent project and is not an official website of Guru Gobind Singh Indraprastha University (GGSIPU), its examination division, or any affiliated institution. It is not authorised to issue, verify, or amend academic records.',
      },
      {
        title: 'Formulas and assumptions',
        body: 'The tools use the conversion method selected on screen and clearly state calculation assumptions. GGSIPU Ordinance 11, Section 13 provides CGPA × 10 as the general percentage equivalence for programmes covered by that ordinance. Some programmes may be governed by a separate ordinance, statutory regulation, or subsequent notification. Check the rule applicable to your programme and admission year. Semester-wise estimates may use equal weighting when credit totals are not supplied.',
      },
      {
        title: 'No guarantee of placement or admission eligibility',
        body: 'Eligibility cutoffs shown by this website are simple numerical comparisons. Recruiters, universities, scholarship providers, and other organisations may apply additional conditions relating to rounding, backlogs, degree completion, subject requirements, or accepted conversion certificates. A calculator result does not guarantee eligibility.',
      },
      {
        title: 'Official records take precedence',
        body: 'Always rely on official GGSIPU circulars, programme ordinances, notices, grade cards, transcripts, and written instructions from the receiving organisation. In case of any difference, the applicable official document takes precedence over this website.',
      },
      {
        title: 'Limitation of liability',
        body: 'Use this utility at your own discretion. The project is provided for general information and convenience without a guarantee that every calculation or guide will apply to every programme or situation. Verify important information with the relevant university or organisation before taking action.',
      },
    ],
  },
}

export default function InfoPage({ path }) {
  const page = pageContent[path] ?? pageContent['/about']

  return (
    <div className="page-stack">
      <section className="page-intro compact-intro legal-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> {page.eyebrow}</div>
          <h1>{page.title.split(' ').slice(0, -1).join(' ')} <span>{page.title.split(' ').slice(-1)}</span></h1>
          <p>{page.lead}</p>
        </div>
        <div className="intro-illustration legal-illustration" aria-hidden="true">
          <div className="legal-orbit"><Icon name={page.icon} size={48} /></div>
          <span className="legal-orbit-dot dot-one" /><span className="legal-orbit-dot dot-two" />
        </div>
      </section>

      <article className="legal-card">
        <div className="legal-updated"><Icon name="clock" size={14} /> Effective date: 25 December 2026</div>
        {page.sections.map((section, index) => (
          <section className="legal-section" key={section.title}>
            <span className="legal-section-number">{String(index + 1).padStart(2, '0')}</span>
            <div><h2>{section.title}</h2><p>{section.body}</p></div>
          </section>
        ))}
      </article>
    </div>
  )
}
