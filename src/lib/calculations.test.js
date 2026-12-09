import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateDirectConversion,
  calculateSemesterCgpa,
  calculateRequiredSgpa,
  getEligibility,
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

test('target planner identifies an already achieved target', () => {
  const result = calculateRequiredSgpa({
    currentCgpa: '8.2',
    completedSemesters: '4',
    targetCgpa: '8',
    remainingSemesters: '2',
  })
  assert.equal(result.valid, true)
  assert.equal(result.status, 'achieved')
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
