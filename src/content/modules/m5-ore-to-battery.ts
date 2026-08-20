import type { Module } from '../types'

export const module: Module = {
  id: 'm5-ore-to-battery',
  setId: 'set2',
  order: 2,
  title: 'From Ore to Battery: HPAL & Refining',
  subtitle:
    'Two technologies on one island turn Obi\'s laterite into stainless steel\'s favourite alloy — and the chemicals inside EV batteries.',
  minutes: 12,
  heroIcon: '🔋',
  objectives: [
    'Explain why saprolite goes to RKEF and limonite to HPAL.',
    'Describe how HPAL turns limonite slurry into MHP.',
    'Match all four products to their buyers and end uses.',
    'Recall the headline capacities and milestone dates of our plants.',
  ],
  sections: [
    {
      id: 'two-roads',
      title: 'Two Roads from One Island',
      blocks: [
        {
          kind: 'p',
          text:
            'Two trucks leave the same pit on the same morning. One carries **saprolite** — the deeper layer, roughly 1.5% nickel and up. The other carries **limonite** — the shallow, iron-rich layer, leaner in nickel but carrying cobalt. By tonight, one load is headed for a furnace and a life as stainless steel; the other, for a pressure vessel and a life inside an EV battery.',
        },
        {
          kind: 'table',
          headers: ['Route', 'Ore feed', 'How it works', 'Product', 'Ends up in'],
          rows: [
            [
              '**RKEF** — fire',
              'Saprolite (deeper, higher grade)',
              'Rotary kilns + electric furnaces **melt** the ore',
              'Ferronickel (FeNi)',
              'Stainless steel',
            ],
            [
              '**HPAL** — chemistry',
              'Limonite (upper layer, cobalt-rich)',
              'Sulphuric acid under heat and pressure **dissolves** the metals',
              'MHP → nickel + cobalt sulphate',
              'EV lithium-ion batteries',
            ],
          ],
        },
        {
          kind: 'check',
          question:
            'A ship at the Kawasi jetty is loading **ferronickel**. Which ore did that cargo begin as?',
          options: [
            'Limonite — the shallow, cobalt-rich layer',
            'Saprolite — the deeper, higher-grade layer',
            'A blend of both, leached in acid',
            'Imported ore — Obi only refines',
          ],
          answer: 1,
          correct:
            'Ferronickel is the RKEF product, and RKEF eats saprolite — the deeper layer at roughly 1.5% nickel and above. If the product is a metal alloy, it came from fire.',
          incorrect:
            'Work backwards from the product: ferronickel is a metal alloy, alloys come from the RKEF furnaces, and RKEF is fed with saprolite — the deeper, higher-grade layer. Limonite goes to HPAL and leaves as chemicals.',
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'Waste rock no more',
          text:
            'For decades, Indonesian miners pushed limonite aside as overburden — waste sitting on top of the saprolite they wanted. HPAL flipped the economics: the once-discarded layer now yields the island\'s most valuable products. Harita calls it **mineral conservation**, and it is why nothing at the pit is written off as waste ore anymore.',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'RKEF',
              def: 'Rotary Kiln–Electric Furnace — the smelting route that melts saprolite into ferronickel.',
            },
            {
              term: 'HPAL',
              def: 'High-Pressure Acid Leach — the chemical route that dissolves nickel and cobalt out of limonite with sulphuric acid.',
            },
            {
              term: 'Autoclave',
              def: 'The titanium-lined pressure vessel where HPAL leaching happens — around 250°C and 40–50 bar.',
            },
            {
              term: 'MHP',
              def: 'Mixed Hydroxide Precipitate — HPAL\'s intermediate nickel–cobalt product, about 35–40% Ni and 3–4% Co.',
            },
            {
              term: 'FeNi',
              def: 'Ferronickel — the iron–nickel alloy (about 20–25% Ni) that RKEF sells to stainless steel makers.',
            },
          ],
        },
      ],
    },
    {
      id: 'pressure-cooker',
      title: 'Inside the Pressure Cooker',
      blocks: [
        {
          kind: 'p',
          text:
            '**HPAL — High-Pressure Acid Leach — melts nothing.** Inside titanium-lined autoclaves, limonite slurry meets concentrated **sulphuric acid at around 250°C and 40–50 bar**. Nickel and cobalt dissolve into solution; most of the iron stays behind as solid residue.',
        },
        {
          kind: 'figure',
          figure: 'hpal-flow',
          caption:
            'Leach in the autoclave, wash out the solids in the CCD train, neutralise away the impurities, precipitate the metals as MHP — dissolved, never melted.',
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'Why titanium, and why it is hard',
          text:
            'Hot, concentrated sulphuric acid eats ordinary steel — so the autoclaves must be lined with **titanium**, and temperature, pressure and acid dosing are watched around the clock. HPAL is rated among the hardest processes in the metals industry, infamous worldwide for ramp-ups that drag on for years. HPL went from first construction to first product in under three years.',
        },
        {
          kind: 'check',
          question:
            'A sample is drawn from the liquid leaving the autoclave. What is dissolved in it?',
          options: [
            'Mostly iron — the nickel stays solid',
            'Nickel and cobalt — most of the iron stayed behind as solid residue',
            'Nothing — the metals have melted into an alloy',
            'Sulphur, later recovered to make fresh acid',
          ],
          answer: 1,
          correct:
            'That solution is the whole point: acid, heat and pressure pull nickel and cobalt into liquid while rejecting most of the iron as solids. Melting is RKEF\'s trick, not HPAL\'s.',
          incorrect:
            'HPAL dissolves rather than melts. At around 250°C and 40–50 bar, the acid takes nickel and cobalt into solution and leaves most of the iron as solid residue — that nickel–cobalt liquid is what the rest of the plant cleans and captures.',
        },
        {
          kind: 'p',
          text:
            'The captured metals come out as **MHP — Mixed Hydroxide Precipitate** — a damp cake of roughly **35–40% nickel and 3–4% cobalt**. It never travels far: on the same site, MHP is re-dissolved and refined into battery-grade **nickel sulphate** and **cobalt sulphate** crystals.',
        },
        {
          kind: 'video',
          title:
            'Pertama di Indonesia, Pabrik Bahan Baku Baterai Mobil Listrik — Halmahera Persada Lygend (HPAL)',
          desc:
            'Walk through HPL — the first plant in Indonesia making EV-battery raw materials — and see the autoclaves and refinery from this section.',
          url: 'https://www.youtube.com/results?search_query=Pertama+di+Indonesia+Pabrik+Bahan+Baku+Baterai+Mobil+Listrik+Halmahera+Persada+Lygend+HPAL',
          duration: '2:27',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'four-products',
      title: 'Four Products, One Jetty',
      blocks: [
        {
          kind: 'p',
          text:
            'Only four products ever cross the jetty: one made by fire, three by chemistry. Flip each card to see what it is — and who is waiting for it.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Ferronickel',
              frontSub: 'FeNi — made by fire',
              back:
                'An iron–nickel alloy, about **20–25% nickel**, from the RKEF smelters. Sold almost entirely to **stainless steel** makers. 2024 sales: **126,344 tonnes**.',
            },
            {
              front: 'MHP',
              frontSub: 'Mixed Hydroxide Precipitate',
              back:
                'The HPAL intermediate — about **35–40% nickel, 3–4% cobalt**. Bought by refineries that turn it into battery chemicals; JV partner **Lygend** is our largest customer. 2024 sales: **63,431 tonnes**.',
            },
            {
              front: 'Nickel sulphate',
              frontSub: 'NiSO₄·6H₂O — about 22% Ni',
              back:
                'A battery-grade crystal refined from MHP. Bought by makers of **precursor cathode active material (pCAM)** for EV lithium-ion batteries. 2024 sales: **38,622 tonnes**.',
            },
            {
              front: 'Cobalt sulphate',
              frontSub: 'CoSO₄·7H₂O — about 21% Co',
              back:
                'Its battery-grade twin, also refined from MHP for cathode-precursor makers — and **Indonesia\'s first**, produced here on Obi in 2023.',
            },
          ],
        },
        {
          kind: 'check',
          question:
            'An order arrives for a product of about 35–40% nickel and 3–4% cobalt, feedstock for a battery-chemicals refinery. What loads at the jetty?',
          options: ['Ferronickel', 'Nickel sulphate', 'MHP', 'Cobalt sulphate'],
          answer: 2,
          correct:
            'That grade signature — 35–40% Ni with 3–4% Co — is MHP, the HPAL intermediate refineries buy as feedstock. The sulphates are further-refined crystals; ferronickel is a stainless-steel alloy.',
          incorrect:
            'Match the numbers: 35–40% nickel with 3–4% cobalt is **MHP**. Nickel sulphate is about 22% Ni, cobalt sulphate about 21% Co, and ferronickel (about 20–25% Ni) serves stainless steel, not batteries.',
        },
        {
          kind: 'p',
          text:
            'Who signs for the cargo? Battery-materials makers **GEM** and **Beijing Easpring** hold eight-year offtake agreements — GEM\'s was signed in September 2020, before our first MHP even existed. **Lygend Resources** is our largest customer, and global trader **Glencore** became a significant buyer in 2024. Press reporting has traced Obi nickel — indirectly, through those customers — into the batteries of **Tesla, BMW, Mercedes-Benz and Toyota**.',
        },
        {
          kind: 'quote',
          text:
            'In three years at Harita I have gained so much knowledge in my field. I am thankful to Harita Nickel for the opportunity to grow.',
          by: 'La Ari',
          role: 'MHP Staff — Production',
        },
      ],
    },
    {
      id: 'firsts-in-numbers',
      title: 'Firsts, in Numbers',
      blocks: [
        {
          kind: 'p',
          text:
            'In 2024 our mines delivered **23.75 million wet metric tonnes** of ore to the island\'s plants; in the first quarter of 2025 alone, HPAL operations produced **30,263 tonnes of nickel**. Behind those run-rates sits a short history of national firsts.',
        },
        {
          kind: 'stats',
          items: [
            {
              value: '240,000 t/yr',
              label: 'Nickel sulphate design capacity',
              sub: 'World\'s largest single-site plant — inaugurated 31 May 2023',
            },
            {
              value: '~120,000 t/yr',
              label: 'Nickel in MHP across HPL + ONC',
              sub: 'Since ONC reached full commercial operation in August 2024',
            },
            {
              value: '305,000 t/yr',
              label: 'Ferronickel capacity target',
              sub: 'MSP + HJF + KPS combined, by end-2026',
            },
            {
              value: 'US$1 billion+',
              label: 'Initial investment in HPL',
              sub: 'Indonesia\'s first HPAL plant, financed with a US$625M DBS structure',
            },
          ],
        },
        {
          kind: 'timeline',
          items: [
            {
              year: '2016–17',
              title: 'MSP: our first smelter',
              text: 'Four RKEF ferronickel lines completed at Kawasi — processing on Obi begins.',
            },
            {
              year: '2018',
              title: 'HPAL construction begins',
              text: 'In October, ground breaks on HPL — the joint venture with Lygend Resources that will become Indonesia\'s first HPAL plant.',
            },
            {
              year: '2021',
              title: 'First MHP in Indonesia',
              text: 'Trial operations start in April; the **first MHP is produced in May 2021**, with the grand commissioning on 19 May.',
            },
            {
              year: '2023',
              title: 'Battery chemicals — an Indonesian first',
              text: 'HPL makes Indonesia\'s first **nickel sulphate and cobalt sulphate**; the world\'s largest nickel sulphate plant is inaugurated on **31 May 2023**. The HJF smelter is completed the same year.',
            },
            {
              year: '2024',
              title: 'ONC at full power',
              text: 'Our second HPAL plant reaches **full commercial operation in August**, lifting HPAL capacity to about 120,000 t/yr of nickel in MHP.',
            },
            {
              year: '2026',
              title: 'KPS completed',
              text: 'The final two of KPS\'s 12 RKEF lines are finished in Q1 2026 — targeting about 305,000 t/yr of total ferronickel capacity by year-end.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'From building to performing',
          text:
            'As of 2026, with global nickel supply outpacing demand, the focus has shifted from adding capacity to **finishing the projects in hand and running them efficiently**. The building years created the platform; the operating years make it perform. That is where you come in.',
        },
      ],
    },
    {
      id: 'your-link',
      title: 'Your Link in the Chain',
      blocks: [
        {
          kind: 'figure',
          figure: 'value-chain',
          caption:
            'One island, end to end: mines feed two routes, the refinery finishes the chemistry, and everything ships from our own port — nothing leaves as raw ore.',
        },
        {
          kind: 'p',
          text:
            'Now trace your own job on this chain. Plan a pit and you decide which ore takes which road. Run a lab assay and you guard the grade a customer is paying for. Maintain a kiln, an autoclave or a power plant and you keep the chain moving — and in HR, logistics, catering or community relations, you keep the people moving who move the chain.',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'HPL and ONC — what is the difference?',
              a:
                'Both are HPAL plants with three production lines each. **HPL** (our joint venture with Lygend Resources) came first — Indonesia\'s first HPAL, first MHP in May 2021. **ONC** is the second, in full commercial operation since August 2024.',
            },
            {
              q: 'Do we ever ship raw ore overseas?',
              a:
                'No. Indonesia banned exports of unprocessed nickel ore in 2020. Every tonne is processed on Obi — that ban is a big part of why the smelters and refineries were built here at all.',
            },
            {
              q: 'Who are MSP, HJF and KPS?',
              a:
                'Our three RKEF smelter companies. **MSP** came first (four lines, 2016–17, about 25,000 t of nickel per year), **HJF** followed in 2023, and **KPS** — 12 lines targeting 185,000 t/yr — was completed in early 2026.',
            },
            {
              q: 'Where does the HPAL residue go?',
              a:
                'Not into the sea. The residue is pressed dry and managed on land as **dry-stacked tailings** — Indonesia\'s first facility of its kind. The sustainability module covers how it works.',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'The next stainless spoon you hold, the next EV that slips silently past — either may carry metal that began in Obi\'s red earth and passed through hands like yours. **Dari Obi, untuk Indonesia** — from Obi, for Indonesia.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'One island, two routes: saprolite is melted in RKEF furnaces into ferronickel (about 20–25% Ni) for stainless steel; limonite is leached in HPAL plants into battery materials.',
    'HPAL dissolves nickel and cobalt from limonite with concentrated sulphuric acid at around 250°C and 40–50 bar in titanium-lined autoclaves — most of the iron is rejected as solid residue.',
    'MHP (about 35–40% Ni, 3–4% Co) is refined on site into battery-grade nickel sulphate (about 22% Ni) and cobalt sulphate (about 21% Co).',
    'HPL made Indonesia\'s first MHP in May 2021; ONC has run at full commercial capacity since August 2024; the 240,000 t/yr nickel sulphate plant — the world\'s largest — was inaugurated 31 May 2023.',
    'Our products flow to offtake partners GEM and Beijing Easpring, largest customer Lygend and new buyer Glencore — and, indirectly, into the supply chains of major EV makers.',
  ],
  topics: ['hpal-refining', 'products'],
}
