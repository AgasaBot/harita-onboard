# Harita Onboard — Content Authoring Spec

You are writing learning content for "Harita Onboard", an employee onboarding platform mockup
for Harita Nickel (PT Trimegah Bangun Persada Tbk). New hires study these modules in their
first weeks. Content must be **factually grounded in the research briefs** in this folder
(01–06) — do not invent numbers, dates, or names. Where a detail is a reasonable industry
illustration rather than a verified Harita fact, keep it generic ("a typical shift…") rather
than fabricating specifics.

## Output format

Each module file is TypeScript at `src/content/modules/<id>.ts`:

```ts
import type { Module } from '../types'

export const module: Module = { ... }
```

Each quiz file is TypeScript at `src/content/quizzes/<setId>.ts`:

```ts
import type { Quiz } from '../types'

export const quiz: Quiz = { ... }
```

Read `src/content/types.ts` FIRST and follow it exactly. The file must compile under strict
TypeScript. Use straight single quotes for strings and escape apostrophes (`\'`), or use
double quotes for strings containing apostrophes. No backticks with `${}`. After writing,
verify with:

```
cd /Users/agasa/claude-project/HaritaDemo && npx tsc --noEmit --strict --module esnext --moduleResolution bundler --target es2020 --skipLibCheck src/content/modules/<file>.ts
```

(and fix any errors; same for quiz files).

## Module requirements

- **Depth**: 1,800–2,500 words of actual learner-facing text per module (≥10 minutes of study).
  5–7 sections, each with 3–8 blocks. `minutes`: set 10–14 realistically.
- **Block variety** per module, at minimum: one `stats` block, two `callout` blocks (vary the
  variants; `didyouknow` is loved), one `keyterms` block, one `list`, and one `timeline`,
  `table`, or `cards` where it fits the material. One `quote` where a real public testimonial
  fits (see Voice). 1–2 `video` blocks referencing REAL Harita Nickel YouTube content (see
  Videos).
- **`objectives`**: 3–5 learner outcomes ("Explain…", "Recognize…").
- **`keyTakeaways`**: 4–6 crisp sentences.
- **`topics`**: exactly the TopicIds assigned to your module (see assignments in the task).
- **Section ids**: kebab-case, unique within the module.
- **RichText**: plain sentences; `**bold**` allowed for emphasis of key terms. No markdown
  headings/links inside text. Keep paragraphs 2-4 sentences.

## Voice

- Warm, proud, welcoming — you are speaking to a new "Anak Tambang" (site family member).
  English primary, with Indonesian terms woven in and translated: "Dari Obi, untuk Indonesia"
  (From Obi, for Indonesia), K3 (Keselamatan dan Kesehatan Kerja — occupational health &
  safety), "Satu Harita, Satu Cerita" (One Harita, One Story).
- Address the reader as "you". Short sentences. Concrete numbers over adjectives.
- Real public testimonials you may quote (from the official careers site — use at most one
  per module, lightly translated to English, attribute by name & role):
  - Reysha Monica Baganu, Admin Industrial Relations — HR&GA: being placed at Site Kawasi
    made her more independent and connected with people from many regions.
  - La Ari, MHP Staff — Production: three years in, gained knowledge in his field and thanks
    Harita for the chance to grow.
  - Witri Iskandar, Mechanical Maintenance Crew — Power Plant: six years in, grateful for the
    many self-development activities beyond daily work.
  - Aldin Riadi, Compactor Operator — Production: beyond daily duties, he was given room to
    learn and explore Harita Nickel.
- Do NOT fabricate quotes from named executives.

## Videos

Reference only these real Harita Nickel YouTube items in `video` blocks. For `url`, use the
exact URL if listed, otherwise use a YouTube search URL of the exact title
(https://www.youtube.com/results?search_query=<title, URL-encoded>). Set `source: 'Harita Nickel — YouTube'`.

- Channel: https://www.youtube.com/@HaritaNickel (17.7k subscribers, 193 videos)
- Playlist "All About Harita": https://www.youtube.com/playlist?list=PLqo3YFM-pQGPRiSi8ICtbqjpbJqCX5LCW
- "Trailer Video — Akselerasi dari Tanah Obi untuk Indonesia" (0:15, 1.4M views)
- "Akselerasi Teknologi Pengolahan Nikel dari Tanah Obi, untuk Indonesia" (2:01, 14k views)
- "Pertama di Indonesia, Pabrik Bahan Baku Baterai Mobil Listrik — Halmahera Persada Lygend (HPAL)" (2:27, 16k views)
- "Bringing Technological Innovation, Harita Nickel Implements an Environmentally Friendly Nickel Processing" (7:01, 11k views)
- "Transformasi dari Tanah Obi" (4:34, 29k views)
- "Inspiratif! Pemuda Maluku Utara Berbagi Cerita Bekerja di Pulau Obi" (1:31, 5.6k views)
- "Dari Pulau Obi untuk Negeri, Perjalanan Penambangan dan Hilirisasi Harita Nickel" (0:15, 635k views)
- "Program SUTAN untuk Nelayan Obi" (2:39, 130k views)
- "Pentingnya Budaya K3 Menurut Supervisor Monitoring, Departemen OHS" (2:13, 10k views)
- "Latihan Tanggap Darurat Skala Besar untuk Kesiapsiagaan Bencana di Pulau Obi" (2:59, 694 views)
- "Harita Nickel Menuju Net Zero Emission" (3:29, 496 views)
- "Cerita Chef-nya Anak Tambang di Site Obi" (3:04, 268 views)
- "Youth Forum & Harita Saruma: Ruang Anak Muda Berkembang di Dunia Tambang" (2:20, 1.1k views)
- "Begini Cerita Para Penerjemah di Site Obi Harita Nickel" (3:57, 6.2k views)
- "Pembukaan Olimpiade Harita Nickel 2023: Satu Harita, Satu Cerita" (2:46, 1.1k views)
- "Cerita Lulusan PELITA IV: Kini Jadi Operator" (3:58)
- "Leksikonikel" video series (nickel terms explained)

## Quiz requirements (per set)

- Exactly 15 questions, `id` like 's1q01'…'s1q15'.
- Every question answerable **solely from the three module files of your set** — read them
  after they are written. Spread questions across the set's TopicIds (each topic ≥2 questions;
  for set 3, 'ethics-conduct' gets ≥4 since it is m8's only topic).
- 4 options each, exactly one correct (`answer` = index 0-3). Vary the position of the
  correct answer. Distractors plausible, same category as the answer (e.g. all years, all
  percentages). No "All of the above".
- `explanation`: 1-3 sentences that teach — state the right answer AND why, referencing the
  fact from the module.
- Difficulty mix: ~5 recall, ~7 comprehension, ~3 applied-scenario ("You notice X — what do
  you do first?" style, especially for safety/ethics).
- `passScore`: 80.
- Title the quiz after the set (e.g. "Set 1 Checkpoint — Knowing Harita").
