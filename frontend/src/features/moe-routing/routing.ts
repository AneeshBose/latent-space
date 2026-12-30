export const EXPERT_COUNT = 8
export const TOP_K = 2

/** The sentence the diagram routes. Fixed so the figure is deterministic and checkable. */
export const SAMPLE_SENTENCE = 'Experts that never get routed are dead weight.'

const FNV_OFFSET_BASIS = 0x811c9dc5
const FNV_PRIME = 0x01000193
const LOGIT_BUCKETS = 4001
const LOGIT_RANGE = 2

/** 32-bit FNV-1a over UTF-16 code units; stable across runs and platforms. */
export function fnv1a(text: string): number {
  let hash = FNV_OFFSET_BASIS
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, FNV_PRIME)
  }
  return hash >>> 0
}

/** Numerically stable softmax: subtracting the max leaves the result unchanged. */
export function softmax(logits: readonly number[]): number[] {
  const peak = Math.max(...logits)
  const exponentials = logits.map((logit) => Math.exp(logit - peak))
  const total = exponentials.reduce((sum, value) => sum + value, 0)
  return exponentials.map((value) => value / total)
}

/** Indices of the `k` largest scores, best first; ties go to the lower index. */
export function topKIndices(scores: readonly number[], k: number): number[] {
  return scores
    .map((score, index) => ({ score, index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, k)
    .map((entry) => entry.index)
}

/**
 * Router logits for one token: a fixed hash of `token#expert`, mapped to [-2, 2]. This is
 * a modelling choice standing in for a learned router, not published telemetry.
 */
export function routerLogits(token: string, expertCount: number = EXPERT_COUNT): number[] {
  return Array.from({ length: expertCount }, (_, expert) => {
    const bucket = fnv1a(`${token}#${expert}`) % LOGIT_BUCKETS
    return (bucket / (LOGIT_BUCKETS - 1)) * 2 * LOGIT_RANGE - LOGIT_RANGE
  })
}

export interface TokenRoute {
  readonly token: string
  /** Softmax over all experts; sums to 1. */
  readonly probabilities: readonly number[]
  /** The top-k expert indices, best first. */
  readonly selected: readonly number[]
  /** Probabilities of the selected experts renormalised to sum to 1, in `selected` order. */
  readonly weights: readonly number[]
}

/** Route one token: softmax the logits, keep the top-k, renormalise their weights. */
export function routeToken(token: string): TokenRoute {
  const probabilities = softmax(routerLogits(token))
  const selected = topKIndices(probabilities, TOP_K)
  const selectedMass = selected.reduce((sum, expert) => sum + probabilities[expert], 0)
  const weights = selected.map((expert) => probabilities[expert] / selectedMass)
  return { token, probabilities, selected, weights }
}

/** How many tokens each expert receives across `routes`. */
export function expertLoads(routes: readonly TokenRoute[]): number[] {
  const loads = Array.from({ length: EXPERT_COUNT }, () => 0)
  for (const route of routes) {
    for (const expert of route.selected) {
      loads[expert] += 1
    }
  }
  return loads
}
