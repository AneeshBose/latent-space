import { describe, expect, it } from 'vitest'

import {
  EXPERT_COUNT,
  SAMPLE_SENTENCE,
  TOP_K,
  expertLoads,
  fnv1a,
  routeToken,
  routerLogits,
  softmax,
  topKIndices,
} from './routing'
import { pretokenizeText } from '../forward-pass-hero/tokenize'

describe('fnv1a', () => {
  it('matches the published FNV-1a 32-bit value for "a"', () => {
    expect(fnv1a('a')).toBe(0xe40c292c)
  })
})

describe('softmax', () => {
  it('splits equal logits evenly', () => {
    expect(softmax([0, 0])).toEqual([0.5, 0.5])
  })

  it('turns [0, ln 3] into [1/4, 3/4]', () => {
    const [low, high] = softmax([0, Math.log(3)])
    expect(low).toBeCloseTo(0.25, 12)
    expect(high).toBeCloseTo(0.75, 12)
  })
})

describe('topKIndices', () => {
  it('returns the largest scores best first, breaking ties by lower index', () => {
    expect(topKIndices([0.1, 0.5, 0.2, 0.5], 2)).toEqual([1, 3])
  })
})

describe('routeToken', () => {
  it('is deterministic', () => {
    expect(routeToken(' routed')).toEqual(routeToken(' routed'))
  })

  it('keeps logits inside [-2, 2]', () => {
    for (const logit of routerLogits(' dead')) {
      expect(logit).toBeGreaterThanOrEqual(-2)
      expect(logit).toBeLessThanOrEqual(2)
    }
  })

  it('selects TOP_K distinct experts whose renormalised weights sum to 1', () => {
    const route = routeToken('Experts')
    expect(route.selected).toHaveLength(TOP_K)
    expect(new Set(route.selected).size).toBe(TOP_K)
    expect(route.weights.reduce((sum, weight) => sum + weight, 0)).toBeCloseTo(1, 12)
    expect(route.probabilities.reduce((sum, p) => sum + p, 0)).toBeCloseTo(1, 12)
  })
})

describe('expertLoads', () => {
  it('assigns TOP_K slots per token across the sample sentence', () => {
    const routes = pretokenizeText(SAMPLE_SENTENCE).map(routeToken)
    const loads = expertLoads(routes)
    expect(loads).toHaveLength(EXPERT_COUNT)
    expect(loads.reduce((sum, load) => sum + load, 0)).toBe(routes.length * TOP_K)
  })
})
