// ---------------------------------------------------------------------------
// Content model for Harita Onboard learning modules & quizzes.
// Module content files live in src/content/modules/*.ts and export a Module.
// Quiz files live in src/content/quizzes/*.ts and export a Quiz.
// ---------------------------------------------------------------------------

/**
 * Inline emphasis: plain strings may contain **bold** spans; the renderer
 * converts them. No other markdown is supported — use blocks instead.
 */
export type RichText = string

/** Hand-crafted branded SVG figures rendered by src/components/figures.tsx. */
export type FigureId =
  | 'obi-map' // Obi island with Kawasi, industrial estate, port
  | 'value-chain' // ore → RKEF/HPAL → products → stainless / EV batteries
  | 'laterite-profile' // soil cross-section: limonite vs saprolite layers
  | 'hpal-flow' // ore slurry → autoclave → CCD → neutralisation → MHP
  | 'harita-values' // six H.A.R.I.T.A value tiles
  | 'journey-to-obi' // Jakarta → Ternate → boat → Kawasi travel strip
  | 'k3-hierarchy' // hierarchy of controls pyramid
  | 'speak-up' // whistleblowing / report flow
  | 'dry-stack' // dry stack tailings cross-section vs deep-sea disposal
  | 'roster-cycle' // 10 weeks on / 2 weeks off cycle

export type Block =
  | { kind: 'p'; text: RichText }
  | { kind: 'h3'; text: string }
  | { kind: 'list'; ordered?: boolean; items: RichText[] }
  | { kind: 'figure'; figure: FigureId; caption?: RichText }
  | {
      /** Tap-to-reveal cards; front = term/prompt, back = the reveal. */
      kind: 'flipcards'
      items: { front: string; frontSub?: string; back: RichText }[]
    }
  | {
      /** Inline knowledge check — instant feedback, NOT graded. */
      kind: 'check'
      question: RichText
      options: RichText[]
      answer: number
      correct: RichText // shown when right: reinforce the why
      incorrect: RichText // shown when wrong: teach, do not scold
    }
  | {
      /** Visual numbered stepper for processes and sequences. */
      kind: 'steps'
      items: { icon?: string; title: string; text: RichText }[]
    }
  | {
      /** Expandable Q&A rows — good for FAQs and do's & don'ts. */
      kind: 'accordion'
      items: { q: string; a: RichText }[]
    }
  | {
      kind: 'callout'
      variant: 'info' | 'tip' | 'didyouknow' | 'important' | 'story'
      title?: string
      text: RichText
    }
  | { kind: 'quote'; text: RichText; by?: string; role?: string }
  | { kind: 'stats'; items: { value: string; label: string; sub?: string }[] }
  | { kind: 'timeline'; items: { year: string; title: string; text: RichText }[] }
  | { kind: 'keyterms'; items: { term: string; def: RichText }[] }
  | { kind: 'table'; headers: string[]; rows: RichText[][] }
  | { kind: 'cards'; items: { icon?: string; title: string; text: RichText }[] }
  | {
      kind: 'video'
      title: string
      desc: RichText
      url: string
      duration?: string
      source?: string
    }

export interface ModuleSection {
  id: string
  title: string
  blocks: Block[]
}

export interface Module {
  id: string // e.g. 'm1-harita-story'
  setId: SetId
  order: number // 1..3 within its set
  title: string
  subtitle: string
  minutes: number // estimated study time
  heroIcon: string // single emoji used in cards
  objectives: string[]
  sections: ModuleSection[]
  keyTakeaways: string[]
  /** Topic tags this module teaches; quiz questions reference these. */
  topics: TopicId[]
}

export type SetId = 'set1' | 'set2' | 'set3'

export interface LearningSet {
  id: SetId
  order: number
  title: string
  tagline: string
  description: string
  color: 'teal' | 'gold' | 'navy'
}

// Topic taxonomy — the bridge between quiz performance and tailored review
// material. Every quiz question is tagged with exactly one topic; every topic
// maps back to one module (and optionally a section) for review.
export type TopicId =
  // Set 1 — Knowing Harita
  | 'history'
  | 'group-structure'
  | 'vision-mission'
  | 'core-values'
  | 'obi-island'
  | 'community'
  // Set 2 — Our Business
  | 'nickel-basics'
  | 'mining-ops'
  | 'hpal-refining'
  | 'products'
  | 'sustainability'
  | 'esg-programs'
  // Set 3 — Working at Harita
  | 'safety-k3'
  | 'emergency'
  | 'ethics-conduct'
  | 'site-life'
  | 'growth-development'
  | 'people-programs'

export interface TopicInfo {
  id: TopicId
  label: string
  moduleId: string
  sectionId?: string
}

export interface QuizQuestion {
  id: string
  topic: TopicId
  question: RichText
  options: RichText[]
  answer: number // index into options
  explanation: RichText
}

export interface Quiz {
  setId: SetId
  title: string
  passScore: number // percent
  questions: QuizQuestion[]
}
