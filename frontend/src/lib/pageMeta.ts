/** Per-route document titles and descriptions. Authored copy, kept out of components. */
export const PAGE_META = {
  home: {
    title: 'latent-space - Aneesh Bose',
    description:
      'Aneesh Bose, NLP engineer: I make language models run faster, fit in less GPU memory, and stop confidently inventing things. Part portfolio, part lab notebook.',
  },
  projects: {
    title: 'Projects - latent-space',
    description:
      'Weights not included; the code is.',
  },
  writing: {
    title: 'Writing - latent-space',
    description:
      'Notes from the lab notebook: training runs, papers I could not stop thinking about, and the occasional LLM tangent. Published on Substack.',
  },
  resume: {
    title: 'Resume - Aneesh Bose',
    description:
      'The formal version: roles, dates, and grades for Aneesh Bose, NLP engineer in Lugano. Downloadable PDF and direct contact links.',
  },
  notFound: {
    title: '404 - latent-space',
    description: 'This route is not in the vocabulary. Everything real is one hop back.',
  },
} as const
