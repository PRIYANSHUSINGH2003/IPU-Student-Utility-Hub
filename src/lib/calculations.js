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

export const ORDINANCE11_GRADES = [
  { grade: 'O', points: 10, marks: '90–100' },
  { grade: 'A+', points: 9, marks: '75–89' },
  { grade: 'A', points: 8, marks: '65–74' },
  { grade: 'B+', points: 7, marks: '55–64' },
  { grade: 'B', points: 6, marks: '50–54' },
  { grade: 'C', points: 5, marks: '45–49' },
  { grade: 'P', points: 4, marks: '40–44' },
  { grade: 'F', points: 0, marks: 'Below 40 / absent' },
]

/** Calculate course-level SGPA using the credit-weighted Ordinance 11 method. */
export function calculateCourseSgpa(courses) {
  if (!Array.isArray(courses) || courses.length === 0) {
    return { valid: false, error: 'Add at least one course to continue.' }
  }

  let totalCredits = 0
  let totalCreditPoints = 0
  const rows = []

  for (let index = 0; index < courses.length; index += 1) {
    const course = courses[index]
    const label = `Course ${index + 1}`
    const credit = parseBoundedNumber(course.credits, {
      min: 0.01,
      max: 100,
      label: `${label} credits`,
    })
    if (!credit.valid) return credit

    const grade = ORDINANCE11_GRADES.find((item) => item.grade === course.grade)
    if (!grade) {
      return { valid: false, error: `Select a valid Ordinance 11 grade for ${label}.` }
    }

    const creditPoints = credit.value * grade.points
    totalCredits += credit.value
    totalCreditPoints += creditPoints
    rows.push({
      course: course.name?.trim() || label,
      credits: credit.value,
      grade: grade.grade,
      gradePoints: grade.points,
      creditPoints: roundTo(creditPoints, 2),
    })
  }

  if (totalCredits <= 0) {
    return { valid: false, error: 'Total course credits must be greater than zero.' }
  }

  return {
    valid: true,
    sgpa: roundTo(totalCreditPoints / totalCredits),
    totalCredits: roundTo(totalCredits, 2),
    totalCreditPoints: roundTo(totalCreditPoints, 2),
    courseCount: rows.length,
    rows,
  }
}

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

  const totalSemesters = completed + remaining
  const requiredSgpa =
    (target.value * totalSemesters - current.value * completed) / remaining

  if (requiredSgpa < -1e-9) {
    return {
      valid: true,
      status: 'secure',
      currentCgpa: current.value,
      targetCgpa: target.value,
      requiredSgpa: 0,
      remainingSemesters: remaining,
      weighting: 'equal-semester',
    }
  }

  if (requiredSgpa > 10 + 1e-9) {
    return {
      valid: true,
      status: 'unreachable',
      currentCgpa: current.value,
      targetCgpa: target.value,
      requiredSgpa: roundTo(requiredSgpa),
      remainingSemesters: remaining,
      weighting: 'equal-semester',
    }
  }

  return {
    valid: true,
    status: 'possible',
    currentCgpa: current.value,
    targetCgpa: target.value,
    requiredSgpa: roundTo(clamp(requiredSgpa, 0, 10)),
    remainingSemesters: remaining,
    weighting: 'equal-semester',
  }
}

/**
 * Credit-aware target planner. The result is the average grade point needed
 * across all remaining credits, assuming the entered current CGPA is already
 * the credit-weighted CGPA for completed credits.
 */
export function calculateRequiredSgpaByCredits({
  currentCgpa,
  completedCredits,
  targetCgpa,
  remainingCredits,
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

  const completed = parseBoundedNumber(completedCredits, {
    min: 0,
    max: 1000,
    label: 'Completed credits',
  })
  if (!completed.valid) return completed

  const remaining = parseBoundedNumber(remainingCredits, {
    min: 0.01,
    max: 1000,
    label: 'Expected remaining credits',
  })
  if (!remaining.valid) return remaining

  const requiredSgpa =
    (target.value * (completed.value + remaining.value) - current.value * completed.value) /
    remaining.value

  if (requiredSgpa < -1e-9) {
    return {
      valid: true,
      status: 'secure',
      currentCgpa: current.value,
      targetCgpa: target.value,
      requiredSgpa: 0,
      completedCredits: completed.value,
      remainingCredits: remaining.value,
      totalCredits: roundTo(completed.value + remaining.value, 2),
      weighting: 'credit-weighted',
    }
  }

  if (requiredSgpa > 10 + 1e-9) {
    return {
      valid: true,
      status: 'unreachable',
      currentCgpa: current.value,
      targetCgpa: target.value,
      requiredSgpa: roundTo(requiredSgpa),
      completedCredits: completed.value,
      remainingCredits: remaining.value,
      totalCredits: roundTo(completed.value + remaining.value, 2),
      weighting: 'credit-weighted',
    }
  }

  return {
    valid: true,
    status: 'possible',
    currentCgpa: current.value,
    targetCgpa: target.value,
    requiredSgpa: roundTo(clamp(requiredSgpa, 0, 10)),
    completedCredits: completed.value,
    remainingCredits: remaining.value,
    totalCredits: roundTo(completed.value + remaining.value, 2),
    weighting: 'credit-weighted',
  }
}

/** Attendance calculator for a user-entered target percentage. */
export function calculateAttendancePlan({ attended, held, upcomingClasses, targetPercentage = 75 }) {
  const heldResult = parseBoundedNumber(held, {
    min: 1,
    max: 100000,
    label: 'Classes held',
  })
  if (!heldResult.valid) return heldResult

  const attendedResult = parseBoundedNumber(attended, {
    min: 0,
    max: heldResult.value,
    label: 'Classes attended',
  })
  if (!attendedResult.valid) return attendedResult
  if (!Number.isInteger(heldResult.value) || !Number.isInteger(attendedResult.value)) {
    return { valid: false, error: 'Classes held and attended must be whole numbers.' }
  }

  if (String(upcomingClasses ?? '').trim() === '') {
    return { valid: false, error: 'Upcoming classes is required.' }
  }
  const upcoming = Number(upcomingClasses)
  if (!Number.isInteger(upcoming) || upcoming < 0 || upcoming > 10000) {
    return { valid: false, error: 'Upcoming classes must be a whole number from 0 to 10,000.' }
  }

  const target = parseBoundedNumber(targetPercentage, {
    min: 70,
    max: 100,
    label: 'Target attendance (minimum 70% under general Ordinance 11)',
  })
  if (!target.valid) return target

  const currentExact = (attendedResult.value / heldResult.value) * 100
  const projectedExact = upcoming === 0
    ? currentExact
    : ((attendedResult.value + upcoming) / (heldResult.value + upcoming)) * 100
  const currentPercentage = roundTo(currentExact)
  const projectedIfAllAttended = roundTo(projectedExact)
  const minimumExamFloor = 70
  const canReachMinimumExamFloorWithinUpcoming = projectedExact + 1e-9 >= minimumExamFloor

  let consecutiveToMinimumFloor = 0
  if (currentExact + 1e-9 < minimumExamFloor) {
    consecutiveToMinimumFloor = Math.ceil(
      (minimumExamFloor * heldResult.value - 100 * attendedResult.value) / (100 - minimumExamFloor) - 1e-10,
    )
  }

  let consecutiveToTarget = 0
  if (currentExact + 1e-9 < target.value) {
    if (target.value >= 100) {
      consecutiveToTarget = null
    } else {
      consecutiveToTarget = Math.ceil(
        (target.value * heldResult.value - 100 * attendedResult.value) /
          (100 - target.value) - 1e-10,
      )
    }
  }

  const canReachWithinUpcoming = projectedExact + 1e-9 >= target.value
  const maxMissableUpcoming = canReachWithinUpcoming
    ? Math.max(
        0,
        Math.min(
          upcoming,
          Math.floor(
            attendedResult.value + upcoming -
              (target.value / 100) * (heldResult.value + upcoming) + 1e-9,
          ),
        ),
      )
    : null

  return {
    valid: true,
    currentPercentage,
    minimumExamFloor,
    consecutiveToMinimumFloor,
    canReachMinimumExamFloorWithinUpcoming,
    targetPercentage: target.value,
    attended: attendedResult.value,
    held: heldResult.value,
    upcomingClasses: upcoming,
    consecutiveToTarget,
    projectedIfAllAttended,
    canReachWithinUpcoming,
    maxMissableUpcoming,
    currentMeetsTarget: currentExact + 1e-9 >= target.value,
  }
}

/** Weighted internal + end-term marks estimator with editable scheme weights. */
export function calculateWeightedMarks({
  internalMarks,
  internalMax,
  endTermMarks,
  endTermMax,
  internalWeight = 40,
  endTermWeight = 60,
  targetPercentage = '',
}) {
  const internalMaxResult = parseBoundedNumber(internalMax, {
    min: 0.01,
    max: 1000,
    label: 'Internal maximum marks',
  })
  if (!internalMaxResult.valid) return internalMaxResult
  const internalResult = parseBoundedNumber(internalMarks, {
    min: 0,
    max: internalMaxResult.value,
    label: 'Internal marks obtained',
  })
  if (!internalResult.valid) return internalResult

  const endMaxResult = parseBoundedNumber(endTermMax, {
    min: 0.01,
    max: 1000,
    label: 'End-term maximum marks',
  })
  if (!endMaxResult.valid) return endMaxResult
  const endResult = parseBoundedNumber(endTermMarks, {
    min: 0,
    max: endMaxResult.value,
    label: 'End-term marks obtained',
  })
  if (!endResult.valid) return endResult

  const internalWeightResult = parseBoundedNumber(internalWeight, {
    min: 1,
    max: 99,
    label: 'Internal weightage',
  })
  if (!internalWeightResult.valid) return internalWeightResult
  const endWeightResult = parseBoundedNumber(endTermWeight, {
    min: 1,
    max: 99,
    label: 'End-term weightage',
  })
  if (!endWeightResult.valid) return endWeightResult

  if (Math.abs(internalWeightResult.value + endWeightResult.value - 100) > 1e-9) {
    return { valid: false, error: 'Internal and end-term weightages must add up to 100%.' }
  }

  const internalContribution =
    (internalResult.value / internalMaxResult.value) * internalWeightResult.value
  const endTermContribution =
    (endResult.value / endMaxResult.value) * endWeightResult.value
  const finalPercentage = roundTo(internalContribution + endTermContribution)

  let targetResult = null
  if (String(targetPercentage ?? '').trim() !== '') {
    targetResult = parseBoundedNumber(targetPercentage, {
      min: 0,
      max: 100,
      label: 'Target final percentage',
    })
    if (!targetResult.valid) return targetResult
  }

  let requiredEndTermMarks = null
  let requiredEndTermPercentage = null
  let targetStatus = null
  if (targetResult) {
    requiredEndTermPercentage = roundTo(
      ((targetResult.value - internalContribution) / endWeightResult.value) * 100,
    )
    requiredEndTermMarks = roundTo(
      (requiredEndTermPercentage / 100) * endMaxResult.value,
    )
    if (finalPercentage + 1e-9 >= targetResult.value) targetStatus = 'secured'
    else if (requiredEndTermPercentage > 100) targetStatus = 'unreachable'
    else targetStatus = 'possible'
  }

  return {
    valid: true,
    finalPercentage,
    internalContribution: roundTo(internalContribution),
    endTermContribution: roundTo(endTermContribution),
    internalWeight: internalWeightResult.value,
    endTermWeight: endWeightResult.value,
    targetPercentage: targetResult?.value ?? null,
    requiredEndTermMarks: requiredEndTermMarks === null ? null : Math.max(0, requiredEndTermMarks),
    requiredEndTermPercentage: requiredEndTermPercentage === null ? null : Math.max(0, requiredEndTermPercentage),
    targetStatus,
  }
}

/**
 * Return the division band stated in revised Ordinance 11, clause 13.
 * This is not a degree-award eligibility check: programme schemes can set
 * their own minimum CGPA for successful completion of the programme.
 */
export function getOrdinance11Division(cgpaValue) {
  const parsed = parseBoundedNumber(cgpaValue, {
    min: 0,
    max: 10,
    label: 'CGPA',
  })
  if (!parsed.valid) return parsed

  const cgpa = roundTo(parsed.value, 2)
  let division
  if (cgpa < 4) division = 'below-third-division-band'
  else if (cgpa < 5) division = 'third-division'
  else if (cgpa < 6.5) division = 'second-division'
  else division = 'first-division'

  return {
    valid: true,
    cgpa,
    division,
    exemplaryPerformancePossible: cgpa === 10,
  }
}

function parseIsoDate(value, label) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return { valid: false, error: `${label} must be a valid date.` }
  }
  const [year, month, day] = value.split('-').map(Number)
  const timestamp = Date.UTC(year, month - 1, day)
  const date = new Date(timestamp)
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return { valid: false, error: `${label} must be a real calendar date.` }
  }
  return { valid: true, timestamp, value }
}

/**
 * Date arithmetic helper for the two-week rechecking period in Ordinance 11,
 * clause 11.2. The displayed date is a planning reference, not a substitute
 * for the current programme notice or official submission instructions.
 */
export function calculateRecheckingWindow({ resultDate, todayDate }) {
  const result = parseIsoDate(resultDate, 'Result declaration date')
  if (!result.valid) return result

  const todayValue = todayDate ?? (() => {
    const now = new Date()
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    return local.toISOString().slice(0, 10)
  })()
  const today = parseIsoDate(todayValue, 'Today date')
  if (!today.valid) return today

  const twoWeeksMs = 14 * 24 * 60 * 60 * 1000
  const referenceDate = new Date(result.timestamp + twoWeeksMs).toISOString().slice(0, 10)
  const daysRemaining = Math.round((Date.parse(`${referenceDate}T00:00:00Z`) - today.timestamp) / (24 * 60 * 60 * 1000))
  const status = result.timestamp > today.timestamp
    ? 'result-date-in-future'
    : daysRemaining < 0
      ? 'period-passed'
      : daysRemaining === 0
        ? 'reference-date-today'
        : 'period-open'

  return {
    valid: true,
    resultDate: result.value,
    referenceDate,
    todayDate: today.value,
    daysRemaining,
    status,
  }
}


/**
 * Estimate the 50% academic-year credit threshold described by Ordinance 11,
 * clause 11.5. It does not decide overall promotion eligibility.
 */
export function calculatePromotionCreditThreshold({
  totalYearCredits,
  earnedYearCredits,
  academicBreaksTaken,
}) {
  const total = parseBoundedNumber(totalYearCredits, {
    min: 0.01,
    max: 2000,
    label: 'Total credits offered in this academic year',
  })
  if (!total.valid) return total

  const earned = parseBoundedNumber(earnedYearCredits, {
    min: 0,
    max: total.value,
    label: 'Credits earned in this academic year',
  })
  if (!earned.valid) return earned

  let breaks = null
  const breakValue = String(academicBreaksTaken ?? '').trim()
  if (breakValue && breakValue !== 'unknown') {
    const parsedBreaks = Number(breakValue)
    if (!Number.isInteger(parsedBreaks) || parsedBreaks < 0 || parsedBreaks > 2) {
      return {
        valid: false,
        error: 'Academic breaks taken must be 0, 1, or 2. Check your official record if unsure.',
      }
    }
    breaks = parsedBreaks
  }

  const exactHalf = total.value / 2
  // Compare the earned credits with the exact 50% value. Programme schemes
  // determine how fractional credits and the ordinance's full-digit rounding
  // are applied in the official promotion record.
  const meetsCreditThreshold = earned.value + 1e-9 >= exactHalf

  return {
    valid: true,
    totalYearCredits: roundTo(total.value, 2),
    earnedYearCredits: roundTo(earned.value, 2),
    exactHalfCredits: roundTo(exactHalf, 2),
    meetsCreditThreshold,
    additionalCreditsNeeded: meetsCreditThreshold
      ? 0
      : roundTo(exactHalf - earned.value, 2),
    academicBreaksTaken: breaks,
    hasUsedTwoAcademicBreaks: breaks === 2,
  }
}
