import { useState } from 'react'
import {
  CONVERSION_FORMULAS,
  calculateRequiredSgpa,
  formatNumber,
  parseBoundedNumber,
} from '../lib/calculations.js'
import Icon from './Icons.jsx'

export default function Planner({ formulaId, onFormulaChange }) {
  const [currentCgpa, setCurrentCgpa] = useState('7.20')
  const [completed, setCompleted] = useState('2')
  const [remaining, setRemaining] = useState('4')
  const [targetMode, setTargetMode] = useState('cgpa')
  const [target, setTarget] = useState('8.00')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function reset() {
    setCurrentCgpa('')
    setCompleted('0')
    setRemaining('6')
    setTarget('')
    setResult(null)
    setError('')
  }

  function calculate(event) {
    event.preventDefault()
    setError('')
    setResult(null)

    let targetCgpa = target
    if (targetMode === 'percentage') {
      const percentageResult = parseBoundedNumber(target, {
        min: 0,
        max: 100,
        label: 'Target percentage',
      })
      if (!percentageResult.valid) {
        setError(percentageResult.error)
        return
      }
      const formula = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
      targetCgpa = formula.toCgpa(percentageResult.value)
      if (targetCgpa < 0 || targetCgpa > 10) {
        setError('This target percentage converts to a CGPA outside the 0.00–10.00 range under the selected formula.')
        return
      }
    }

    const calculated = calculateRequiredSgpa({
      currentCgpa,
      completedSemesters: completed,
      targetCgpa,
      remainingSemesters: remaining,
    })
    if (!calculated.valid) {
      setError(calculated.error)
      return
    }
    setResult(calculated)
  }

  const formula = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
  return (
    <div className="page-stack">
      <section className="page-intro planner-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> PLAN YOUR NEXT SEMESTER</div>
          <h1>Turn your goal into a <span>semester target.</span></h1>
          <p>Estimate the average SGPA you need in your remaining semesters to reach your desired final CGPA.</p>
          <div className="intro-trust-line"><Icon name="shield" size={15} /> Private calculations · No account · No data upload</div>
        </div>
        <div className="intro-illustration planner-illustration" aria-hidden="true">
          <div className="planner-orbit orbit-one" />
          <div className="planner-orbit orbit-two" />
          <div className="planner-illustration-card">
            <Icon name="target" size={33} />
            <strong>8.00</strong>
            <span>Target CGPA</span>
            <div className="illustration-progress"><span /></div>
            <small>Progress starts with a plan</small>
          </div>
          <span className="floating-tag tag-a">SGPA ↗</span>
          <span className="floating-tag tag-b">+0.35 goal</span>
        </div>
      </section>

      <div className="planner-layout">
        <section className="tool-card planner-card">
          <div className="tool-card-heading">
            <div>
              <div className="section-kicker">Target planner</div>
              <h2>Calculate your required SGPA</h2>
              <p>Enter your current standing and the result you want to achieve.</p>
            </div>
            <div className="tool-icon"><Icon name="target" size={22} /></div>
          </div>

          <form className="planner-form" onSubmit={calculate} noValidate>
            <div className="form-grid two-columns">
              <label className="field">
                <span className="field-label">Current CGPA</span>
                <div className="input-with-suffix">
                  <input className="text-input" type="number" min="0" max="10" step="0.01" inputMode="decimal" placeholder="e.g. 7.20" value={currentCgpa} onChange={(event) => { setCurrentCgpa(event.target.value); setResult(null) }} />
                  <span>/ 10</span>
                </div>
              </label>
              <label className="field">
                <span className="field-label">Completed semesters</span>
                <input className="text-input" type="number" min="0" max="12" step="1" inputMode="numeric" value={completed} onChange={(event) => { setCompleted(event.target.value); setResult(null) }} />
              </label>
              <label className="field">
                <span className="field-label">Remaining semesters</span>
                <input className="text-input" type="number" min="1" max="12" step="1" inputMode="numeric" value={remaining} onChange={(event) => { setRemaining(event.target.value); setResult(null) }} />
              </label>
              <label className="field">
                <span className="field-label">Your target is</span>
                <select className="text-input select-input" value={targetMode} onChange={(event) => { setTargetMode(event.target.value); setResult(null) }}>
                  <option value="cgpa">Final CGPA</option>
                  <option value="percentage">Equivalent percentage</option>
                </select>
              </label>
              <label className="field full-span">
                <span className="field-label">Target {targetMode === 'cgpa' ? 'CGPA' : 'percentage'}</span>
                <div className="input-with-suffix">
                  <input className="text-input" type="number" min="0" max={targetMode === 'cgpa' ? '10' : '100'} step="0.01" inputMode="decimal" placeholder={targetMode === 'cgpa' ? 'e.g. 8.00' : 'e.g. 80.00'} value={target} onChange={(event) => { setTarget(event.target.value); setResult(null) }} />
                  <span>{targetMode === 'cgpa' ? '/ 10' : '%'}</span>
                </div>
              </label>
              {targetMode === 'percentage' && (
                <label className="field full-span">
                  <span className="field-label">Percentage conversion rule</span>
                  <select className="text-input select-input" value={formulaId} onChange={(event) => { onFormulaChange(event.target.value); setResult(null) }}>
                    {Object.values(CONVERSION_FORMULAS).map((item) => (
                      <option key={item.id} value={item.id}>{item.label}</option>
                    ))}
                  </select>
                  <span className="field-hint">The planner first converts your percentage goal back to a target CGPA using this rule.</span>
                </label>
              )}
            </div>

            {error && <div className="form-error" role="alert"><Icon name="info" size={16} /> {error}</div>}
            <div className="form-actions">
              <button type="submit" className="button button-primary">Calculate required SGPA <Icon name="arrowRight" size={16} /></button>
              <button type="button" className="button button-secondary" onClick={reset}><Icon name="reset" size={15} /> Reset</button>
            </div>
          </form>

          {result && (
            <div className={`planner-result ${result.status}`} aria-live="polite">
              {result.status === 'possible' && (
                <>
                  <div className="result-status"><span /> Target is mathematically possible</div>
                  <div className="planner-result-number">{formatNumber(result.requiredSgpa)}<small> average SGPA needed</small></div>
                  <p>You need to average approximately <strong>{formatNumber(result.requiredSgpa)} SGPA</strong> across your next {remaining} semester(s) to reach a final CGPA of {formatNumber(result.targetCgpa)}.</p>
                </>
              )}
              {result.status === 'achieved' && (
                <>
                  <div className="result-status"><span /> Target already achieved</div>
                  <div className="planner-result-number">{formatNumber(result.currentCgpa)}<small> current CGPA</small></div>
                  <p>Your current CGPA is already at or above the selected target of {formatNumber(result.targetCgpa)}.</p>
                </>
              )}
              {result.status === 'unreachable' && (
                <>
                  <div className="result-status"><span /> Target exceeds the 10-point scale</div>
                  <div className="planner-result-number">{formatNumber(result.requiredSgpa)}<small> required average SGPA</small></div>
                  <p>This goal would require an average above 10.00 in the remaining semesters. Consider revising the target or checking your current credit-weighted CGPA.</p>
                </>
              )}
              <div className="planner-result-footnote">Estimate assumes each semester has equal weight. Actual university CGPA is credit-weighted and may differ.</div>
            </div>
          )}
        </section>

        <aside className="planner-side-column">
          <div className="side-note-card">
            <div className="side-note-icon"><Icon name="info" size={18} /></div>
            <h3>How this estimate works</h3>
            <p>The planner uses a simple equal-semester model:</p>
            <div className="mini-formula">Required SGPA = <span>(Target × Total − Current × Completed)</span> ÷ Remaining</div>
            <p>It is useful for planning, but it cannot reproduce your official CGPA without semester credit totals or course-level credit data.</p>
          </div>
          <div className="side-note-card soft-blue-card">
            <div className="side-note-icon"><Icon name="graduation" size={18} /></div>
            <h3>Small planning tip</h3>
            <p>Try a realistic target first, then increase it gradually. Review your grade card and programme scheme before making academic decisions.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
