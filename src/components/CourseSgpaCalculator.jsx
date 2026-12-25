import { useState } from 'react'
import { ORDINANCE11_GRADES, calculateCourseSgpa, formatNumber } from '../lib/calculations.js'
import Icon from './Icons.jsx'

const makeCourse = (id) => ({ id, name: '', credits: '3', grade: '' })

export default function CourseSgpaCalculator() {
  const [courses, setCourses] = useState([1, 2, 3, 4].map(makeCourse))
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  function updateCourse(id, key, value) {
    setCourses((current) => current.map((course) => (
      course.id === id ? { ...course, [key]: value } : course
    )))
    setResult(null)
    setError('')
    setCopyStatus('')
  }

  function addCourse() {
    if (courses.length >= 15) return
    setCourses((current) => [...current, makeCourse(Date.now())])
    setResult(null)
  }

  function removeCourse(id) {
    if (courses.length <= 1) return
    setCourses((current) => current.filter((course) => course.id !== id))
    setResult(null)
  }

  function calculate(event) {
    event.preventDefault()
    setCopyStatus('')
    const next = calculateCourseSgpa(courses)
    if (!next.valid) {
      setResult(null)
      setError(next.error)
      return
    }
    setError('')
    setResult(next)
  }

  function reset() {
    setCourses([1, 2, 3, 4].map(makeCourse))
    setResult(null)
    setError('')
    setCopyStatus('')
  }

  async function copySummary() {
    if (!result) return
    const summary = [
      `Estimated GGSIPU SGPA: ${formatNumber(result.sgpa)} / 10`,
      `Courses counted: ${result.courseCount}`,
      `Total credits: ${formatNumber(result.totalCredits)}`,
      `Credit points: ${formatNumber(result.totalCreditPoints)}`,
      'Method: SGPA = sum(credits × grade points) / sum(credits).',
      'Note: Independent student utility. Verify the programme scheme and official grade card.',
    ].join('\n')
    try {
      await navigator.clipboard.writeText(summary)
      setCopyStatus('Summary copied')
    } catch {
      setCopyStatus('Clipboard unavailable. You can copy the visible result manually.')
    }
  }

  return (
    <section className="course-tool" aria-labelledby="course-tool-title">
      <div className="course-tool-heading">
        <div>
          <div className="section-kicker">Course-wise calculation</div>
          <h3 id="course-tool-title">Calculate SGPA from subject grades</h3>
          <p>Enter each subject’s credits and final letter grade. The tool applies the credit-weighted method.</p>
        </div>
        <span className="course-tool-icon"><Icon name="bookOpen" size={20} /></span>
      </div>

      <form onSubmit={calculate} noValidate>
        <div className="course-table-wrap">
          <div className="course-table-head">
            <span>Subject / course <small>optional name</small></span>
            <span>Credits</span>
            <span>Grade</span>
            <span className="sr-only">Remove course</span>
          </div>
          {courses.map((course, index) => (
            <div className="course-row" key={course.id}>
              <input
                className="text-input"
                type="text"
                maxLength={48}
                aria-label={`Course ${index + 1} name (optional)`}
                placeholder={`Course ${index + 1}`}
                value={course.name}
                onChange={(event) => updateCourse(course.id, 'name', event.target.value)}
              />
              <input
                className="text-input"
                type="number"
                min="0.01"
                max="100"
                step="0.5"
                inputMode="decimal"
                aria-label={`Course ${index + 1} credits`}
                placeholder="e.g. 4"
                value={course.credits}
                onChange={(event) => updateCourse(course.id, 'credits', event.target.value)}
              />
              <select
                className="text-input select-input"
                aria-label={`Course ${index + 1} grade`}
                value={course.grade}
                onChange={(event) => updateCourse(course.id, 'grade', event.target.value)}
              >
                <option value="">Choose grade</option>
                {ORDINANCE11_GRADES.map((grade) => (
                  <option value={grade.grade} key={grade.grade}>{grade.grade} · {grade.points} points</option>
                ))}
              </select>
              <button
                className="remove-row-button"
                type="button"
                disabled={courses.length <= 1}
                aria-label={`Remove course ${index + 1}`}
                onClick={() => removeCourse(course.id)}
              >
                <Icon name="trash" size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className="course-controls">
          <button type="button" className="text-button" onClick={addCourse} disabled={courses.length >= 15}>
            <Icon name="plus" size={14} /> Add course <span>({courses.length}/15)</span>
          </button>
          <span className="field-hint">Audit papers should be excluded from this calculation.</span>
        </div>

        {error && <div className="form-error" role="alert"><Icon name="alertCircle" size={16} />{error}</div>}

        <div className="form-actions course-actions">
          <button type="submit" className="button button-primary"><Icon name="calculator" size={15} /> Calculate SGPA</button>
          <button type="button" className="button button-secondary" onClick={reset}><Icon name="rotateCcw" size={15} /> Reset</button>
        </div>
      </form>

      {result && (
        <section className="course-result" aria-live="polite">
          <div>
            <span className="result-label">Estimated semester SGPA</span>
            <div className="course-result-value">{formatNumber(result.sgpa)}<small> / 10.00</small></div>
            <p>{result.courseCount} courses · {formatNumber(result.totalCredits)} credits · {formatNumber(result.totalCreditPoints)} credit points</p>
          </div>
          <div className="course-result-actions">
            <button type="button" className="button button-primary" onClick={copySummary}><Icon name="copy" size={15} /> Copy summary</button>
            <span className="copy-feedback" aria-live="polite">{copyStatus}</span>
          </div>
        </section>
      )}

      <details className="grade-reference">
        <summary><span><Icon name="info" size={15} /> Ordinance 11 grade-point reference</span><Icon name="chevronDown" size={15} /></summary>
        <div className="grade-reference-grid">
          {ORDINANCE11_GRADES.map((grade) => (
            <div key={grade.grade}><strong>{grade.grade}</strong><span>{grade.points} points</span><small>{grade.marks}</small></div>
          ))}
        </div>
        <p>Based on GGSIPU Ordinance 11, clause 11.5. The grade scheme for your programme may differ. Audit papers are not counted under clause 13.4.</p>
        <a href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">Read the official Ordinance 11 PDF <Icon name="external" size={13} /></a>
      </details>
    </section>
  )
}
