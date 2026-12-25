import { useState } from 'react'
import { calculatePromotionCreditThreshold, formatNumber } from '../lib/calculations.js'
import Icon from './Icons.jsx'

export default function PromotionChecker() {
  const [totalCredits, setTotalCredits] = useState('24')
  const [earnedCredits, setEarnedCredits] = useState('12')
  const [breaksTaken, setBreaksTaken] = useState('unknown')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function calculate(event) {
    event.preventDefault()
    const next = calculatePromotionCreditThreshold({
      totalYearCredits: totalCredits,
      earnedYearCredits: earnedCredits,
      academicBreaksTaken: breaksTaken,
    })
    if (!next.valid) {
      setResult(null)
      setError(next.error)
      return
    }
    setResult(next)
    setError('')
  }

  function reset() {
    setTotalCredits('')
    setEarnedCredits('')
    setBreaksTaken('unknown')
    setResult(null)
    setError('')
  }

  return (
    <div className="page-stack">
      <section className="page-intro compact-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> ACADEMIC YEAR CREDIT CHECK</div>
          <h1>Understand the credit rule for <span>year promotion.</span></h1>
          <p>Estimate whether your earned credits reach the 50% threshold described in revised GGSIPU Ordinance 11, clause 11.5.</p>
          <div className="intro-trust-line"><Icon name="shield" size={15} /> Browser-only calculation · No login · No student record upload</div>
        </div>
        <div className="intro-illustration planner-illustration" aria-hidden="true">
          <div className="planner-orbit orbit-one" />
          <div className="planner-orbit orbit-two" />
          <div className="planner-illustration-card">
            <Icon name="graduation" size={33} />
            <strong>50%</strong>
            <span>Credit threshold</span>
            <div className="illustration-progress"><span /></div>
            <small>Academic-year reference</small>
          </div>
        </div>
      </section>

      <div className="planner-layout">
        <section className="tool-card planner-card">
          <div className="tool-card-heading">
            <div>
              <div className="section-kicker">Ordinance 11 · Clause 11.5</div>
              <h2>Check your academic-year credits</h2>
              <p>Use the total credits offered in the academic year and the credits earned from your official result/credit record.</p>
            </div>
            <div className="tool-icon"><Icon name="graduation" size={22} /></div>
          </div>

          <form className="planner-form" onSubmit={calculate} noValidate>
            <div className="form-grid two-columns">
              <label className="field">
                <span className="field-label">Total credits offered in this academic year</span>
                <input className="text-input" type="number" min="0.01" max="2000" step="0.5" inputMode="decimal" placeholder="e.g. 24" value={totalCredits} onChange={(event) => { setTotalCredits(event.target.value); setResult(null) }} required />
                <span className="field-hint">Find this total in your programme's Scheme of Teaching and Examination.</span>
              </label>
              <label className="field">
                <span className="field-label">Credits earned in this academic year</span>
                <input className="text-input" type="number" min="0" max="2000" step="0.5" inputMode="decimal" placeholder="e.g. 12" value={earnedCredits} onChange={(event) => { setEarnedCredits(event.target.value); setResult(null) }} required />
                <span className="field-hint">Count credits actually earned, not simply credits attempted.</span>
              </label>
              <label className="field">
                <span className="field-label">Academic breaks already taken (optional)</span>
                <select className="text-input select-input" value={breaksTaken} onChange={(event) => { setBreaksTaken(event.target.value); setResult(null) }}>
                  <option value="unknown">Not sure / not confirmed</option>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
                <span className="field-hint">Only answer from your official academic record.</span>
              </label>
            </div>

            {error && <div className="form-error" role="alert"><Icon name="info" size={16} /> {error}</div>}
            <div className="form-actions">
              <button className="button button-primary" type="submit">Check credit threshold <Icon name="arrowRight" size={16} /></button>
              <button className="button button-secondary" type="button" onClick={reset}><Icon name="reset" size={15} /> Reset</button>
            </div>
          </form>

          {result && (
            <section className="attendance-result" aria-live="polite">
              <div className="promotion-result-heading">
                <span className={`promotion-status ${result.meetsCreditThreshold ? 'meets' : 'short'}`}>
                  <Icon name={result.meetsCreditThreshold ? 'check' : 'info'} size={15} />
                  {result.meetsCreditThreshold ? '50% credit threshold reached' : 'Below the 50% credit threshold'}
                </span>
                <strong>{result.meetsCreditThreshold ? 'Credit threshold met' : `${formatNumber(result.additionalCreditsNeeded)} more credit(s) needed`}</strong>
              </div>
              <div className="attendance-result-grid promotion-result-grid">
                <div><span>50% credit threshold</span><strong>{formatNumber(result.exactHalfCredits)}</strong></div>
                <div><span>Credits earned</span><strong>{formatNumber(result.earnedYearCredits)}</strong></div>
                <div><span>Total credits offered</span><strong>{formatNumber(result.totalYearCredits)}</strong></div>
              </div>
              <p className="planner-result-footnote">The ordinance says 50% of the existing academic year's total credits, with rounding to full digits. This tool compares the credits you enter against the exact 50% value; your programme scheme determines the official treatment of fractional credits and rounding. Confirm the calculation with your programme office.</p>
              {result.hasUsedTwoAcademicBreaks && (
                <div className="form-error promotion-break-warning" role="alert"><Icon name="alertCircle" size={16} /> You indicated that you have already taken two academic breaks. Ordinance 11 limits students to two academic breaks; if another break becomes necessary, the ordinance states that admission may stand cancelled. Contact your School/Institute before taking any action.</div>
              )}
            </section>
          )}
        </section>

        <aside className="planner-side-column">
          <div className="side-note-card">
            <div className="side-note-icon"><Icon name="info" size={18} /></div>
            <h3>What clause 11.5 says</h3>
            <p>For programmes covered by revised Ordinance 11, promotion to the next academic year requires at least 50% of the total credits of the existing academic year, with rounding to full digits. Students who do not meet the required credits are treated as having taken an academic break under the ordinance's process; the clause also sets a maximum of two academic breaks.</p>
            <a className="inline-source-link" href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">Read clause 11.5 in Ordinance 11 <Icon name="external" size={12} /></a>
          </div>
          <div className="side-note-card soft-blue-card">
            <div className="side-note-icon"><Icon name="shieldCheck" size={18} /></div>
            <h3>This is not a promotion decision</h3>
            <p>The checker only estimates the 50% credit condition. It does not check attendance detention, programme-specific credit rules, course pass requirements, statutory regulator conditions, the official rounding method, or your official promotion record. Ordinance 11 says academic breaks are limited to two; the consequences of an additional break are serious. Confirm with your institute.</p>
          </div>
          <div className="side-note-card">
            <div className="side-note-icon"><Icon name="calendar" size={18} /></div>
            <h3>Check the academic calendar</h3>
            <p>Use the official calendar and your institute's notices for promotion/result timelines and any required applications.</p>
            <a className="inline-source-link" href="https://www.ipu.ac.in/acadcalendar.php" target="_blank" rel="noreferrer">GGSIPU academic calendar <Icon name="external" size={12} /></a>
          </div>
        </aside>
      </div>
    </div>
  )
}
