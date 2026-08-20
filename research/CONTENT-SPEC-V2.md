# Harita Onboard — Content Spec v2 (REWRITE)

The v1 modules were rejected as **too text-heavy and monotonous**: 55–65% plain
paragraphs, the identical block formula in every module, zero visuals, zero
interaction. You are rewriting one module to a much higher bar. This platform
will actually be used by new hires — write like the best corporate learning
you have ever seen, not like a report.

Everything in CONTENT-SPEC.md still applies (schema compliance, factual
grounding in the research briefs, voice, real videos only, tsc verification)
EXCEPT where this file overrides it.

## The new bar

**1. Show, don't lecture.** Open every section with something concrete — a
scene, a number, a question, a decision the learner will face. Delete
throat-clearing ("Values matter because...", "It is important to note...",
"In this section we will..."). If a sentence would survive in any company's
onboarding, cut or sharpen it until it could only be about Harita.

**2. Interleave, never stack.** Never more than TWO `p` blocks in a row.
Plain paragraphs must be **under 40% of all blocks**. Paragraphs are 1–3
sentences. Vary the rhythm: text → visual → interaction → text.

**3. Visual anchors.** New block kinds exist (read `src/content/types.ts`
FIRST — it changed). Every module MUST use:
- ≥1 `figure` block — a branded SVG diagram. Available figure ids and what
  they show are listed in the FigureId type comments. Use the figures
  assigned to your module (see task); place each where it teaches, with a
  one-line `caption` that adds information (not "the diagram above shows...").
- ≥1 `flipcards` OR `steps` block (both where natural). Flipcards for
  term→meaning, myth→fact, value→behavior. Steps for any process or sequence.
- `stats` for numbers, `table` for true comparisons, `timeline` for history.

**4. Active learning.** ≥2 `check` blocks per module (3 is better), spaced
across sections — one after any dense idea. They are practice, not graded:
plausible distractors, and `correct`/`incorrect` feedback that TEACHES in one
or two sentences. Do not reuse checkpoint quiz questions verbatim — test the
same ideas from a different angle.

**5. `accordion`** for FAQ-shaped material (do's & don'ts, "what if..."
questions, packing lists, first-90-days questions). Max one per module.

**6. Tighter overall.** 1,400–1,900 words of learner-facing prose (the
interactives carry the rest of the study time — `minutes` stays 10–14).
5–6 sections. `objectives` max 4, each ≤12 words. `keyTakeaways` 4–5 crisp
lines. `keyterms` max 5 terms, only ones a new hire will actually hear on
site. Max 1 `video` block (2 only if both truly earn it) — keep them from the
verified list in CONTENT-SPEC.md.

**7. Voice.** Warm, direct, proud; "you" throughout. Bahasa terms woven in
and translated on first use. Sentences mostly short. Concrete > abstract:
"the mess serves three free buffet meals a day" beats "comprehensive catering
facilities are provided". Never bureaucratic, never breathless.

**Banned phrases**: "It is important to note", "plays a vital role",
"In this module/section", "As mentioned", "a testament to", "state-of-the-art",
"World-class", "not just X, but Y" (max once per module), "journey" as filler.

## Hard constraints — DO NOT BREAK

- **The checkpoint quiz must stay valid.** Read your set's quiz file
  (`src/content/quizzes/<setId>.ts`). Every fact a quiz question relies on
  MUST remain present and unambiguous in the rewritten set. Your module id,
  `setId`, `order`, and `topics` array must not change.
- Section ids may change, but keep them kebab-case and unique.
- File still exports `export const module: Module = {...}` at the same path.
- Compile check (same command as CONTENT-SPEC.md) must pass before you finish.

## Model example (the quality target)

```ts
{
  kind: 'p',
  text:
    'Stand at the Kawasi jetty and look inland: one island, two completely different factories. Every tonne of ore that leaves our pits takes one of two roads — and which road is decided **millions of years before we dig**, by how deep it sits.',
},
{ kind: 'figure', figure: 'laterite-profile', caption: 'Depth decides the road: limonite goes to chemistry, saprolite to fire.' },
{
  kind: 'check',
  question: 'A truck is loaded with ore from the deeper, higher-grade layer. Where is it heading?',
  options: ['The HPAL plant', 'The RKEF smelter', 'The dry stack facility', 'The port, for export'],
  answer: 1,
  correct: 'Saprolite (≥1.5% Ni) feeds the RKEF smelters and becomes ferronickel. Ore export has been banned since 2020 — everything is processed on the island.',
  incorrect: 'Deeper means saprolite — the ≥1.5% Ni layer that feeds the RKEF smelters. HPAL takes the shallower limonite; nothing is exported raw since the 2020 ban.',
},
```

Notice: scene → diagram → check, zero filler, every sentence carries a fact.
