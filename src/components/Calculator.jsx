import { useState } from 'react'
import {
  CONVERSION_FORMULAS,
  calculateDirectConversion,
  calculateSemesterCgpa,
  formatNumber,
  getEligibility,
  getOrdinance11Division,
} from '../lib/calculations.js'
import Icon from './Icons.jsx'
import CourseSgpaCalculator from './CourseSgpaCalculator.jsx'
import MarksCalculator from './MarksCalculator.jsx'

function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`field ${className}`}>
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}

function EligibilityList({ percentage }) {
  const checks = getEligibility(percentage)
  return (
    <div className="eligibility-section">
      <div className="section-kicker">Eligibility quick check</div>
      <div className="eligibility-grid">
        {checks.map((item) => (
          <div
            key={item.cutoff}
            className={`eligibility-chip ${item.meets ? 'meets' : 'below'}`}
          >
            <span className="eligibility-icon">
              <Icon name={item.meets ? 'check' : 'info'} size={14} />
            </span>
            <span className="eligibility-copy">
              <strong>{item.meets ? `Meets ${item.cutoff}%` : `Below ${item.cutoff}%`}</strong>
              <small>{item.meets ? 'Cutoff reached' : `${formatNumber(item.gap)}% short`}</small>
            </span>
          </div>
        ))}
      </div>
      <p className="fine-print">These are arithmetic comparisons only. Recruiters and institutions may define their own rounding, backlog, or degree-completion conditions.</p>
    </div>
  )
}

function FormulaComparison({ cgpa, selectedFormula }) {
  const raw = cgpa * 10
  const adjusted = (cgpa - 0.75) * 10
  return (
    <details className="formula-comparison">
      <summary>
        <span><Icon name="info" size={15} /> Compare the two conversions</span>
        <Icon name="chevronDown" size={16} />
      </summary>
      <div className="comparison-grid">
        <div className={`comparison-item ${selectedFormula === 'ordinance11' ? 'selected' : ''}`}>
          <span>GGSIPU Ordinance 11</span>
          <strong>{formatNumber(raw)}%</strong>
          <small>CGPA × 10</small>
        </div>
        <div className={`comparison-item ${selectedFormula === 'minus075' ? 'selected' : ''}`}>
          <span>0.75 deduction formula</span>
          <strong>{formatNumber(Math.max(0, Math.min(100, adjusted)))}%</strong>
          <small>(CGPA − 0.75) × 10</small>
        </div>
      </div>
      <p>Choose the conversion required by the ordinance or official notice applicable to your programme. Ordinance 11, Section 13 gives CGPA × 10 as the general equivalence rule for programmes covered by that ordinance.</p>
    </details>
  )
}

function DivisionSummary({ cgpa }) {
  const classification = getOrdinance11Division(cgpa)
  const [firstAttempt, setFirstAttempt] = useState('unknown')
  const [academicBreak, setAcademicBreak] = useState('unknown')

  if (!classification.valid) return null

  const labels = {
    'below-third-division-band': 'Below the 4.00 division band',
    'third-division': 'Third Division band',
    'second-division': 'Second Division band',
    'first-division': 'First Division band',
  }
  const meetsExemplaryConditions =
    classification.exemplaryPerformancePossible && firstAttempt === 'yes' && academicBreak === 'no'

  return (
    <section className="division-summary" aria-label="Ordinance 11 division estimate">
      <div className="division-summary-main">
        <div className="section-kicker">Ordinance 11 · Clause 13</div>
        <strong>{labels[classification.division]}</strong>
        <span>Based on a rounded CGPA of {formatNumber(classification.cgpa)}.</span>
      </div>
      {classification.exemplaryPerformancePossible && (
        <div className="division-exemplary">
          <strong>CGPA 10.00 — exemplary performance conditions</strong>
          <div className="division-select-grid">
            <label className="field">
              <span className="field-label">Did you pass every course in the first chance?</span>
              <select className="text-input select-input" value={firstAttempt} onChange={(event) => setFirstAttempt(event.target.value)}>
                <option value="unknown">Not confirmed</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="field">
              <span className="field-label">Did you take an academic break?</span>
              <select className="text-input select-input" value={academicBreak} onChange={(event) => setAcademicBreak(event.target.value)}>
                <option value="unknown">Not confirmed</option>
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </label>
          </div>
          <p aria-live="polite">{meetsExemplaryConditions
            ? 'Your answers match the stated exemplary-performance conditions. The University’s official record and decision remain authoritative.'
            : 'Ordinance 11 also requires every course to be passed at the first chance and no academic break. Confirm both conditions from your official record.'}</p>
        </div>
      )}
      <p className="division-caveat">This is a division-band estimate, not degree-award eligibility. Clause 13 requires the programme scheme’s minimum CGPA and successful completion conditions to be met. Separate ordinances may apply.</p>
    </section>
  )
}

function ResultPanel({ result, summary, onCopy, copyStatus }) {
  if (!result) return null

  return (
    <section className="result-panel" aria-live="polite">
      <div className="result-topline">
        <span className="result-status"><span /> Calculation complete</span>
        <span className="result-method">{result.formula.shortLabel}</span>
      </div>
      <div className="result-main">
        <div>
          <span className="result-label">Equivalent percentage</span>
          <div className="result-value">{formatNumber(result.percentage)}<span>%</span></div>
          <span className="result-subtext">Based on CGPA {formatNumber(result.cgpa)}</span>
        </div>
        <div className="result-secondary">
          <span>Calculated CGPA</span>
          <strong>{formatNumber(result.cgpa)}</strong>
          <small>out of 10.00</small>
        </div>
      </div>
      <EligibilityList percentage={result.percentage} />
      <div className="result-actions">
        <button type="button" className="button button-primary" onClick={() => onCopy(summary)}>
          <Icon name="copy" size={16} /> Copy summary
        </button>
        <span className="copy-feedback" aria-live="polite">{copyStatus}</span>
      </div>
    </section>
  )
}

export default function Calculator({ formulaId, onFormulaChange }) {
  const [mode, setMode] = useState('direct')
  const [cgpa, setCgpa] = useState('8.20')
  const [semesters, setSemesters] = useState([
    { id: 1, number: 1, sgpa: '', credits: '' },
    { id: 2, number: 2, sgpa: '', credits: '' },
    { id: 3, number: 3, sgpa: '', credits: '' },
    { id: 4, number: 4, sgpa: '', credits: '' },
    { id: 5, number: 5, sgpa: '', credits: '' },
    { id: 6, number: 6, sgpa: '', credits: '' },
  ])
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  function clearResult() {
    setResult(null)
    setError('')
    setCopyStatus('')
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    clearResult()
  }

  function calculate(event) {
    event.preventDefault()
    setCopyStatus('')
    const nextResult = mode === 'direct'
      ? calculateDirectConversion(cgpa, formulaId)
      : calculateSemesterCgpa(semesters, formulaId)
    if (!nextResult.valid) {
      setResult(null)
      setError(nextResult.error)
      return
    }
    setError('')
    setResult(nextResult)
  }

  function reset() {
    setCgpa('')
    setSemesters([
      { id: 1, number: 1, sgpa: '', credits: '' },
      { id: 2, number: 2, sgpa: '', credits: '' },
      { id: 3, number: 3, sgpa: '', credits: '' },
      { id: 4, number: 4, sgpa: '', credits: '' },
      { id: 5, number: 5, sgpa: '', credits: '' },
      { id: 6, number: 6, sgpa: '', credits: '' },
    ])
    clearResult()
  }

  function updateSemester(id, key, value) {
    setSemesters((current) => current.map((semester) => (
      semester.id === id ? { ...semester, [key]: value } : semester
    )))
    clearResult()
  }

  function addSemester() {
    if (semesters.length >= 8) return
    const nextNumber = semesters.length + 1
    setSemesters((current) => [
      ...current,
      { id: Date.now(), number: nextNumber, sgpa: '', credits: '' },
    ])
    clearResult()
  }

  function removeSemester(id) {
    if (semesters.length <= 1) return
    setSemesters((current) => current.filter((semester) => semester.id !== id).map((semester, index) => ({ ...semester, number: index + 1 })))
    clearResult()
  }

  async function copySummary(text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('Copied to clipboard')
    } catch {
      setCopyStatus('Clipboard unavailable in this browser. Select and copy the summary manually.')
    }
  }

  const formula = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
  const qualifyingCutoffs = result
    ? getEligibility(result.percentage).filter((item) => item.meets).map((item) => `${item.cutoff}%`)
    : []
  const division = result && result.formula.id === 'ordinance11'
    ? getOrdinance11Division(result.cgpa)
    : null
  const divisionLabels = {
    'below-third-division-band': 'Below the 4.00 division band',
    'third-division': 'Third Division band',
    'second-division': 'Second Division band',
    'first-division': 'First Division band',
  }
  const divisionText = division?.valid
    ? `Indicative Ordinance 11 division: ${divisionLabels[division.division]}`
    : ''
  const summary = result
    ? `GGSIPU Equivalent Percentage: ${formatNumber(result.percentage)}% (from CGPA ${formatNumber(result.cgpa)}) | ${qualifyingCutoffs.length ? `Meets ${qualifyingCutoffs.join(', ')} criteria` : 'Below the 55% quick-check cutoff'} | ${divisionText ? `${divisionText} | ` : ''}${result.formula.label}. Note: Independent student calculator; verify official records, degree-award requirements, and programme-specific rules.`
    : ''

  return (
    <section className="tool-card" aria-labelledby="calculator-title">
      <div className="tool-card-heading">
        <div>
          <div className="section-kicker">Academic calculator</div>
          <h2 id="calculator-title">CGPA / SGPA to percentage</h2>
          <p>Convert your grade point average and check common percentage cutoffs.</p>
        </div>
        <div className="tool-icon"><Icon name="calculator" size={22} /></div>
      </div>

      <div className="mode-switch calculator-mode-switch" role="tablist" aria-label="Calculator mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'direct'}
          className={mode === 'direct' ? 'active' : ''}
          onClick={() => changeMode('direct')}
        >
          <span className="mode-number">01</span> Direct CGPA
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'semester'}
          className={mode === 'semester' ? 'active' : ''}
          onClick={() => changeMode('semester')}
        >
          <span className="mode-number">02</span> Semester-wise SGPA
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'course'}
          className={mode === 'course' ? 'active' : ''}
          onClick={() => changeMode('course')}
        >
          <span className="mode-number">03</span> Course grades
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'marks'}
          className={mode === 'marks' ? 'active' : ''}
          onClick={() => changeMode('marks')}
        >
          <span className="mode-number">04</span> Marks estimator
        </button>
      </div>

      {mode === 'course' ? <CourseSgpaCalculator /> : mode === 'marks' ? <MarksCalculator /> : (
      <form className="calculator-form" onSubmit={calculate} noValidate>
        <div className="form-section-head">
          <div>
            <h3>{mode === 'direct' ? 'Enter your CGPA' : 'Add your semester results'}</h3>
            <p>{mode === 'direct' ? 'Use the CGPA printed on your consolidated grade card.' : 'Add SGPA values and, optionally, total credits earned in each semester.'}</p>
          </div>
          <span className="scale-label">10-point scale</span>
        </div>

        {mode === 'direct' ? (
          <div className="direct-entry-grid">
            <Field label="Cumulative GPA (CGPA)" hint="Enter a value from 0.00 to 10.00">
              <div className="input-with-suffix">
                <input
                  className="text-input large-input"
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  inputMode="decimal"
                  placeholder="e.g. 8.20"
                  value={cgpa}
                  onChange={(event) => { setCgpa(event.target.value); clearResult() }}
                />
                <span>/ 10</span>
              </div>
            </Field>
            <Field label="Conversion method" hint="Programme-specific rules can override the general ordinance.">
              <select
                className="text-input select-input"
                value={formulaId}
                onChange={(event) => { onFormulaChange(event.target.value); clearResult() }}
              >
                {Object.values(CONVERSION_FORMULAS).map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
            </Field>
          </div>
        ) : (
          <>
            <div className="semester-table-wrap">
              <div className="semester-table-head">
                <span>Semester</span>
                <span>SGPA (0–10)</span>
                <span>Credits <small>optional</small></span>
                <span className="sr-only">Remove semester</span>
              </div>
              {semesters.map((semester) => (
                <div className="semester-row" key={semester.id}>
                  <span className="semester-tag">Sem {semester.number}</span>
                  <input
                    className="text-input"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="e.g. 8.4"
                    aria-label={`Semester ${semester.number} SGPA`}
                    value={semester.sgpa}
                    onChange={(event) => updateSemester(semester.id, 'sgpa', event.target.value)}
                  />
                  <input
                    className="text-input"
                    type="number"
                    min="0.01"
                    max="1000"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="e.g. 22"
                    aria-label={`Semester ${semester.number} credits, optional`}
                    value={semester.credits}
                    onChange={(event) => updateSemester(semester.id, 'credits', event.target.value)}
                  />
                  <button
                    type="button"
                    className="remove-row-button"
                    aria-label={`Remove semester ${semester.number}`}
                    disabled={semesters.length <= 1}
                    onClick={() => removeSemester(semester.id)}
                  >
                    <Icon name="minus" size={15} />
                  </button>
                </div>
              ))}
            </div>
            <div className="semester-controls">
              <button type="button" className="text-button" onClick={addSemester} disabled={semesters.length >= 8}>
                <Icon name="plus" size={16} /> Add semester <span>({semesters.length}/8)</span>
              </button>
              <select
                className="text-input compact-select"
                value={formulaId}
                aria-label="Percentage conversion method"
                onChange={(event) => { onFormulaChange(event.target.value); clearResult() }}
              >
                {Object.values(CONVERSION_FORMULAS).map((item) => (
                  <option key={item.id} value={item.id}>{item.shortLabel}</option>
                ))}
              </select>
            </div>
            <div className="info-note">
              <Icon name="info" size={16} />
              <span>Leave <strong>all credits blank</strong> for an equal-weight average, or enter credits for every semester to calculate a credit-weighted average. Partial credit entries are not accepted.</span>
            </div>
          </>
        )}

        <div className="formula-note">
          <span className="formula-symbol">ƒx</span>
          <span>
            <strong>{formula.shortLabel}:</strong> {formula.description}{' '}
            {formulaId === 'ordinance11' && (
              <a className="inline-source-link" href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">
                Read Ordinance 11 <Icon name="external" size={12} />
              </a>
            )}
          </span>
        </div>

        {error && <div className="form-error" role="alert"><Icon name="info" size={16} /> {error}</div>}

        <div className="form-actions">
          <button type="submit" className="button button-primary">
            Calculate percentage <Icon name="arrowRight" size={16} />
          </button>
          <button type="button" className="button button-secondary" onClick={reset}>
            <Icon name="reset" size={15} /> Reset
          </button>
        </div>
      </form>
      )}

      {mode !== 'course' && result && (
        <>
          {mode === 'semester' && (
            <div className="calculation-context">
              <Icon name="chart" size={15} />
              {result.weighted
                ? `Credit-weighted average across ${result.semesterCount} semesters · ${formatNumber(result.totalCredits)} total credits`
                : `Equal-weight average across ${result.semesterCount} semesters`}
              <span>· Estimate based on semester GPAs</span>
            </div>
          )}
          <ResultPanel result={result} summary={summary} onCopy={copySummary} copyStatus={copyStatus} />
          <FormulaComparison cgpa={result.cgpa} selectedFormula={formulaId} />
          {formulaId === 'ordinance11' && <DivisionSummary cgpa={result.cgpa} />}
        </>
      )}
    </section>
  )
}
