/** Whether high is the aspirational end of an axis (`positive`) or the low, self-deprecating end (`negative`). */
export type VirtuePolarity = 'positive' | 'negative'

/** One axis of the engineering-virtues radar: a stance or habit, self-scored 1-10. */
export interface EngineeringVirtue {
  readonly label: string
  readonly axisLabel: string
  readonly rating: number
  readonly caption: string
  readonly polarity: VirtuePolarity
}

/** The ceiling every axis shares, so the radial grid and the accessible text agree. */
export const VIRTUE_SCALE_MAX = 10

export const ENGINEERING_VIRTUES: readonly EngineeringVirtue[] = [
  {
    label: 'Racquet sports',
    axisLabel: 'Racquet<br>sports',
    rating: 10,
    caption: 'My drug. Self-reported SOTA, reproducible at any court/table near you.',
    polarity: 'positive',
  },
  {
    label: 'F1 - A score and a sport',
    axisLabel: 'F1:<br> Score & Sport',
    rating: 9,
    caption:
      'Love a high F1 score, but adore Max Verstappen in a Redbull car.',
    polarity: 'positive',
  },
  {
    label: 'Dragon Ball Z/Super/GT',
    axisLabel: 'Dragon Ball Z/<br>Super/GT',
    rating: 8,
    caption: 'I eat like Goku, fight like Bulma. Remember the Goku v Jiren fight with 99% recall.',
    polarity: 'positive',
  },
  {
    label: 'Knowing when to start',
    axisLabel: 'Knowing<br>when to start',
    rating: 3,
    caption: 'Real cold start problem, weights warmup till almost fried.',
    polarity: 'negative',
  },
  {
    label: 'Obsession beats talent',
    axisLabel: 'Obsession<br>beats talent',
    rating: 8,
    caption:
      'No innate-talent parameter found at initialization. Compensated with obsession; it compounds.',
    polarity: 'positive',
  },
  {
    label: 'Walks + pop music',
    axisLabel: 'Walks +<br>pop music',
    rating: 8,
    caption: 'Tried it once in the hills. Understood recursion without a base case then.',
    polarity: 'positive',
  },
  {
    label: 'Seeks a bigger pond',
    axisLabel: 'Seeks a<br>bigger pond',
    rating: 8,
    caption:
      'If I am the smartest person in the room, I change room. The gradient is steeper next to better people.',
    polarity: 'positive',
  },
  {
    label: 'R tolerance',
    axisLabel: 'R<br>tolerance',
    rating: 1,
    caption: 'I built my girlfriend an entire ML framework so one R installation could be retired.',
    polarity: 'negative',
  },
  {
    label: 'Knowledge seeker',
    axisLabel: 'Knowledge<br>seeker',
    rating: 10,
    caption:
      'Infinite recursion: every paper answered pushes three more onto the stack. No base case.',
    polarity: 'positive',
  },
  {
    label: 'Selling myself',
    axisLabel: 'Selling<br>myself',
    rating: 4,
    caption: 'Chronically underfit. This entire website is the fine-tuning run.',
    polarity: 'negative',
  },
  {
    label: 'Buzzword tolerance',
    axisLabel: 'Buzzword<br>tolerance',
    rating: 1,
    caption:
      '"Passionate about synergy" fails to parse. If there is no number under the claim, it is an opinion.',
    polarity: 'negative',
  },
  {
    label: 'Gym bro',
    axisLabel: 'Gym<br>bro',
    rating: 6,
    caption: 'Peak shape is in an old checkpoint. Training has resumed - warm restart, higher peak.',
    polarity: 'positive',
  },
]

/** The framing line under the strengths radar: the axes I lean into. */
export const STRENGTHS_CAPTION =
  'The axes I lean into, self-scored 1-10 on a training set of one. Overfitting is the point.'

/** The framing line under the quirks radar: the axes I lean away from, on the same 1-10 scale. */
export const QUIRKS_CAPTION =
  'The axes I lean away from, on the same scale: 1 is less, 10 is more. ' +
  'A radius this small is a feature, not an underfit.'
