import Icon from './Icons.jsx'

const guides = [
  {
    number: '01',
    category: 'CALCULATION BASICS',
    title: 'How CGPA to Percentage Works for GGSIPU Students',
    intro: 'Understand the conversion rule before entering a percentage cutoff on a placement or higher-study form.',
    content: (
      <>
        <p>Students sometimes apply the CBSE 9.5 multiplier to a university CGPA. That multiplier should not be assumed for GGSIPU degree programmes.</p>
        <p>For programmes covered by GGSIPU Ordinance 11, Section 13 states that <strong>CGPA × 10</strong> is deemed equivalent to percentage of marks. Some programme-specific ordinances, statutory rules, or later university notifications may prescribe a different method, so the applicable rule must be checked before formal use.</p>
        <p>The formula <strong>(CGPA − 0.75) × 10</strong> is also seen in other academic conversion contexts. Do not apply it to a GGSIPU result unless the official rule applicable to your programme or the receiving institution specifically requires it.</p>
        <p>Checking the correct percentage matters for campus placements, off-campus applications, internships, scholarship forms, and higher-study admissions where cutoffs such as 60% or 65% are stated.</p>
        <div className="guide-callout"><Icon name="shield" size={17} /><span>Before submitting a formal application, cross-check the latest GGSIPU circular, your grade card, programme ordinance, and placement-cell instructions. The receiving recruiter or institution may also specify its own equivalence requirements.</span></div>
      </>
    ),
  },
  {
    number: '02',
    category: 'RESULT CHECKLIST',
    title: 'What to Do After Result, Reappear (Back), or Grade Discrepancy',
    intro: 'A practical checklist to follow after a semester result is declared.',
    content: (
      <>
        <ol className="guide-checklist">
          <li><span>1</span><div><strong>Download and verify your result.</strong><p>Check every subject grade, credit, internal mark, external mark, SGPA, and any remarks printed on the result or grade card.</p></div></li>
          <li><span>2</span><div><strong>Check the official notice window.</strong><p>If a subject shows reappear/back or an unexpected grade, check current university notices for rechecking/revaluation, reappear, or improvement form windows and deadlines. Read the notice for the correct process and eligibility.</p></div></li>
          <li><span>3</span><div><strong>Keep your documents ready.</strong><p>Organise admit cards, fee receipts, previous mark sheets/grade cards, and any relevant application or supporting documents before applying.</p></div></li>
          <li><span>4</span><div><strong>Confirm rules from an official source.</strong><p>Do not rely on rumours in unofficial WhatsApp or Telegram groups. Confirm exact rules, fees, forms, and last dates from current GGSIPU notifications or your institute examination office.</p></div></li>
        </ol>
        <div className="guide-callout"><Icon name="info" size={17} /><span>GGSIPU Ordinance 11 includes a rechecking provision, but the latest notice and the ordinance applicable to your programme should be checked for the current process and timeline.</span></div>
      </>
    ),
  },
  {
    number: '03',
    category: 'COMMON QUESTIONS',
    title: 'Frequently Asked Questions (FAQs)',
    intro: 'Quick answers about the calculator, university rules, and how your data is handled.',
    content: (
      <div className="faq-list">
        <div className="faq-item"><strong>Q1: Is this an official Guru Gobind Singh Indraprastha University website?</strong><p>No. This is an independent student utility built to help students do quick calculations and organise checklists. Always verify official rules, schedules, and results on official university channels.</p></div>
        <div className="faq-item"><strong>Q2: Why does my percentage look different from CGPA × 10?</strong><p>For programmes covered by GGSIPU Ordinance 11, Section 13 states CGPA × 10 as the general percentage equivalence. A different figure may appear when a separate programme ordinance, statutory rule, later notification, or a receiving institution's conversion requirement applies. The 0.75 deduction formula should not be assumed without checking the applicable official rule.</p></div>
        <div className="faq-item"><strong>Q3: Are my marks or inputs saved anywhere?</strong><p>No. Calculations happen locally in your browser session and are not uploaded to a backend database by this website. Do not enter sensitive personal identifiers into any public tool.</p></div>
      </div>
    ),
  },
]

export default function Guides() {
  return (
    <div className="page-stack">
      <section className="page-intro compact-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> STUDENT KNOWLEDGE DESK</div>
          <h1>Clear answers for your <span>academic journey.</span></h1>
          <p>Simple explanations and checklists for grade conversion, semester results, and common student questions.</p>
        </div>
        <div className="intro-illustration guide-illustration" aria-hidden="true">
          <div className="guide-sheet"><div /><div /><div /><div /><span><Icon name="check" size={20} /></span></div>
          <div className="guide-float"><Icon name="bookOpen" size={21} /><strong>Quick guides</strong></div>
        </div>
      </section>

      <div className="guide-page-content">
        <div className="guide-page-heading"><div><div className="section-kicker">Read & understand</div><h2>Student guides and FAQs</h2></div><span className="guide-count">{guides.length} guides</span></div>
        <div className="guide-accordion-list">
          {guides.map((guide, index) => (
            <details className="guide-accordion" key={guide.number} open={index === 0}>
              <summary>
                <span className="guide-number">{guide.number}</span>
                <span className="guide-summary-copy"><small>{guide.category}</small><strong>{guide.title}</strong><span>{guide.intro}</span></span>
                <span className="guide-expand"><Icon name="chevronDown" size={18} /></span>
              </summary>
              <div className="guide-body">{guide.content}</div>
            </details>
          ))}
        </div>
      </div>

      <section className="official-source-strip">
        <div className="source-icon"><Icon name="book" size={20} /></div>
        <div><strong>Always verify with the university</strong><p>Read GGSIPU notices and ordinances before relying on any calculation for formal submissions.</p></div>
        <a href="https://www.ipu.ac.in/norms/Ordinance/ordinanc11020815.pdf" target="_blank" rel="noreferrer">Ordinance 11 (PDF) <Icon name="external" size={14} /></a>
        <a href="https://www.ipu.ac.in/" target="_blank" rel="noreferrer">GGSIPU website <Icon name="external" size={14} /></a>
      </section>
    </div>
  )
}
