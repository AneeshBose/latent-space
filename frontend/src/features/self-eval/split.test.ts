import { describe, expect, it } from 'vitest'

import { divergingValue, splitRadarAxes } from './split'
import { ENGINEERING_VIRTUES, VIRTUE_SCALE_MAX, type EngineeringVirtue } from './virtues'

const virtue = (over: Partial<EngineeringVirtue>): EngineeringVirtue => ({
  label: 'x',
  axisLabel: 'x',
  rating: 5,
  caption: 'c',
  polarity: 'positive',
  ...over,
})

describe('divergingValue', () => {
  it('keeps a positive score as its own signed height', () => {
    expect(divergingValue(virtue({ rating: 9, polarity: 'positive' }))).toBe(9)
    expect(divergingValue(virtue({ rating: 10, polarity: 'positive' }))).toBe(10)
  })

  it('keeps a negative score at its own magnitude, pointing down', () => {
    expect(divergingValue(virtue({ rating: 1, polarity: 'negative' }))).toBe(-1)
    expect(divergingValue(virtue({ rating: 4, polarity: 'negative' }))).toBe(-4)
  })
})

describe('splitRadarAxes', () => {
  it('groups every positive axis before every negative one, losing none', () => {
    const { positives, negatives, ordered } = splitRadarAxes(ENGINEERING_VIRTUES)
    expect(positives.every((axis) => axis.polarity === 'positive')).toBe(true)
    expect(negatives.every((axis) => axis.polarity === 'negative')).toBe(true)
    expect(positives.length).toBeGreaterThan(0)
    expect(negatives.length).toBeGreaterThan(0)
    expect(positives.length + negatives.length).toBe(ENGINEERING_VIRTUES.length)
    expect(ordered).toEqual([...positives, ...negatives])
  })

  it('plots every axis at its own score, 1 for less and 10 for more', () => {
    const { ordered } = splitRadarAxes(ENGINEERING_VIRTUES)
    for (const axis of ordered) {
      expect(axis.magnitude).toBe(axis.rating)
      expect(axis.magnitude).toBeGreaterThanOrEqual(0)
      expect(axis.magnitude).toBeLessThanOrEqual(VIRTUE_SCALE_MAX)
    }
  })
})
