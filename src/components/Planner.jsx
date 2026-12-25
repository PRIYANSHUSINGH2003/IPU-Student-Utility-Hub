import { useState } from 'react'
import {
  CONVERSION_FORMULAS,
  calculateRequiredSgpa,
  calculateRequiredSgpaByCredits,
  formatNumber,
  parseBoundedNumber,
} from '../lib/calculations.js'
import Icon from './Icons.jsx'

export default function Planner({ formulaId, onFormulaChange }) {
  const [weighting, setWeighting] = useState('credits')
  const [currentCgpa, setCurrentCgpa] = useState('7.20')
  const [completedCredits, setCompletedCredits] = useState('72')
  const [remainingCredits, setRemainingCredits] = useState('72')
  const [completedSemesters, setCompletedSemesters] = useState('4')
  const [remainingSemesters, setRemainingSemesters] = useState('4')
  const [targetMode, setTargetMode] = useState('cgpa')
  const [target, setTarget] = useState('8.00')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function clearResult() {
    setResult(null)
    setError('')
  }

  function reset() {
    setWeighting('credits')
    setCurrentCgpa('')
    setCompletedCredits('')
    setRemainingCredits('')
    setCompletedSemesters('0')
    setRemainingSemesters('8')
    setTarget('')
    clearResult()
  }

  function calculate(event) {
    event.preventDefault()
    clearResult()

    let targetCgpa = target
    if (targetMode === 'percentage') {
      const percentage = parseBoundedNumber(target, { min: 0, max: 100, label: 'Target percentage' })
      if (!percentage.valid) {
        setError(percentage.error)
        return
      }
      const conversion = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
      targetCgpa = conversion.toCgpa(percentage.value)
      if (targetCgpa < 0 || targetCgpa > 10) {
        setError('This percentage converts to a CGPA outside the 0.00–10.00 range under the selected rule.')
        return
      }
    }

    const calculated = weighting === 'credits'
      ? calculateRequiredSgpaByCredits({ currentCgpa, completedCredits, targetCgpa, remainingCredits })
      : calculateRequiredSgpa({ currentCgpa, completedSemesters, targetCgpa, remainingSemesters })

    if (!calculated.valid) {
      setError(calculated.error)
      return
    }
    setResult(calculated)
  }

  const formula = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
  const isCredits = weighting === 'credits'

  return (
    <div className="page-stack">
      <section className="page-intro planner-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> PLAN YOUR NEXT SEMESTER</div>
          <h1>Turn your goal into a <span>semester target.</span></h1>
          <p>Estimate the average grade point you need across your remaining credits to reach a final CGPA goal.</p>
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
              <p>Use credit totals from your scheme or choose a rough equal-semester estimate.</p>
            </div>
            <div className="tool-icon"><Icon name="target" size={22} /></div>
          </div>

          <div className="mode-switch planner-mode-switch" role="group" aria-label="Planner calculation method">
            <button type="button" className={isCredits ? 'active' : ''} aria-pressed={isCredits} onClick={() => { setWeighting('credits'); clearResult() }}>
              <span className="mode-number">01</span> Credit-weighted
            </button>
            <button type="button" className={!isCredits ? 'active' : ''} aria-pressed={!isCredits} onClick={() => { setWeighting('semesters'); clearResult() }}>
              <span className="mode-number">02</span> Equal-semester estimate
            </button>
          </div>

          <form className="planner-form" onSubmit={calculate} noValidate>
            <div className="form-grid two-columns">
              <label className="field">
                <span className="field-label">Current CGPA</span>
                <div className="input-with-suffix">
                  <input className="text-input" type="number" min="0" max="10" step="0.01" inputMode="decimal" placeholder="e.g. 7.20" value={currentCgpa} onChange={(event) => { setCurrentCgpa(event.target.value); clearResult() }} />
                  <span>/ 10</span>
                </div>
              </label>
              {isCredits ? (
                <>
                  <label className="field">
                    <span className="field-label">Credits already completed</span>
                    <input className="text-input" type="number" min="0" max="1000" step="0.5" inputMode="decimal" placeholder="e.g. 72" value={completedCredits} onChange={(event) => { setCompletedCredits(event.target.value); clearResult() }} />
                  </label>
                  <label className="field full-span">
                    <span className="field-label">Expected credits remaining</span>
                    <input className="text-input" type="number" min="0.01" max="1000" step="0.5" inputMode="decimal" placeholder="e.g. 72" value={remainingCredits} onChange={(event) => { setRemainingCredits(event.target.value); clearResult() }} />
                    <span className="field-hint">Use the total credits still to be counted in your final CGPA, not just the number of subjects.</span>
                  </label>
                </>
              ) : (
                <>
                  <label className="field">
                    <span className="field-label">Completed semesters</span>
                    <input className="text-input" type="number" min="0" max="12" step="1" inputMode="numeric" value={completedSemesters} onChange={(event) => { setCompletedSemesters(event.target.value); clearResult() }} />
                  </label>
                  <label className="field">
                    <span className="field-label">Remaining semesters</span>
                    <input className="text-input" type="number" min="1" max="12" step="1" inputMode="numeric" value={remainingSemesters} onChange={(event) => { setRemainingSemesters(event.target.value); clearResult() }} />
                  </label>
                </>
              )}
              <label className="field">
                <span className="field-label">Your target is</span>
                <select className="text-input select-input" value={targetMode} onChange={(event) => { setTargetMode(event.target.value); clearResult() }}>
                  <option value="cgpa">Final CGPA</option>
                  <option value="percentage">Equivalent percentage</option>
                </select>
              </label>
              <label className="field">
                <span className="field-label">Target {targetMode === 'cgpa' ? 'CGPA' : 'percentage'}</span>
                <div className="input-with-suffix">
                  <input className="text-input" type="number" min="0" max={targetMode === 'cgpa' ? '10' : '100'} step="0.01" inputMode="decimal" placeholder={targetMode === 'cgpa' ? 'e.g. 8.00' : 'e.g. 80.00'} value={target} onChange={(event) => { setTarget(event.target.value); clearResult() }} />
                  <span>{targetMode === 'cgpa' ? '/ 10' : '%'}</span>
                </div>
              </label>
              {targetMode === 'percentage' && (
                <label className="field full-span">
                  <span className="field-label">Percentage conversion rule</span>
                  <select className="text-input select-input" value={formulaId} onChange={(event) => { onFormulaChange(event.target.value); clearResult() }}>
                    {Object.values(CONVERSION_FORMULAS).map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                  </select>
                  <span className="field-hint">The percentage goal is converted back to a target CGPA using the selected rule.</span>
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
              {result.status === 'possible' && <div className="result-status"><span /> Target is mathematically possible</div>}
              {result.status === 'secure' && <div className="result-status"><span /> Current standing is above the target requirement</div>}
              {result.status === 'unreachable' && <div className="result-status"><span /> Target exceeds the 10-point scale</div>}
              <div className="planner-result-number">{result.status === 'secure' ? '0.00' : formatNumber(result.requiredSgpa)}<small> required average SGPA</small></div>
              {result.status === 'possible' && <p>You need to average approximately <strong>{formatNumber(result.requiredSgpa)} SGPA</strong> over your remaining {isCredits ? `${formatNumber(result.remainingCredits)} credits` : `${result.remainingSemesters} semesters`} to reach a final CGPA of {formatNumber(result.targetCgpa)}.</p>}
              {result.status === 'secure' && <p>Your current grade-point total is already above the target contribution required. This is a mathematical cushion, not a guarantee of a final result; remaining credits and programme rules still apply.</p>}
              {result.status === 'unreachable' && <p>This goal would require an average above 10.00 in the remaining period. Consider revising the target or verifying your CGPA and remaining credits.</p>}
              <div className="planner-result-footnote">{isCredits ? `Credit-weighted estimate: ${formatNumber(result.completedCredits)} completed credits + ${formatNumber(result.remainingCredits)} remaining credits.` : 'Equal-semester estimate only. Actual GGSIPU CGPA is calculated using course credits, so semester credits that differ may change the result.'}</div>
            </div>
          )}
        </section>

        <aside className="planner-side-column">
          <div className="side-note-card">
            <div className="side-note-icon"><Icon name="info" size={18} /></div>
            <h3>Why credit weighting matters</h3>
            <p>Ordinance 11 defines CGPA using course credit and grade-point totals. A 4-credit course contributes more than a 2-credit course.</p>
            <div className="mini-formula">Required future average = <span>(Target × total credits − Current × completed credits) ÷ remaining credits</span></div>
            <p>Use the credit-weighted option when you know the values from your programme scheme or grade card.</p>
          </div>
          <div className="side-note-card soft-blue-card">
            <div className="side-note-icon"><Icon name="graduation" size={18} /></div>
            <h3>Planning tip</h3>
            <p>Use your consolidated transcript for current CGPA and check which future courses will count toward the final CGPA. Excluded audit courses should not be added to the credit totals.</p>
            <a className="inline-source-link" href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">Read revised Ordinance 11 <Icon name="external" size={12} /></a>
          </div>
        </aside>
      </div>
    </div>
  )
}
