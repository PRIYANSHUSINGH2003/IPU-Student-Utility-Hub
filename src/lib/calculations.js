export const CONVERSION_FORMULAS = {
  ordinance11: {
    id: 'ordinance11',
    label: 'GGSIPU Ordinance 11 · CGPA × 10',
    shortLabel: 'Ordinance 11',
    description:
      'The general percentage-equivalence rule in GGSIPU Ordinance 11, Section 13. Programme-specific ordinances or later notices may differ.',
    toPercentage: (cgpa) => cgpa * 10,
    toCgpa: (percentage) => percentage / 10,
  },
  minus075: {
    id: 'minus075',
    label: 'Alternative · (CGPA − 0.75) × 10',
    shortLabel: '0.75 deduction',
    description:
      'Use only when the applicable programme ordinance, official notification, recruiter, or application instructions explicitly require this conversion.',
    toPercentage: (cgpa) => (cgpa - 0.75) * 10,
    toCgpa: (percentage) => percentage / 10 + 0.75,
  },
}

export const ELIGIBILITY_CUTOFFS = [55, 60, 65, 70, 75]

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function roundTo(value, digits = 2) {
  const factor = 10 ** digits
  return Math.round((value + Number.EPSILON) * factor) / factor
}

export function formatNumber(value, digits = 2) {
  return Number.isFinite(value) ? value.toFixed(digits) : '—'
}

export function parseBoundedNumber(value, { min, max, label }) {
  if (value === '' || value === null || value === undefined) {
    return { valid: false, error: `${label} is required.` }
  }
  const number = Number(value)
  if (!Number.isFinite(number)) {
    return { valid: false, error: `${label} must be a valid number.` }
  }
  if (number < min || number > max) {
    return { valid: false, error: `${label} must be between ${min} and ${max}.` }
  }
  return { valid: true, value: number }
}

export function getEligibility(percentage) {
  return ELIGIBILITY_CUTOFFS.map((cutoff) => ({
    cutoff,
    meets: percentage + 1e-9 >= cutoff,
    gap: percentage + 1e-9 >= cutoff ? 0 : roundTo(cutoff - percentage),
  }))
}

export function calculateSemesterCgpa(semesters, formulaId = 'ordinance11') {
  if (!Array.isArray(semesters) || semesters.length === 0) {
    return { valid: false, error: 'Add at least one semester to continue.' }
  }

  const parsed = []
  for (const semester of semesters) {
    const sgpaResult = parseBoundedNumber(semester.sgpa, {
      min: 0,
      max: 10,
      label: `Semester ${semester.number} SGPA`,
    })
    if (!sgpaResult.valid) return sgpaResult

    const creditText = String(semester.credits ?? '').trim()
    let credits = null
    if (creditText !== '') {
      const creditResult = parseBoundedNumber(creditText, {
        min: 0.01,
        max: 1000,
        label: `Semester ${semester.number} credits`,
      })
      if (!creditResult.valid) return creditResult
      credits = creditResult.value
    }
    parsed.push({ sgpa: sgpaResult.value, credits })
  }

  const suppliedCreditCount = parsed.filter((item) => item.credits !== null).length
  if (suppliedCreditCount > 0 && suppliedCreditCount !== parsed.length) {
    return {
      valid: false,
      error: 'Enter credits for every semester, or leave every credits field blank to use equal weighting.',
    }
  }

  const weighted = suppliedCreditCount === parsed.length
  const totalWeight = weighted
    ? parsed.reduce((sum, item) => sum + item.credits, 0)
    : parsed.length
  const weightedPoints = parsed.reduce(
    (sum, item) => sum + item.sgpa * (weighted ? item.credits : 1),
    0,
  )
  const cgpa = roundTo(weightedPoints / totalWeight)
  const formula = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
  const percentage = roundTo(clamp(formula.toPercentage(cgpa), 0, 100))

  return {
    valid: true,
    cgpa,
    percentage,
    rawPercentage: roundTo(clamp(cgpa * 10, 0, 100)),
    weighted,
    semesterCount: parsed.length,
    totalCredits: weighted ? roundTo(totalWeight, 2) : null,
    formula,
  }
}

export function calculateDirectConversion(cgpaValue, formulaId = 'ordinance11') {
  const cgpaResult = parseBoundedNumber(cgpaValue, {
    min: 0,
    max: 10,
    label: 'CGPA',
  })
  if (!cgpaResult.valid) return cgpaResult

  const formula = CONVERSION_FORMULAS[formulaId] ?? CONVERSION_FORMULAS.ordinance11
  const rawPercentage = clamp(cgpaResult.value * 10, 0, 100)
  return {
    valid: true,
    cgpa: cgpaResult.value,
    percentage: roundTo(clamp(formula.toPercentage(cgpaResult.value), 0, 100)),
    rawPercentage: roundTo(rawPercentage),
    formula,
  }
}

export function calculateRequiredSgpa({
  currentCgpa,
  completedSemesters,
  targetCgpa,
  remainingSemesters,
}) {
  const current = parseBoundedNumber(currentCgpa, {
    min: 0,
    max: 10,
    label: 'Current CGPA',
  })
  if (!current.valid) return current

  const target = parseBoundedNumber(targetCgpa, {
    min: 0,
    max: 10,
    label: 'Target CGPA',
  })
  if (!target.valid) return target

  if (String(completedSemesters ?? '').trim() === '') {
    return { valid: false, error: 'Completed semesters is required.' }
  }
  if (String(remainingSemesters ?? '').trim() === '') {
    return { valid: false, error: 'Remaining semesters is required.' }
  }
  const completed = Number(completedSemesters)
  const remaining = Number(remainingSemesters)
  if (!Number.isInteger(completed) || completed < 0 || completed > 12) {
    return { valid: false, error: 'Completed semesters must be a whole number from 0 to 12.' }
  }
  if (!Number.isInteger(remaining) || remaining < 1 || remaining > 12) {
    return { valid: false, error: 'Remaining semesters must be a whole number from 1 to 12.' }
  }
  if (completed + remaining > 12 || completed + remaining < 1) {
    return { valid: false, error: 'The total programme duration must be between 1 and 12 semesters.' }
  }

  if (current.value >= target.value) {
    return {
      valid: true,
      status: 'achieved',
      currentCgpa: current.value,
      targetCgpa: target.value,
      requiredSgpa: null,
    }
  }

  const totalSemesters = completed + remaining
  const requiredSgpa =
    (target.value * totalSemesters - current.value * completed) / remaining

  if (requiredSgpa > 10 + 1e-9) {
    return {
      valid: true,
      status: 'unreachable',
      currentCgpa: current.value,
      targetCgpa: target.value,
      requiredSgpa: roundTo(requiredSgpa),
    }
  }

  return {
    valid: true,
    status: 'possible',
    currentCgpa: current.value,
    targetCgpa: target.value,
    requiredSgpa: roundTo(clamp(requiredSgpa, 0, 10)),
  }
}
