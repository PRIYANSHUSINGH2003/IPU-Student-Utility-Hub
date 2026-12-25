import { useState } from 'react'
import { calculateAttendancePlan, formatNumber } from '../lib/calculations.js'
import Icon from './Icons.jsx'

export default function Attendance() {
  const [attended, setAttended] = useState('28')
  const [held, setHeld] = useState('40')
  const [upcoming, setUpcoming] = useState('12')
  const [target, setTarget] = useState('75')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function calculate(event) {
    event.preventDefault()
    const next = calculateAttendancePlan({ attended, held, upcomingClasses: upcoming, targetPercentage: target })
    if (!next.valid) {
      setResult(null)
      setError(next.error)
      return
    }
    setError('')
    setResult(next)
  }

  function reset() {
    setAttended('')
    setHeld('')
    setUpcoming('')
    setTarget('75')
    setResult(null)
    setError('')
  }

  return (
    <div className="page-stack">
      <section className="page-intro compact-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> ATTENDANCE PLANNER</div>
          <h1>Know where your <span>attendance stands.</span></h1>
          <p>Check your current attendance, model upcoming classes, and estimate how many classes you need to attend to reach your target.</p>
          <div className="intro-trust-line"><Icon name="shield" size={15} /> Browser-only calculation · No login · No data upload</div>
        </div>
        <div className="intro-illustration planner-illustration" aria-hidden="true">
          <div className="planner-orbit orbit-one" />
          <div className="planner-orbit orbit-two" />
          <div className="planner-illustration-card attendance-illustration-card">
            <Icon name="calendar" size={31} />
            <strong>75%</strong>
            <span>Illustrative target</span>
            <div className="illustration-progress"><span /></div>
            <small>Track the semester as it moves</small>
          </div>
        </div>
      </section>

      <div className="planner-layout">
        <section className="tool-card planner-card">
          <div className="tool-card-heading">
            <div>
              <div className="section-kicker">Attendance calculator</div>
              <h2>Calculate your attendance plan</h2>
              <p>Enter aggregate class counts across all courses from your official attendance record, not a single course percentage.</p>
            </div>
            <div className="tool-icon"><Icon name="calendar" size={22} /></div>
          </div>
          <form className="planner-form" onSubmit={calculate} noValidate>
            <div className="form-grid two-columns">
              <label className="field">
                <span className="field-label">Total classes attended (all courses)</span>
                <input className="text-input" type="number" min="0" step="1" inputMode="numeric" placeholder="e.g. 28" value={attended} onChange={(event) => { setAttended(event.target.value); setResult(null) }} />
              </label>
              <label className="field">
                <span className="field-label">Total classes held (all courses)</span>
                <input className="text-input" type="number" min="1" step="1" inputMode="numeric" placeholder="e.g. 40" value={held} onChange={(event) => { setHeld(event.target.value); setResult(null) }} />
              </label>
              <label className="field">
                <span className="field-label">Expected upcoming classes</span>
                <input className="text-input" type="number" min="0" step="1" inputMode="numeric" placeholder="e.g. 12" value={upcoming} onChange={(event) => { setUpcoming(event.target.value); setResult(null) }} />
                <span className="field-hint">How many further classes do you expect before the attendance check?</span>
              </label>
              <label className="field">
                <span className="field-label">Target attendance</span>
                <div className="input-with-suffix">
                  <input className="text-input" type="number" min="70" max="100" step="0.1" inputMode="decimal" value={target} onChange={(event) => { setTarget(event.target.value); setResult(null) }} />
                  <span>%</span>
                </div>
                <span className="field-hint">The general requirement is 75%; 70% is the minimum examination floor under revised Ordinance 11.</span>
              </label>
            </div>
            {error && <div className="form-error" role="alert"><Icon name="info" size={16} /> {error}</div>}
            <div className="form-actions">
              <button className="button button-primary" type="submit">Calculate attendance <Icon name="arrowRight" size={16} /></button>
              <button className="button button-secondary" type="button" onClick={reset}><Icon name="reset" size={15} /> Reset</button>
            </div>
          </form>
          {result && (
            <section className="attendance-result" aria-live="polite">
              <div className="attendance-current">
                <span>Current attendance</span>
                <strong>{formatNumber(result.currentPercentage)}%</strong>
                <div className="attendance-track"><span style={{ width: `${Math.min(100, result.currentPercentage)}%` }} /></div>
                <small>{result.attended} attended out of {result.held} held</small>
              </div>
              <div className={`attendance-floor-note ${result.canReachMinimumExamFloorWithinUpcoming ? 'floor-reachable' : 'floor-risk'}`}>
                {result.canReachMinimumExamFloorWithinUpcoming
                  ? `The entered upcoming classes can bring your aggregate to the ${result.minimumExamFloor}% minimum examination floor. The general 75% attendance requirement remains; a higher programme-specific requirement may apply.`
                  : `Even attending every entered upcoming class leaves you below the ${result.minimumExamFloor}% aggregate floor in revised Ordinance 11. Contact your institute immediately about your official status.`}
              </div>
              <div className="attendance-result-grid">
                <div><span>Projected if you attend all upcoming classes</span><strong>{formatNumber(result.projectedIfAllAttended)}%</strong></div>
                <div><span>Classes to attend consecutively to reach target</span><strong>{result.currentMeetsTarget ? 'Already met' : result.consecutiveToTarget === null ? 'Not attainable at 100%' : result.consecutiveToTarget}</strong></div>
                <div><span>Upcoming classes you could miss and still reach target</span><strong>{result.maxMissableUpcoming === null ? 'Not reachable in this period' : result.maxMissableUpcoming}</strong></div>
              </div>
              <p className="planner-result-footnote">{result.currentMeetsTarget ? `You currently meet the entered ${formatNumber(result.targetPercentage)}% target. Future absences can still reduce the percentage.` : result.canReachWithinUpcoming ? `Attending at least ${result.consecutiveToTarget} consecutive classes is the mathematical estimate to reach the target. Use the aggregate across all courses and confirm the official register.` : 'Even attending every class in the entered upcoming period will not reach the selected target. If your projected aggregate remains between 70% and 74.99%, any condonation is discretionary and not guaranteed.'}</p>
            </section>
          )}
        </section>
        <aside className="planner-side-column">
          <div className="side-note-card">
            <div className="side-note-icon"><Icon name="info" size={18} /></div>
            <h3>What Ordinance 11 says</h3>
            <p>For programmes covered by revised Ordinance 11, clause 9.1 states a minimum 75% aggregate attendance across all courses taken together in a semester. An aggregate below 70% does not qualify for the semester-end examination under that ordinance. The Dean, Principal or Director may condone a shortage up to five percentage points for recorded individual reasons.</p>
            <a className="inline-source-link" href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">Read the revised ordinance <Icon name="external" size={12} /></a>
          </div>
          <div className="side-note-card soft-blue-card">
            <div className="side-note-icon"><Icon name="shieldCheck" size={18} /></div>
            <h3>Important limitation</h3>
            <p>Condonation is discretionary, not guaranteed. Under clauses 9.2–9.3, a student formally detained for attendance shortage may have to take re-admission and repeat all courses of that semester; appearing for an examination while detained can make the result null and void. This calculator does not determine formal detention. Your syllabus or statutory regulator may specify additional requirements.</p>
            <p><strong>Weekend programme warning:</strong> GGSIPU Ordinance 25, clause 8, sets a separate 70% aggregate attendance requirement and says a student below 65% cannot appear in the semester-end examination. This planner's 70% examination-floor result is based on Ordinance 11; do not use that result to determine weekend-programme exam eligibility. Check the ordinance and your programme scheme.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
