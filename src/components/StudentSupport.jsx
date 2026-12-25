import { useState } from 'react'
import { calculateRecheckingWindow } from '../lib/calculations.js'
import Icon from './Icons.jsx'

const ordinanceUrl = 'https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf'
const usgrcUrl = 'https://ipu.ac.in/usgrcmain.php'
const usgrcGuidelinesUrl = 'https://ipu.ac.in/usgrc/usgrcguidelines.pdf'
const usgrcApplicationUrl = 'https://ipu.ac.in/usgrc/usgrcapplication.pdf'
const usgrcCommitteeOrderUrl = 'https://www.ipu.ac.in/Pubinfo2026/nt131020260346.pdf'

function displayDate(value) {
  if (!value) return '—'
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

function RecheckingWindowTool() {
  const [resultDate, setResultDate] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function calculate(event) {
    event.preventDefault()
    const next = calculateRecheckingWindow({ resultDate })
    if (!next.valid) {
      setResult(null)
      setError(next.error)
      return
    }
    setResult(next)
    setError('')
  }

  return (
    <section className="tool-card support-deadline-card">
      <div className="tool-card-heading">
        <div>
          <div className="section-kicker">RESULT ACTION HELPER</div>
          <h2>Check the two-week rechecking window</h2>
          <p>Enter the date printed on the official result notice. This calculates a date reference from the wording in Ordinance 11, clause 11.2.</p>
        </div>
        <div className="tool-icon"><Icon name="calendar" size={22} /></div>
      </div>

      <form className="support-date-form" onSubmit={calculate} noValidate>
        <label className="field">
          <span className="field-label">Result declaration date</span>
          <input className="text-input" type="date" value={resultDate} onChange={(event) => { setResultDate(event.target.value); setResult(null); setError('') }} required />
          <span className="field-hint">Use the date on the official result notice, not the day you first checked the portal.</span>
        </label>
        <button className="button button-primary" type="submit">Calculate date reference <Icon name="arrowRight" size={16} /></button>
      </form>

      {error && <div className="form-error" role="alert"><Icon name="info" size={16} /> {error}</div>}

      {result && (
        <div className={`support-deadline-result ${result.status}`} aria-live="polite">
          <div>
            <span className="field-label">Two-week reference date</span>
            <strong>{displayDate(result.referenceDate)}</strong>
            <small>14 calendar days after {displayDate(result.resultDate)}</small>
          </div>
          <div className="support-deadline-status">
            {result.status === 'period-open' && <><b>{result.daysRemaining} days</b><span>until the two-week reference date</span></>}
            {result.status === 'reference-date-today' && <><b>Reference date is today</b><span>Contact your institute/exam office immediately.</span></>}
            {result.status === 'period-passed' && <><b>Reference date has passed</b><span>Check the current notice and contact the examination office; do not assume an extension.</span></>}
            {result.status === 'result-date-in-future' && <><b>Result date is in the future</b><span>Check the entered date against the official result notice.</span></>}
          </div>
        </div>
      )}

      <div className="info-note support-legal-note">
        <Icon name="info" size={16} />
        <span>Clause 11.2 says an application for rechecking may be made within two weeks from result declaration, with the prescribed fee. This is date arithmetic, not an official deadline decision. A current notice or programme rule may specify the actual form, route, fee, or additional instructions. Apply early and confirm with your School/Institute.</span>
      </div>
    </section>
  )
}

const emailTemplate = `Subject: Request for assistance regarding [brief issue] – [programme], [semester]\n\nRespected Sir/Madam,\n\nI am requesting assistance regarding the following academic matter.\n\nProgramme and institute: [programme / institute]\nSemester / examination session: [semester / session]\nCourse code (if relevant): [course code]\nRelevant notice or result date: [date]\nBrief facts in date order: [explain what happened, when, and what response you received]\nSteps already taken: [office / institute committee approached and date]\nDocuments attached: [list relevant notices, result/grade card, receipts, previous correspondence]\nRequested assistance: [state the specific action or clarification requested]\n\nI request acknowledgement of this representation and guidance on the applicable next step.\n\nRegards,\n[Your name]\n[Contact details, if required by the official process]`

export default function StudentSupport() {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(emailTemplate)
      setCopyStatus('Template copied to clipboard.')
    } catch {
      setCopyStatus('Clipboard access is unavailable. Select and copy the template above manually.')
    }
  }

  return (
    <div className="page-stack">
      <section className="page-intro compact-intro support-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> STUDENT SUPPORT DESK</div>
          <h1>When a calculator isn't enough, <span>know where to go.</span></h1>
          <p>Find the official rechecking reference, university grievance contacts, and a clear sequence for raising an academic concern. This is an independent guide, not a grievance portal.</p>
          <div className="intro-trust-line"><Icon name="shield" size={15} /> No login · No documents uploaded · Official contacts linked</div>
        </div>
        <div className="intro-illustration legal-illustration" aria-hidden="true">
          <div className="legal-orbit"><Icon name="clipboardCheck" size={48} /></div>
          <span className="legal-orbit-dot dot-one" /><span className="legal-orbit-dot dot-two" />
        </div>
      </section>

      <RecheckingWindowTool />

      <section className="support-explainer-grid">
        <article className="support-info-card">
          <div className="support-card-icon"><Icon name="fileCheck" size={20} /></div>
          <div className="section-kicker">RECHECKING ≠ RE-EVALUATION</div>
          <h2>What clause 11.2 actually covers</h2>
          <p>For programmes covered by revised Ordinance 11, rechecking means verifying whether every question and sub-part was marked and whether marks were totalled correctly. It is not a fresh academic assessment of the answer.</p>
          <a href={ordinanceUrl} target="_blank" rel="noreferrer">Read clause 11.2 in the ordinance <Icon name="external" size={13} /></a>
        </article>
        <article className="support-info-card">
          <div className="support-card-icon support-purple"><Icon name="shieldCheck" size={20} /></div>
          <div className="section-kicker">BEFORE YOU SUBMIT</div>
          <h2>Prepare a clear record</h2>
          <ul>
            <li>Save the official result notice and grade card.</li>
            <li>Write down the programme, semester, exam session, and course code.</li>
            <li>Describe the exact discrepancy and the date you noticed it.</li>
            <li>Keep receipts and copies of previous submissions or replies.</li>
            <li>Never email passwords, OTPs, or portal credentials.</li>
          </ul>
        </article>
      </section>

      <section className="support-route-card">
        <div className="section-heading-row">
          <div><div className="section-kicker">UNIVERSITY GRIEVANCE ROUTE</div><h2>Follow the official escalation sequence.</h2><p>GGSIPU's published USGRC guidance advises students to approach the relevant institution-level or department-level committee/branch first.</p></div>
        </div>
        <ol className="support-route-steps">
          <li><span>01</span><div><strong>Start with the relevant office or college committee.</strong><p>For a college matter, approach the college/institute Student Grievance Redressal Committee or the relevant branch (for example, the examination office for an examination-record issue). For a University School/department matter, use its department/school grievance route.</p></div></li>
          <li><span>02</span><div><strong>Keep the written response or disposal decision.</strong><p>Record when you submitted the representation, whom you contacted, and the reply or decision received. Keep copies of supporting documents.</p></div></li>
          <li><span>03</span><div><strong>Approach the University USGRC if the matter remains unresolved.</strong><p>The published University guidance says unresolved grievances may be represented to the USGRC. It advises enclosing the earlier committee's disposal/decision along with the representation.</p></div></li>
        </ol>
        <div className="support-links-row">
          <a className="button button-primary" href={usgrcUrl} target="_blank" rel="noreferrer">Official USGRC page <Icon name="external" size={14} /></a>
          <a className="button button-secondary" href={usgrcGuidelinesUrl} target="_blank" rel="noreferrer">Read grievance guidelines <Icon name="external" size={14} /></a>
          <a className="button button-secondary" href={usgrcApplicationUrl} target="_blank" rel="noreferrer">Official application format <Icon name="external" size={14} /></a>
        </div>
      </section>

      <section className="support-contact-card">
        <div>
          <div className="section-kicker">UNIVERSITY STUDENTS GRIEVANCES REDRESSAL COMMITTEE</div>
          <h2>Official University support contact</h2>
          <p>The official GGSIPU USGRC page lists this contact information. Check the official page for current procedures and any updated contact details before sending documents.</p>
          <div className="support-contact-details">
            <a href="mailto:usgrc@ipu.ac.in"><Icon name="mail" size={16} /> usgrc@ipu.ac.in</a>
            <a href="tel:+9125302998"><Icon name="phone" size={16} /> +91-25302998</a>
          </div>
          <div className="support-links-row">
            <a className="inline-source-link" href="https://www.ipu.ac.in/Contact_Us.php" target="_blank" rel="noreferrer">Verify contact details <Icon name="external" size={12} /></a>
            <a className="inline-source-link" href={usgrcCommitteeOrderUrl} target="_blank" rel="noreferrer">Committee order · 13 October 2026 <Icon name="external" size={12} /></a>
          </div>
        </div>
        <div className="support-contact-mark"><Icon name="landmark" size={38} /><span>GGSIPU</span><small>Official university contact</small></div>
      </section>

      <section className="support-template-card">
        <div className="tool-card-heading">
          <div><div className="section-kicker">OPTIONAL WRITING AID</div><h2>Prepare a concise representation</h2><p>This is an independent outline, not the University's prescribed form. Use the official application format if the current process requires it.</p></div>
          <div className="tool-icon"><Icon name="clipboardCheck" size={22} /></div>
        </div>
        <pre className="support-template-text">{emailTemplate}</pre>
        <button type="button" className="button button-secondary" onClick={copyTemplate}><Icon name="copy" size={15} /> Copy editable template</button>
        {copyStatus && <p className="support-copy-status" role="status" aria-live="polite">{copyStatus}</p>}
        <div className="info-note"><Icon name="lock" size={16} /><span>Fill placeholders on your own device. Do not send this website your enrollment number, marksheet, password, or identity documents.</span></div>
      </section>

      <section className="support-bottom-note">
        <Icon name="info" size={18} />
        <p><strong>Scope:</strong> The University USGRC guidelines list categories such as admission-policy issues, delayed examinations/results beyond the academic calendar, non-transparent or unfair evaluation practices, scholarship delays, and certain fee/document issues. Whether a particular complaint is accepted depends on the current regulations and facts. Check the official guidelines before submitting.</p>
      </section>
    </div>
  )
}
