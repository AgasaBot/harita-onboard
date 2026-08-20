import type { LearningSet, TopicInfo } from './types'

export const SETS: LearningSet[] = [
  {
    id: 'set1',
    order: 1,
    title: 'Knowing Harita',
    tagline: 'Dari Obi, untuk Indonesia',
    description:
      'Where we came from, what we believe, and the island we call home. The story of Harita Nickel, our vision and H.A.R.I.T.A values, and Obi Island.',
    color: 'gold',
  },
  {
    id: 'set2',
    order: 2,
    title: 'Our Business',
    tagline: 'From ore to the batteries of the future',
    description:
      'Nickel from the ground up: how we mine saprolite and limonite, how HPAL and RKEF turn ore into MHP, nickel sulphate, cobalt sulphate and ferronickel — sustainably.',
    color: 'teal',
  },
  {
    id: 'set3',
    order: 3,
    title: 'Working at Harita',
    tagline: 'Satu Harita, Satu Cerita',
    description:
      'How we work and grow together: K3 safety culture, our code of conduct, and life, learning and career growth at Site Obi and beyond.',
    color: 'navy',
  },
]

export const TOPICS: TopicInfo[] = [
  // Set 1
  { id: 'history', label: 'Company history & milestones', moduleId: 'm1-harita-story' },
  { id: 'group-structure', label: 'Harita Group & structure', moduleId: 'm1-harita-story' },
  { id: 'vision-mission', label: 'Vision & mission', moduleId: 'm2-vision-values' },
  { id: 'core-values', label: 'H.A.R.I.T.A core values', moduleId: 'm2-vision-values' },
  { id: 'obi-island', label: 'Obi Island & Site Kawasi', moduleId: 'm3-obi-island' },
  { id: 'community', label: 'Community & culture of Obi', moduleId: 'm3-obi-island' },
  // Set 2
  { id: 'nickel-basics', label: 'Nickel fundamentals', moduleId: 'm4-nickel-mining' },
  { id: 'mining-ops', label: 'Mining operations', moduleId: 'm4-nickel-mining' },
  { id: 'hpal-refining', label: 'HPAL & refining technology', moduleId: 'm5-ore-to-battery' },
  { id: 'products', label: 'Products & value chain', moduleId: 'm5-ore-to-battery' },
  { id: 'sustainability', label: 'Environmental management', moduleId: 'm6-sustainability' },
  { id: 'esg-programs', label: 'ESG & community programs', moduleId: 'm6-sustainability' },
  // Set 3
  { id: 'safety-k3', label: 'K3 safety culture', moduleId: 'm7-safety-k3' },
  { id: 'emergency', label: 'Emergency preparedness', moduleId: 'm7-safety-k3' },
  { id: 'ethics-conduct', label: 'Ethics & code of conduct', moduleId: 'm8-ethics-conduct' },
  { id: 'site-life', label: 'Life at Site Obi', moduleId: 'm9-life-growth' },
  { id: 'growth-development', label: 'Learning & career growth', moduleId: 'm9-life-growth' },
  { id: 'people-programs', label: 'People programs & events', moduleId: 'm9-life-growth' },
]

export const MODULE_IDS = [
  'm1-harita-story',
  'm2-vision-values',
  'm3-obi-island',
  'm4-nickel-mining',
  'm5-ore-to-battery',
  'm6-sustainability',
  'm7-safety-k3',
  'm8-ethics-conduct',
  'm9-life-growth',
] as const

export const SET_MODULES: Record<string, string[]> = {
  set1: ['m1-harita-story', 'm2-vision-values', 'm3-obi-island'],
  set2: ['m4-nickel-mining', 'm5-ore-to-battery', 'm6-sustainability'],
  set3: ['m7-safety-k3', 'm8-ethics-conduct', 'm9-life-growth'],
}
