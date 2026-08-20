import type { Quiz } from '../types'

export const quiz: Quiz = {
  setId: 'set2',
  title: 'Set 2 Checkpoint — Our Business',
  passScore: 80,
  questions: [
    {
      id: 's2q01',
      topic: 'nickel-basics',
      question:
        'Since what year has Indonesia banned the export of unprocessed nickel ore under its **hilirisasi** (downstreaming) policy?',
      options: ['2014', '2018', '2020', '2023'],
      answer: 2,
      explanation:
        'Since 2020, Indonesia has banned the export of unprocessed nickel ore. Hilirisasi requires ore to be transformed into higher-value products inside Indonesia — the reason Harita processes all Obi ore at the integrated Kawasi complex.',
    },
    {
      id: 's2q02',
      topic: 'nickel-basics',
      question: 'Which statement correctly describes **limonite** ore at Obi?',
      options: [
        'The deeper laterite layer, typically around 1.5% nickel and above, smelted via RKEF',
        'The iron-rich upper laterite layer, lower in nickel but relatively rich in cobalt, processed via HPAL',
        'A hard-rock vein ore that must be blasted from deep underground shafts',
        'A magnesium silicate ore fed directly to stainless steel mills without processing',
      ],
      answer: 1,
      explanation:
        'Limonite is the iron-rich upper layer of the laterite — lower in nickel grade but relatively rich in cobalt — and it is leached in the HPAL plants. The deeper, higher-grade layer is saprolite, which goes to the RKEF smelters.',
    },
    {
      id: 's2q03',
      topic: 'mining-ops',
      question: 'How much nickel ore did Harita sell in FY2024?',
      options: [
        '23.75 million wmt',
        '5.49 million wmt',
        '5.05 million wmt',
        '63.43 million wmt',
      ],
      answer: 0,
      explanation:
        'In FY2024 the mines sold 23.75 million wet metric tonnes of nickel ore, delivered to affiliated processing plants on Obi. The 5.49 million wmt figure is what was delivered in Q1 2025 alone.',
    },
    {
      id: 's2q04',
      topic: 'mining-ops',
      question:
        'Your team is preparing to open a new mining area that falls in a high-risk zone. According to Harita\'s Sustainability Policy, what must happen **before** any clearing begins?',
      options: [
        'Blend ore from the new area into stockpiles to test its grade',
        'Build a dedicated haul road so trucks can reach the area quickly',
        'Notify offtake customers that new ore supply is coming',
        'Complete environmental studies, including a High Conservation Value (HCV) assessment',
      ],
      answer: 3,
      explanation:
        'Before a new area is opened, environmental studies must be completed — including HCV assessments, which the Sustainability Policy mandates for high-risk zones alongside the AMDAL permit process. The policy also prohibits clearing primary forest.',
    },
    {
      id: 's2q05',
      topic: 'mining-ops',
      question:
        'You are checking ore routing at the pit. A truck is loaded with iron-rich ore dug from the upper laterite layer, relatively rich in cobalt. Where should this ore be sent?',
      options: [
        'To the RKEF smelters as ferronickel feed',
        'To the HPAL plant stockpiles',
        'To the overburden dump as waste material',
        'Straight to the port for export as raw ore',
      ],
      answer: 1,
      explanation:
        'Iron-rich, cobalt-rich upper-layer ore is limonite, and grade control routes it to the HPAL stockpiles. It is no longer dumped as overburden — that is Harita\'s mineral conservation — and exporting unprocessed ore has been banned since 2020.',
    },
    {
      id: 's2q06',
      topic: 'hpal-refining',
      question:
        'When was Indonesia\'s first MHP produced at PT Halmahera Persada Lygend (HPL)?',
      options: ['October 2018', 'April 2021', 'May 2021', 'August 2024'],
      answer: 2,
      explanation:
        'HPL produced Indonesia\'s first MHP in May 2021. Construction had begun in October 2018 and trial operations started in April 2021; August 2024 is when ONC, the second HPAL plant, reached full commercial operation.',
    },
    {
      id: 's2q07',
      topic: 'hpal-refining',
      question:
        'Inside an HPAL autoclave, at around 250°C and 40–50 bar with concentrated sulphuric acid, what happens to the limonite slurry?',
      options: [
        'Nickel and cobalt dissolve into solution while most of the iron stays behind as solid residue',
        'The ore melts into a molten iron–nickel alloy',
        'Cobalt evaporates as a gas and is captured, leaving nickel in the solids',
        'The slurry is dried directly into MHP powder ready for sale',
      ],
      answer: 0,
      explanation:
        'Under high heat and pressure, the acid dissolves nickel and cobalt into solution while most of the iron remains as solid residue. HPAL dissolves the metals — it is the RKEF route that melts ore into an alloy.',
    },
    {
      id: 's2q08',
      topic: 'hpal-refining',
      question: 'Why must the HPAL autoclaves be lined with **titanium**?',
      options: [
        'Titanium acts as a catalyst that speeds up the leaching reaction',
        'Titanium provides the strength needed to contain molten metal',
        'Titanium improves the purity of the final nickel product',
        'Hot, concentrated sulphuric acid attacks ordinary steel, so titanium is needed to withstand it',
      ],
      answer: 3,
      explanation:
        'Hot, concentrated sulphuric acid attacks ordinary steel, so the autoclaves must be titanium-lined to survive the extreme conditions — one reason HPAL is considered one of the hardest processes in the metals industry.',
    },
    {
      id: 's2q09',
      topic: 'products',
      question:
        'Which Harita product is sold almost entirely to the **stainless steel** industry?',
      options: [
        'MHP (Mixed Hydroxide Precipitate)',
        'Nickel sulphate',
        'Cobalt sulphate',
        'Ferronickel (FeNi)',
      ],
      answer: 3,
      explanation:
        'Ferronickel — the iron–nickel alloy from the RKEF smelters, typically around 20–25% nickel — goes almost entirely to stainless steel makers. MHP, nickel sulphate and cobalt sulphate all serve the EV battery supply chain.',
    },
    {
      id: 's2q10',
      topic: 'products',
      question:
        'What is the typical composition of **MHP**, the intermediate product of the HPAL plants?',
      options: [
        'About 35–40% nickel and 3–4% cobalt',
        'About 20–25% nickel with no cobalt',
        'About 22% nickel and 21% cobalt',
        'About 1.5% nickel and 1.3% cobalt',
      ],
      answer: 0,
      explanation:
        'MHP typically contains about 35–40% nickel and 3–4% cobalt on a dry basis. The 20–25% figure is ferronickel\'s nickel content, and 22% and 21% are the metal contents of the nickel sulphate and cobalt sulphate crystals.',
    },
    {
      id: 's2q11',
      topic: 'sustainability',
      question: 'How does Harita manage the tailings from its HPAL operations?',
      options: [
        'Through Deep Sea Tailings Placement (DSTP) into the waters off Obi',
        'In conventional wet tailings dams behind earth embankments',
        'Pressed to remove water and stacked in engineered facilities — Indonesia\'s first Dry Stack Tailings Facility',
        'Shipped off-island to a licensed mainland treatment site',
      ],
      answer: 2,
      explanation:
        'Harita operates the first Dry Stack Tailings Facility in Indonesia: tailings are pressed to remove water and stacked, partly in former mining pits, within engineered multi-layer containment. DSTP is unequivocally prohibited, and wet dams were avoided because they can fail catastrophically.',
    },
    {
      id: 's2q12',
      topic: 'sustainability',
      question: 'What are Harita\'s headline climate commitments?',
      options: [
        'Minus 50% GHG by 2035 and net zero by 2050',
        'Minus 30% absolute GHG by 2030 (versus a 2022 baseline) and net zero by 2060',
        'Carbon neutrality by 2043 and net zero by 2070',
        'Minus 30% GHG by 2043 and net zero by 2080',
      ],
      answer: 1,
      explanation:
        'Harita has committed to cutting absolute greenhouse gas emissions 30% by 2030 against a 2022 baseline, and to net zero by 2060, aligned with Indonesia\'s national target. The year 2043 is the separate net conservation gain commitment.',
    },
    {
      id: 's2q13',
      topic: 'sustainability',
      question:
        'A family member messages you about news reports of chromium-6 in Kawasi\'s drinking water. What is the best way to respond?',
      options: [
        'Dismiss the reports as fake news spread by competitors',
        'Acknowledge the reporting, explain what the company has done and monitors today, and point them to the published sustainability reports',
        'Explain that employees are not allowed to discuss the topic',
        'Assure them independent studies proved the water was always perfectly safe',
      ],
      answer: 1,
      explanation:
        'Never dismiss the question. Acknowledge the reporting, state the concrete changes — treated piped water from the Akelamo River, real-time SPARING effluent monitoring, an independent Tempo–ITB review — and point people to the published sustainability reports. Credibility comes from facing hard questions with facts.',
    },
    {
      id: 's2q14',
      topic: 'esg-programs',
      question: 'In October 2024, Harita became the first mine in Indonesia to do what?',
      options: [
        'Achieve a PROPER Gold environmental rating',
        'Publish a sustainability report under GRI standards',
        'Formally commit to an audit under IRMA, the Initiative for Responsible Mining Assurance',
        'Receive ISO 14001 environmental certification',
      ],
      answer: 2,
      explanation:
        'In October 2024 Harita became the first mine in Indonesia to commit to an IRMA audit — widely seen as the most demanding responsible-mining standard. The April 2025 on-site assessment was also the first IRMA audit anywhere of an integrated mining-and-processing site.',
    },
    {
      id: 's2q15',
      topic: 'esg-programs',
      question: 'What does the **SUTAN** program support?',
      options: [
        'Obi\'s fishing communities (nelayan)',
        'Vocational training whose graduates become equipment operators',
        'Rooftop solar installation on employee housing',
        'Coral reef transplantation in Obi waters',
      ],
      answer: 0,
      explanation:
        'SUTAN supports Obi\'s fishing communities — the nelayan. The vocational training program whose graduates have become equipment operators at site is PELITA, a separate livelihood initiative.',
    },
  ],
}
