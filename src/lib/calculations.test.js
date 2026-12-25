import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateDirectConversion,
  calculateSemesterCgpa,
  calculateRequiredSgpa,
  calculateRequiredSgpaByCredits,
  calculateAttendancePlan,
  calculateWeightedMarks,
  calculateCourseSgpa,
  getEligibility,
  getOrdinance11Division,
  calculateRecheckingWindow,
  calculatePromotionCreditThreshold,
} from './calculations.js'

test('Ordinance 11 conversion uses CGPA multiplied by 10', () => {
  const result = calculateDirectConversion('8.2', 'ordinance11')
  assert.equal(result.valid, true)
  assert.equal(result.percentage, 82)
})

test('alternative 0.75 conversion is kept separate from the default', () => {
  const result = calculateDirectConversion('8.2', 'minus075')
  assert.equal(result.valid, true)
  assert.equal(result.percentage, 74.5)
  assert.equal(result.rawPercentage, 82)
})

test('direct conversion rejects CGPA outside the 0 to 10 scale', () => {
  assert.equal(calculateDirectConversion('10.1').valid, false)
  assert.equal(calculateDirectConversion('-0.1').valid, false)
})

test('semester CGPA uses equal weighting when every credit field is blank', () => {
  const result = calculateSemesterCgpa([
    { number: 1, sgpa: '8', credits: '' },
    { number: 2, sgpa: '7', credits: '' },
  ])
  assert.equal(result.valid, true)
  assert.equal(result.weighted, false)
  assert.equal(result.cgpa, 7.5)
  assert.equal(result.percentage, 75)
})

test('semester CGPA uses credit-weighted averaging when all credits are supplied', () => {
  const result = calculateSemesterCgpa([
    { number: 1, sgpa: '8', credits: '20' },
    { number: 2, sgpa: '7', credits: '10' },
  ])
  assert.equal(result.valid, true)
  assert.equal(result.weighted, true)
  assert.equal(result.cgpa, 7.67)
  assert.equal(result.totalCredits, 30)
})

test('semester calculator rejects partially supplied credits', () => {
  const result = calculateSemesterCgpa([
    { number: 1, sgpa: '8', credits: '20' },
    { number: 2, sgpa: '7', credits: '' },
  ])
  assert.equal(result.valid, false)
  assert.match(result.error, /every semester/)
})

test('eligibility checks report passed cutoffs and the remaining gap', () => {
  const result = getEligibility(62)
  assert.deepEqual(result.map((item) => item.meets), [true, true, false, false, false])
  assert.equal(result[2].gap, 3)
})

test('target planner calculates a feasible average SGPA', () => {
  const result = calculateRequiredSgpa({
    currentCgpa: '7',
    completedSemesters: '2',
    targetCgpa: '8',
    remainingSemesters: '2',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'possible')
  assert.equal(result.requiredSgpa, 9)
})

test('equal-semester target planner still calculates the average needed when current CGPA is above target', () => {
  const result = calculateRequiredSgpa({
    currentCgpa: '8.2',
    completedSemesters: '4',
    targetCgpa: '8',
    remainingSemesters: '2',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'possible')
  assert.equal(result.requiredSgpa, 7.6)
})

test('target planner identifies an impossible target above 10 SGPA', () => {
  const result = calculateRequiredSgpa({
    currentCgpa: '8.5',
    completedSemesters: '5',
    targetCgpa: '9',
    remainingSemesters: '1',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'unreachable')
  assert.equal(result.requiredSgpa, 11.5)
})

test('target planner requires completed and remaining semester counts', () => {
  const result = calculateRequiredSgpa({
    currentCgpa: '7',
    completedSemesters: '',
    targetCgpa: '8',
    remainingSemesters: '2',
  })
  assert.equal(result.valid, false)
  assert.match(result.error, /Completed semesters is required/)
})


test('course SGPA uses credit-weighted grade points', () => {
  const result = calculateCourseSgpa([
    { credits: '3', grade: 'O', name: 'Course 1' },
    { credits: '4', grade: 'A', name: 'Course 2' },
  ])
  assert.equal(result.valid, true)
  assert.equal(result.sgpa, 8.86)
  assert.equal(result.totalCredits, 7)
  assert.equal(result.totalCreditPoints, 62)
})

test('course SGPA rejects a missing grade', () => {
  const result = calculateCourseSgpa([{ credits: '3', grade: '' }])
  assert.equal(result.valid, false)
  assert.match(result.error, /grade/i)
})

test('course SGPA rejects invalid credits', () => {
  const result = calculateCourseSgpa([{ credits: '0', grade: 'O' }])
  assert.equal(result.valid, false)
  assert.match(result.error, /credits/i)
})

test('course SGPA uses zero points for the F grade', () => {
  const result = calculateCourseSgpa([
    { credits: '3', grade: 'O' },
    { credits: '3', grade: 'F' },
  ])
  assert.equal(result.valid, true)
  assert.equal(result.sgpa, 5)
})


test('credit-aware target planner weights completed and remaining credits', () => {
  const result = calculateRequiredSgpaByCredits({
    currentCgpa: '7.5',
    completedCredits: '80',
    targetCgpa: '8',
    remainingCredits: '40',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'possible')
  assert.equal(result.requiredSgpa, 9)
  assert.equal(result.weighting, 'credit-weighted')
})

test('credit-aware target planner identifies a target that needs more than 10 grade points', () => {
  const result = calculateRequiredSgpaByCredits({
    currentCgpa: '6',
    completedCredits: '100',
    targetCgpa: '8',
    remainingCredits: '10',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'unreachable')
  assert.equal(result.requiredSgpa, 28)
})

test('credit-aware planner does not incorrectly mark the target as achieved when future credits remain', () => {
  const result = calculateRequiredSgpaByCredits({
    currentCgpa: '8.2',
    completedCredits: '80',
    targetCgpa: '8',
    remainingCredits: '40',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'possible')
  assert.equal(result.requiredSgpa, 7.6)
})

test('attendance planner calculates classes needed to reach 75 percent', () => {
  const result = calculateAttendancePlan({
    attended: '28',
    held: '40',
    upcomingClasses: '12',
    targetPercentage: '75',
  })
  assert.equal(result.valid, true)
  assert.equal(result.currentPercentage, 70)
  assert.equal(result.consecutiveToTarget, 8)
  assert.equal(result.projectedIfAllAttended, 76.92)
  assert.equal(result.maxMissableUpcoming, 1)
})

test('attendance planner reports the 70 percent Ordinance 11 examination floor separately from 75 percent', () => {
  const result = calculateAttendancePlan({
    attended: '17',
    held: '25',
    upcomingClasses: '10',
    targetPercentage: '75',
  })
  assert.equal(result.valid, true)
  assert.equal(result.currentPercentage, 68)
  assert.equal(result.minimumExamFloor, 70)
  assert.equal(result.canReachMinimumExamFloorWithinUpcoming, true)
  assert.equal(result.canReachWithinUpcoming, true)
})

test('attendance planner rejects a target below the general Ordinance 11 floor', () => {
  const result = calculateAttendancePlan({
    attended: '20',
    held: '30',
    upcomingClasses: '10',
    targetPercentage: '65',
  })
  assert.equal(result.valid, false)
  assert.match(result.error, /minimum 70%/)
})

test('attendance planner requires whole-number class counts', () => {
  const result = calculateAttendancePlan({
    attended: '20.5',
    held: '30',
    upcomingClasses: '10',
  })
  assert.equal(result.valid, false)
  assert.match(result.error, /whole numbers/)
})

test('attendance planner rejects attended classes greater than classes held', () => {
  const result = calculateAttendancePlan({
    attended: '42',
    held: '40',
    upcomingClasses: '10',
  })
  assert.equal(result.valid, false)
  assert.match(result.error, /Classes attended/)
})

test('attendance planner reports when all planned classes are insufficient to reach target', () => {
  const result = calculateAttendancePlan({
    attended: '10',
    held: '30',
    upcomingClasses: '5',
    targetPercentage: '75',
  })
  assert.equal(result.valid, true)
  assert.equal(result.canReachWithinUpcoming, false)
  assert.equal(result.maxMissableUpcoming, null)
  assert.equal(result.consecutiveToTarget, 50)
})

test('weighted marks calculator applies editable 40/60 weights', () => {
  const result = calculateWeightedMarks({
    internalMarks: '32',
    internalMax: '40',
    endTermMarks: '48',
    endTermMax: '60',
    internalWeight: '40',
    endTermWeight: '60',
    targetPercentage: '80',
  })
  assert.equal(result.valid, true)
  assert.equal(result.finalPercentage, 80)
  assert.equal(result.requiredEndTermMarks, 48)
  assert.equal(result.targetStatus, 'secured')
})

test('weighted marks calculator validates weights sum to 100', () => {
  const result = calculateWeightedMarks({
    internalMarks: '32',
    internalMax: '40',
    endTermMarks: '48',
    endTermMax: '60',
    internalWeight: '30',
    endTermWeight: '60',
  })
  assert.equal(result.valid, false)
  assert.match(result.error, /add up to 100/)
})

test('weighted marks calculator flags an unreachable target', () => {
  const result = calculateWeightedMarks({
    internalMarks: '10',
    internalMax: '40',
    endTermMarks: '20',
    endTermMax: '60',
    internalWeight: '40',
    endTermWeight: '60',
    targetPercentage: '95',
  })
  assert.equal(result.valid, true)
  assert.equal(result.targetStatus, 'unreachable')
})


test('Ordinance 11 division estimator handles the published boundaries', () => {
  assert.equal(getOrdinance11Division('3.99').division, 'below-third-division-band')
  assert.equal(getOrdinance11Division('4.00').division, 'third-division')
  assert.equal(getOrdinance11Division('4.99').division, 'third-division')
  assert.equal(getOrdinance11Division('5.00').division, 'second-division')
  assert.equal(getOrdinance11Division('6.49').division, 'second-division')
  assert.equal(getOrdinance11Division('6.50').division, 'first-division')
})

test('Ordinance 11 exemplary performance is conditional at CGPA 10', () => {
  const result = getOrdinance11Division('10')
  assert.equal(result.division, 'first-division')
  assert.equal(result.exemplaryPerformancePossible, true)
})

test('division estimator rejects values outside the CGPA scale', () => {
  assert.equal(getOrdinance11Division('10.1').valid, false)
})

test('rechecking helper calculates the two-week reference date across a month boundary', () => {
  const result = calculateRecheckingWindow({ resultDate: '2026-12-20', todayDate: '2026-12-25' })
  assert.equal(result.valid, true)
  assert.equal(result.referenceDate, '2027-01-03')
  assert.equal(result.daysRemaining, 9)
  assert.equal(result.status, 'period-open')
})

test('rechecking helper handles leap years', () => {
  const result = calculateRecheckingWindow({ resultDate: '2024-02-20', todayDate: '2024-02-28' })
  assert.equal(result.referenceDate, '2024-03-05')
  assert.equal(result.daysRemaining, 6)
})

test('rechecking helper reports the reference date and an elapsed period', () => {
  const result = calculateRecheckingWindow({ resultDate: '2026-12-01', todayDate: '2026-12-25' })
  assert.equal(result.referenceDate, '2026-12-15')
  assert.equal(result.status, 'period-passed')
  assert.equal(result.daysRemaining, -10)
})

test('rechecking helper flags a result date that is still in the future', () => {
  const result = calculateRecheckingWindow({ resultDate: '2026-12-30', todayDate: '2026-12-25' })
  assert.equal(result.status, 'result-date-in-future')
  assert.equal(result.referenceDate, '2027-01-13')
})

test('rechecking helper rejects impossible calendar dates', () => {
  assert.equal(calculateRecheckingWindow({ resultDate: '2026-02-30', todayDate: '2026-02-25' }).valid, false)
})


test('promotion checker recognises the exact 50 percent credit threshold when credits are fractional', () => {
  const result = calculatePromotionCreditThreshold({
    totalYearCredits: '23',
    earnedYearCredits: '11.5',
    academicBreaksTaken: '0',
  })
  assert.equal(result.valid, true)
  assert.equal(result.exactHalfCredits, 11.5)
  assert.equal(result.meetsCreditThreshold, true)
  assert.equal(result.additionalCreditsNeeded, 0)
})

test('promotion checker reports the credit shortfall below the 50 percent threshold', () => {
  const result = calculatePromotionCreditThreshold({
    totalYearCredits: '24',
    earnedYearCredits: '10',
  })
  assert.equal(result.valid, true)
  assert.equal(result.exactHalfCredits, 12)
  assert.equal(result.meetsCreditThreshold, false)
  assert.equal(result.additionalCreditsNeeded, 2)
})

test('promotion checker warns when the student has used two academic breaks', () => {
  const result = calculatePromotionCreditThreshold({
    totalYearCredits: '24',
    earnedYearCredits: '12',
    academicBreaksTaken: '2',
  })
  assert.equal(result.valid, true)
  assert.equal(result.hasUsedTwoAcademicBreaks, true)
})

test('promotion checker rejects earned credits above the academic-year total', () => {
  const result = calculatePromotionCreditThreshold({
    totalYearCredits: '20',
    earnedYearCredits: '21',
  })
  assert.equal(result.valid, false)
})
