import { useState } from 'react'
import { calculateWeightedMarks, formatNumber } from '../lib/calculations.js'
import Icon from './Icons.jsx'

export default function MarksCalculator() {
  const [internalMarks, setInternalMarks] = useState('28')
  const [internalMax, setInternalMax] = useState('40')
  const [endTermMarks, setEndTermMarks] = useState('42')
  const [endTermMax, setEndTermMax] = useState('60')
  const [internalWeight, setInternalWeight] = useState('40')
  const [endTermWeight, setEndTermWeight] = useState('60')
  const [target, setTarget] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function calculate(event) {
    event.preventDefault()
    const next = calculateWeightedMarks({ internalMarks, internalMax, endTermMarks, endTermMax, internalWeight, endTermWeight, targetPercentage: target })
    if (!next.valid) {
      setResult(null)
      setError(next.error)
      return
    }
    setError('')
    setResult(next)
  }

  function reset() {
    setInternalMarks('')
    setInternalMax('40')
    setEndTermMarks('')
    setEndTermMax('60')
    setInternalWeight('40')
    setEndTermWeight('60')
    setTarget('')
    setResult(null)
    setError('')
  }

  const clearResult = () => setResult(null)

  return (
    <section className="course-tool marks-tool" aria-labelledby="marks-tool-title">
      <div className="course-tool-heading">
        <div>
          <div className="section-kicker">Assessment marks estimator</div>
          <h3 id="marks-tool-title">Estimate your weighted subject score</h3>
          <p>Combine internal and end-term marks using the weightage for your subject scheme.</p>
        </div>
        <span className="course-tool-icon"><Icon name="chart" size={20} /></span>
      </div>
      <form className="marks-form" onSubmit={calculate} noValidate>
        <div className="form-grid two-columns">
          <label className="field"><span className="field-label">Internal marks obtained</span><input className="text-input" type="number" min="0" step="0.01" value={internalMarks} onChange={(event) => { setInternalMarks(event.target.value); clearResult() }} /></label>
          <label className="field"><span className="field-label">Internal maximum marks</span><input className="text-input" type="number" min="0.01" step="0.01" value={internalMax} onChange={(event) => { setInternalMax(event.target.value); clearResult() }} /></label>
          <label className="field"><span className="field-label">End-term marks obtained</span><input className="text-input" type="number" min="0" step="0.01" value={endTermMarks} onChange={(event) => { setEndTermMarks(event.target.value); clearResult() }} /></label>
          <label className="field"><span className="field-label">End-term maximum marks</span><input className="text-input" type="number" min="0.01" step="0.01" value={endTermMax} onChange={(event) => { setEndTermMax(event.target.value); clearResult() }} /></label>
          <label className="field"><span className="field-label">Internal weightage (%)</span><input className="text-input" type="number" min="1" max="99" step="1" value={internalWeight} onChange={(event) => { setInternalWeight(event.target.value); clearResult() }} /></label>
          <label className="field"><span className="field-label">End-term weightage (%)</span><input className="text-input" type="number" min="1" max="99" step="1" value={endTermWeight} onChange={(event) => { setEndTermWeight(event.target.value); clearResult() }} /></label>
          <label className="field full-span"><span className="field-label">Optional target final percentage</span><input className="text-input" type="number" min="0" max="100" step="0.01" placeholder="e.g. 60" value={target} onChange={(event) => { setTarget(event.target.value); clearResult() }} /><span className="field-hint">Leave blank if you only want the weighted score.</span></label>
        </div>
        {error && <div className="form-error" role="alert"><Icon name="info" size={16} /> {error}</div>}
        <div className="form-actions">
          <button className="button button-primary" type="submit">Calculate subject score <Icon name="arrowRight" size={16} /></button>
          <button className="button button-secondary" type="button" onClick={reset}><Icon name="reset" size={15} /> Reset</button>
        </div>
      </form>
      {result && (
        <div className="marks-result" aria-live="polite">
          <div><span>Weighted subject score</span><strong>{formatNumber(result.finalPercentage)}%</strong><small>Internal contribution: {formatNumber(result.internalContribution)} points · End-term contribution: {formatNumber(result.endTermContribution)} points</small></div>
          {result.targetPercentage !== null && <div className={`marks-target-result ${result.targetStatus}`}><span>Target: {formatNumber(result.targetPercentage)}%</span><strong>{result.targetStatus === 'secured' ? 'Target reached' : result.targetStatus === 'possible' ? `${formatNumber(result.requiredEndTermMarks)} marks needed` : 'Target not reachable'}</strong><small>{result.targetStatus === 'possible' ? `Required out of ${formatNumber(result.endTermMax)} end-term marks.` : result.targetStatus === 'unreachable' ? `Required ${formatNumber(result.requiredEndTermMarks)} marks, above the maximum.` : 'Your current weighted score meets the entered target.'}</small></div>}
        </div>
      )}
      <div className="info-note marks-policy-note"><Icon name="info" size={16} /><span>Revised Ordinance 11 uses 40% continuous teacher evaluation and 60% semester-end evaluation for covered theory and practical/lab/studio courses, but the course scheme may specify a different distribution or additional components. Confirm the scheme for your subject before relying on this estimate. <a href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">Read the official ordinance <Icon name="external" size={12} /></a></span></div>
    </section>
  )
}
