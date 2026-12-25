import Icon from './Icons.jsx'

const resources = [
  {
    category: 'ACADEMIC CALENDAR',
    title: 'University academic calendar 2026–27',
    description: 'Check the official university academic calendar and verify whether your programme has a separate schedule or calendar.',
    href: 'https://www.ipu.ac.in/acadcalendar.php',
    action: 'Open academic calendar',
    icon: 'calendarDays',
    tone: 'violet',
  },
  {
    category: 'EXAMINATION DEPARTMENT',
    title: 'Notices & circulars',
    description: 'Official examination and university notices, including form windows, schedules, and important circulars.',
    href: 'https://examdept.ggsipu.ac.in/notices/',
    action: 'Open official notices',
    icon: 'bell',
    tone: 'blue',
  },
  {
    category: 'RESULTS',
    title: 'Examination results',
    description: 'Browse the examination department’s results list and follow the official result portal link when a notice requires it.',
    href: 'https://examdept.ggsipu.ac.in/results/',
    action: 'Open exam department results',
    icon: 'fileCheck',
    tone: 'green',
  },
  {
    category: 'DATESHEETS',
    title: 'Semester exam datesheets',
    description: 'Find programme-wise UG, PG, and professional course examination schedules from the examination department.',
    href: 'https://examdept.ggsipu.ac.in/datesheets/',
    action: 'Find datesheets',
    icon: 'calendar',
    tone: 'violet',
  },
  {
    category: 'REGULATIONS',
    title: 'Ordinances & exam rules',
    description: 'Read the published regulations and confirm which ordinance applies to your programme and admission year.',
    href: 'https://examdept.ggsipu.ac.in/regulations/',
    action: 'Open regulations',
    icon: 'bookOpen',
    tone: 'amber',
  },
  {
    category: 'ACADEMIC RULES',
    title: 'Revised Ordinance 11 (2023)',
    description: 'Read the revised examination and evaluation ordinance approved in November 2023 and applicable from academic session 2023–24, where it governs your programme.',
    href: 'https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf',
    action: 'Read revised Ordinance 11 PDF',
    icon: 'bookOpen',
    tone: 'amber',
  },
  {
    category: 'ACADEMIC RECORDS',
    title: 'Examination result portal',
    description: 'Use the official result portal if the result notice page directs you there. Keep your credentials private.',
    href: 'https://examweb.ggsipu.ac.in/web/login.jsp',
    action: 'Open result portal',
    icon: 'graduation',
    tone: 'slate',
  },
  {
    category: 'UNIVERSITY RESULT NOTICES',
    title: 'GGSIPU latest result notices',
    description: 'Check the university’s official result notices and upload dates; use the separate result portal when a notice directs you there.',
    href: 'https://www.ipu.ac.in/exam_results.php',
    action: 'Open official result page',
    icon: 'landmark',
    tone: 'blue',
  },
]

const resultSteps = [
  'Open the official result notice and confirm your programme, semester, and examination session.',
  'Read the notice and any linked PDF carefully; do not rely only on a WhatsApp forward or screenshot.',
  'If directed to the result portal, open it from the official university website and enter credentials only on the official domain.',
  'Save your result/grade card and compare course codes, credits, grades, and marks before using the calculators here.',
]

export default function Resources() {
  return (
    <div className="page-stack">
      <section className="page-intro compact-intro resources-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> STUDENT RESOURCE DESK</div>
          <h1>Important IPU links, <span>in one place.</span></h1>
          <p>Reach official examination notices, datesheets, results, and regulations without relying on forwarded links or unofficial groups.</p>
          <div className="resources-trust-note"><Icon name="shieldCheck" size={16} /> Links point to official GGSIPU domains. This hub is independent.</div>
        </div>
        <div className="resources-illustration" aria-hidden="true">
          <div className="resource-folder"><Icon name="folderOpen" size={48} /><span>IPU</span></div>
          <i /><i /><i />
        </div>
      </section>

      <section className="resources-section">
        <div className="section-heading-row">
          <div><div className="section-kicker">Official university destinations</div><h2>Find what you need</h2><p>Each link opens the relevant GGSIPU website in a new tab.</p></div>
          <span className="heading-aside"><Icon name="external" size={14} /> Official links</span>
        </div>
        <div className="resource-card-grid">
          {resources.map((resource) => (
            <article className="resource-card" key={resource.title}>
              <div className={`resource-icon ${resource.tone}`}><Icon name={resource.icon} size={20} /></div>
              <span className="section-kicker">{resource.category}</span>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <a href={resource.href} target="_blank" rel="noreferrer">{resource.action} <Icon name="arrowUpRight" size={15} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="resources-support-banner">
        <div className="source-icon"><Icon name="shieldCheck" size={20} /></div>
        <div><strong>Need help with a result discrepancy or academic grievance?</strong><p>Use the rechecking date helper and find the official GGSIPU grievance contact and escalation guidance.</p></div>
        <a href="/student-support">Open student support <Icon name="arrowRight" size={14} /></a>
      </section>

      <section className="resource-checklist-card">
        <div className="resource-checklist-heading"><span className="resource-icon green"><Icon name="clipboardCheck" size={20} /></span><div><div className="section-kicker">Result day checklist</div><h2>Before you act on a result notice</h2></div></div>
        <ol>
          {resultSteps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}
        </ol>
      </section>

      <section className="official-source-strip">
        <div className="source-icon"><Icon name="info" size={20} /></div>
        <div><strong>We do not mirror or alter university notices.</strong><p>Always confirm the notice date, programme, session, deadline, fees, and eligibility on the official GGSIPU page.</p></div>
        <a href="https://examdept.ggsipu.ac.in/" target="_blank" rel="noreferrer">Official exam department <Icon name="external" size={14} /></a>
      </section>
    </div>
  )
}
