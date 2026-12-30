import { useMemo, useState } from 'react'

import { cn } from '../../lib/cn'
import { pretokenizeText } from '../forward-pass-hero/tokenize'
import { EXPERT_COUNT, SAMPLE_SENTENCE, TOP_K, expertLoads, routeToken } from './routing'

const EXPERT_INDICES = Array.from({ length: EXPERT_COUNT }, (_, index) => index)
const percent = (value: number): string => `${Math.round(value * 100)}%`

/**
 * An interactive top-k router. Each token of a fixed sentence (split by the real GPT-2
 * pretokenizer regex) is scored against eight experts, softmaxed, and sent to its top
 * two, with the two gate weights renormalised. The scores come from a fixed hash, so the
 * routing is illustrative: it shows how the mechanism works and why load can go uneven,
 * not any telemetry from the MoE handbook. Chosen experts are marked by a solid outline,
 * a filled bar and a "top-2" label, never by hue alone. Tokens are focusable buttons.
 */
export function MoeRouting() {
  const routes = useMemo(() => pretokenizeText(SAMPLE_SENTENCE).map(routeToken), [])
  const loads = useMemo(() => expertLoads(routes), [routes])
  const [active, setActive] = useState(0)
  const route = routes[active]
  const maxLoad = Math.max(...loads, 1)

  return (
    <figure className="mt-3 space-y-3">
      <div className="space-y-4 rounded-lg border border-border bg-surface p-4 sm:p-5">
        <div role="group" aria-label="Tokens of the sample sentence" className="flex flex-wrap gap-1.5">
          {routes.map((item, index) => (
            <button
              key={`${item.token}-${index}`}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={cn(
                'whitespace-pre rounded border px-2 py-1 font-mono text-sm',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700',
                index === active
                  ? 'border-2 border-brand-700 bg-brand-50 text-brand-700 dark:bg-brand-400/15 dark:text-brand-200'
                  : 'border-border text-muted hover:text-fg',
              )}
            >
              {item.token}
            </button>
          ))}
        </div>

        <ol className="grid grid-cols-4 gap-2 sm:grid-cols-8" aria-label="Experts">
          {EXPERT_INDICES.map((expert) => {
            const rank = route.selected.indexOf(expert)
            const chosen = rank !== -1
            return (
              <li
                key={expert}
                className={cn(
                  'flex flex-col items-center gap-1 rounded p-1.5 text-center text-xs',
                  chosen ? 'border-2 border-brand-700' : 'border border-dashed border-border',
                )}
              >
                <span className="font-mono">E{expert}</span>
                <span className="flex h-16 w-full items-end rounded-sm bg-border/40">
                  <span
                    className={cn(
                      'w-full rounded-sm transition-[height] motion-reduce:transition-none',
                      chosen ? 'bg-brand-700 dark:bg-brand-400' : 'bg-muted/50',
                    )}
                    style={{ height: `${Math.max(route.probabilities[expert] * 100, 3)}%` }}
                  />
                </span>
                <span className={cn('font-mono', chosen ? 'font-bold' : 'text-muted')}>
                  {chosen ? `top-${TOP_K} · ${percent(route.weights[rank])}` : percent(route.probabilities[expert])}
                </span>
              </li>
            )
          })}
        </ol>

        <div>
          <p className="mb-1 font-mono text-xs uppercase tracking-wide text-muted">
            Tokens routed per expert (whole sentence)
          </p>
          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {EXPERT_INDICES.map((expert) => (
              <li key={expert} className="space-y-0.5 text-center font-mono text-xs">
                <span className="block h-1.5 rounded-sm bg-border/40">
                  <span
                    className="block h-full rounded-sm bg-brand-700 dark:bg-brand-400"
                    style={{ width: `${(loads[expert] / maxLoad) * 100}%` }}
                  />
                </span>
                <span className={loads[expert] === 0 ? 'text-muted' : undefined}>
                  E{expert}: {loads[expert] === 0 ? 'idle' : loads[expert]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="sr-only" aria-live="polite">
          Token "{route.token.trim()}" goes to experts {route.selected.join(' and ')} with gate
          weights {route.weights.map(percent).join(' and ')}.
        </p>
      </div>
      <figcaption className="font-mono text-xs text-muted">
        Illustrative top-{TOP_K} router over {EXPERT_COUNT} experts: scores are a fixed hash of
        each token, a modelling choice and not data from the handbook.
      </figcaption>
    </figure>
  )
}
