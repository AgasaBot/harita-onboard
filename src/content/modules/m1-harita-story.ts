import type { Module } from '../types'

export const module: Module = {
  id: 'm1-harita-story',
  setId: 'set1',
  order: 1,
  title: 'The Harita Story: From Obi, for Indonesia',
  subtitle:
    'A 1915 trading shop, one island, seven company call signs — and the badge you now wear',
  minutes: 12,
  heroIcon: '🏝️',
  objectives: [
    'Trace the Harita Group from a 1915 shop to nickel.',
    'Order the Obi plant milestones from 2010 to 2026.',
    'Explain what the 12 April 2023 NCKL listing changed.',
    'Match each company abbreviation to its role on Obi.',
  ],
  sections: [
    {
      id: 'your-badge-says-harita',
      title: 'Your Badge Says Harita',
      blocks: [
        {
          kind: 'p',
          text: 'Look at your new badge. It says **Harita Nickel** — the brand name of **PT Trimegah Bangun Persada Tbk (TBP)** — and its whole world is **Obi Island** in South Halmahera, North Maluku, where ore from our own pits leaves as refined nickel for stainless steel and electric-vehicle batteries.',
        },
        {
          kind: 'stats',
          items: [
            {
              value: '1915',
              label: 'Harita Group roots',
              sub: 'A small trading shop in Long Iram, East Kalimantan',
            },
            {
              value: '2004',
              label: 'Harita Nickel founded',
              sub: 'PT Trimegah Bangun Persada established',
            },
            {
              value: '>20,000',
              label: 'People at the Obi site',
              sub: 'More than 85% Indonesian, over half from North Maluku',
            },
            {
              value: 'Rp29.63 T',
              label: 'FY2025 revenue',
              sub: 'About US$1.8 billion',
            },
          ],
        },
        {
          kind: 'p',
          text: '"**Dari Obi, untuk Indonesia**" — From Obi, for Indonesia. One island in, a nation supplied. How a century-old family shop ended up behind that slogan is a story worth twelve minutes — and it ends with you.',
        },
        {
          kind: 'video',
          title:
            'Dari Pulau Obi untuk Negeri, Perjalanan Penambangan dan Hilirisasi Harita Nickel',
          desc: 'Fifteen seconds, the whole arc: ore out of the ground at Obi, refined products out to the nation.',
          url: 'https://www.youtube.com/results?search_query=Dari+Pulau+Obi+untuk+Negeri+Perjalanan+Penambangan+dan+Hilirisasi+Harita+Nickel',
          duration: '0:15',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'a-shop-on-the-mahakam',
      title: 'A Shop on the Mahakam',
      blocks: [
        {
          kind: 'p',
          text: 'It is **1915**. Far up the Mahakam River in East Kalimantan, in a settlement called **Long Iram**, an immigrant from China named **Lim Tju King** opens a small trading shop. No mines, no machines — just shelves, and a family that keeps building.',
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'What "Harita" means',
          text: 'His son **Lim Hariyanto Wijaya Sarwono** grew the shop into a resource group — and the name joins him and his wife: **Ha**riyanto + **Rita** = Harita. Every time you say the company name, you are saying theirs.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '🌲',
              title: 'Timber',
              text: 'Hariyanto steers the family into timber — trading, then forest concessions, then plywood manufacturing from **1983**.',
            },
            {
              icon: '⛏️',
              title: 'Gold and coal — 1988',
              text: 'Kelian Equatorial Mining, a gold joint venture with **Rio Tinto**; coal mining follows in the same era.',
            },
            {
              icon: '🌴',
              title: 'Palm oil — 1998',
              text: 'Plantations that today anchor about 52% of Singapore-listed **Bumitama Agri**.',
            },
            {
              icon: '🪨',
              title: 'Bauxite — 2003',
              text: "Through PT Cita Mineral Investindo (CITA) — Indonesia's largest bauxite miner.",
            },
            {
              icon: '🔋',
              title: 'Nickel — 2004',
              text: '**PT Trimegah Bangun Persada** is established as the group\'s nickel company. Your chapter starts here.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'Today the group spans nickel, bauxite and alumina, palm oil, timber, coal, shipping with about 140 vessels, real estate, and securities — **more than 40,000 employees** group-wide, led into its third generation by **Lim Gunawan Hariyanto** (CEO) and **Gunardi Hariyanto Lim** (Deputy CEO).',
        },
      ],
    },
    {
      id: 'why-obi',
      title: 'Why Obi',
      blocks: [
        {
          kind: 'p',
          text: "TBP spent its first years proving the ground; the first ore was mined at **Kawasi** on Obi Island in **2010**, under TBP's Mining Permit License (**IUP**). The Kawasi concession covers about **4,200 hectares**, and sister miner **PT Gane Permai Sentosa (GPS)** works about 1,277 hectares at **Loji** nearby.",
        },
        {
          kind: 'callout',
          variant: 'story',
          title: 'Dig it, ship it — then the rules changed',
          text: 'Early Harita Nickel was simple: mine the ore, load the ship. Then Indonesia banned raw-ore exports — nickel now had to be processed at home, a national policy called **hilirisasi** (downstreaming). Harita chose to build. The result is the **Obi Industrial Estate**, designated a **National Strategic Project** in 2020 — the site you are joining.',
        },
        {
          kind: 'check',
          question:
            'Indonesia announces that raw nickel ore may no longer be shipped abroad. What did Harita actually do?',
          options: [
            'Pivoted its capital into the group\'s coal business',
            'Built smelters and refineries on Obi to process the ore itself',
            'Sold its concessions to a processing company',
            'Kept exporting through joint-venture partners overseas',
          ],
          answer: 1,
          correct:
            'Exactly — instead of retreating, Harita invested in on-island processing. That decision became the Obi Industrial Estate, a National Strategic Project since 2020.',
          incorrect:
            'Harita built. The export ban (hilirisasi) meant ore had to be processed at home, so the company constructed smelters and refineries at Kawasi — the Obi Industrial Estate, a National Strategic Project since 2020.',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'IUP',
              def: 'Izin Usaha Pertambangan — the Mining Permit License that authorizes mining within a defined area.',
            },
            {
              term: 'RKEF',
              def: 'Rotary Kiln Electric Furnace — smelting technology that turns nickel ore into ferronickel (FeNi) for stainless steel.',
            },
            {
              term: 'HPAL',
              def: "High Pressure Acid Leach — refining technology that turns low-grade limonite ore into battery raw materials. Harita built Indonesia's first.",
            },
            {
              term: 'MHP',
              def: 'Mixed Hydroxide Precipitate — the nickel-cobalt intermediate that becomes battery chemicals.',
            },
            {
              term: 'Hilirisasi',
              def: "Indonesia's downstreaming policy — ore must be processed into higher-value products at home, not exported raw.",
            },
          ],
        },
      ],
    },
    {
      id: 'the-build-out',
      title: 'The Build-Out: One Plant After Another',
      blocks: [
        {
          kind: 'p',
          text: 'Stand at the Kawasi jetty today and the skyline tells the strategy: furnace halls on one side, autoclave towers on the other. Every tonne of ore takes one of two roads — and neither road leaves the island raw.',
        },
        {
          kind: 'figure',
          figure: 'value-chain',
          caption:
            'Two roads off one island: RKEF fires saprolite into ferronickel for stainless steel; HPAL leaches limonite into MHP and battery salts for EVs.',
        },
        {
          kind: 'timeline',
          items: [
            {
              year: '2010',
              title: 'Mining begins',
              text: "First nickel ore mined at Kawasi under TBP's IUP.",
            },
            {
              year: '2016',
              title: 'First ferronickel — MSP',
              text: '**PT Megah Surya Pertiwi (MSP)**, RKEF smelter no. 1 with 4 lines, pours its first ferronickel — among the first ferronickel smelters in Indonesia. Construction had started in 2015.',
            },
            {
              year: '2021',
              title: "Indonesia's first HPAL — HPL",
              text: "**PT Halmahera Persada Lygend (HPL)** officially begins operations on **23 June 2021**, making MHP from limonite — Indonesia's first HPAL refinery and first EV-battery raw-material plant, roughly a US$1 billion investment.",
            },
            {
              year: '2022',
              title: 'Second RKEF — HJF',
              text: '**PT Halmahera Jaya Feronikel (HJF)** brings 8 more ferronickel lines into operation.',
            },
            {
              year: '2023',
              title: 'Battery-grade nickel sulfate',
              text: 'HPL becomes the first company in Indonesia to make battery-grade **nickel sulfate** (plus cobalt sulfate). The plant, inaugurated 31 May 2023, holds about 240,000 tonnes a year — reported as the largest single nickel sulfate plant in the world.',
            },
            {
              year: '2024',
              title: 'Second HPAL — ONC',
              text: '**PT Obi Nickel Cobalt (ONC)**, 3 production lines, reaches full commercial operation in **August 2024** — lifting group MHP capacity to roughly 120,000 tonnes a year.',
            },
            {
              year: '2025–26',
              title: 'Third RKEF — KPS',
              text: '**PT Karunia Permai Sentosa (KPS)** adds 12 lines and 185,000 tonnes a year: 10 lines finished in 2025, the last two in early 2026, targeting about 305,000 tonnes of total FeNi capacity by end-2026.',
            },
          ],
        },
        {
          kind: 'check',
          question:
            'Imagine stepping off the boat at Kawasi in 2018. Which plant could you actually have toured?',
          options: [
            'The MSP ferronickel smelter',
            'The HPL HPAL refinery',
            'The HJF smelter',
            'The ONC HPAL plant',
          ],
          answer: 0,
          correct:
            'Right — in 2018 only MSP was running, pouring ferronickel since 2016. HPL followed in 2021, HJF in 2022, and ONC reached full operation in August 2024.',
          incorrect:
            'In 2018 the only operating plant was MSP, producing ferronickel since 2016. HPL came online in 2021, HJF in 2022, and ONC in August 2024 — the island you see today was built one plant at a time.',
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'The scoreboard',
          text: 'Cumulative investment on Obi tops **Rp50 trillion**, and a quicklime plant and tailings-recycling facility are still under construction. Very few places on Earth run RKEF and HPAL side by side at this scale.',
        },
      ],
    },
    {
      id: 'nckl-on-the-ticker',
      title: 'NCKL on the Ticker',
      blocks: [
        {
          kind: 'p',
          text: "**12 April 2023**, Jakarta. The bell rings and **NCKL** begins trading on the Indonesia Stock Exchange at **Rp1,250** per share — the very top of the Rp1,220–1,250 bookbuilding range. The sale of about 8 billion shares raised close to **Rp10 trillion (~US$672 million)**: **Indonesia's largest IPO of 2023**.",
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'Priced in real time',
          text: 'The stock opened its first day at Rp1,285, up 2.8%, valuing the company at about **Rp78.8 trillion**. When NCKL scrolls across a market screen, that is your workplace being priced by the world.',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'So who actually owns Harita Nickel?',
              a: "The founding family's holding company, **PT Harita Jayaraya**, holds about **79.8%**. Roughly 13% trades publicly, and in 2026 global commodities group **Glencore** bought a stake of about **6–7%** — after becoming a major buyer of our products in 2024.",
            },
            {
              q: 'Where did the Rp10 trillion go?',
              a: 'Into expansion — including larger stakes in the ONC and KPS plants on Obi — and working capital. Some of the steel rising at Kawasi is IPO money at work.',
            },
            {
              q: 'What does being a public company change for me?',
              a: 'NCKL reports its results to the market, its ownership is public information, and its environmental and social performance is watched by investors, media, and civil society. High standards are part of the deal — at every badge level.',
            },
          ],
        },
      ],
    },
    {
      id: 'learn-the-call-signs',
      title: 'Learn the Call Signs',
      blocks: [
        {
          kind: 'p',
          text: 'Listen to site radio for ten minutes and you will hear them: TBP, GPS, MSP, HPL, HJF, ONC, KPS. Nobody uses full legal names on Obi. Flip each card until you can answer before the reveal.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'TBP',
              frontSub: 'PT Trimegah Bangun Persada Tbk',
              back: 'The listed parent — branded Harita Nickel, ticker NCKL — and operator of the Kawasi mine (~4,200 ha). Sister miner GPS works Loji. Everything else here sits under or beside TBP.',
            },
            {
              front: 'MSP',
              frontSub: 'PT Megah Surya Pertiwi',
              back: 'RKEF smelter no. 1 — first ferronickel in 2016, 4 lines. Among the first ferronickel smelters in Indonesia.',
            },
            {
              front: 'HPL',
              frontSub: 'PT Halmahera Persada Lygend',
              back: "HPAL refinery no. 1 — Indonesia's first, operating since 23 June 2021. Makes MHP, nickel sulfate, and cobalt sulfate; a joint venture with China's Lygend Resources.",
            },
            {
              front: 'HJF',
              frontSub: 'PT Halmahera Jaya Feronikel',
              back: 'RKEF smelter no. 2 — 8 lines of ferronickel, in operation since 2022.',
            },
            {
              front: 'ONC',
              frontSub: 'PT Obi Nickel Cobalt',
              back: 'HPAL refinery no. 2 — 3 production lines of MHP, in full commercial operation since August 2024.',
            },
            {
              front: 'KPS',
              frontSub: 'PT Karunia Permai Sentosa',
              back: 'RKEF smelter no. 3 — 12 lines, 185,000 tonnes a year. Ten lines finished in 2025, the final two in early 2026.',
            },
          ],
        },
        {
          kind: 'check',
          question:
            'A radio call asks you to send spare parts "to KPS". Where is the truck heading?',
          options: [
            'The third RKEF ferronickel smelter — 12 lines',
            'The second HPAL refinery',
            'The Loji mining concession',
            'The nickel sulfate plant',
          ],
          answer: 0,
          correct:
            'Correct — KPS is RKEF smelter no. 3, the 12-line plant completed across 2025–26. HPAL no. 2 is ONC, Loji is mined by GPS, and nickel sulfate comes from HPL.',
          incorrect:
            'KPS is the third RKEF ferronickel smelter — 12 lines completed across 2025–26. The second HPAL plant is ONC, GPS mines Loji, and HPL runs the nickel sulfate plant. The call signs come fast; the flipcards above are your cheat sheet.',
        },
        {
          kind: 'quote',
          text: 'Being placed at Site Kawasi made me more independent and connected me with people from many different regions.',
          by: 'Reysha Monica Baganu',
          role: 'Admin Industrial Relations — HR&GA',
        },
        {
          kind: 'p',
          text: 'Your badge may carry any of these logos — miner, smelter, refinery, or the teams that support them all. The story stays one: "**Satu Harita, Satu Cerita**" (One Harita, One Story). Up next: the island itself, and the values that run it.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'Harita Nickel is the brand of PT Trimegah Bangun Persada Tbk (TBP), founded 2004, ticker NCKL — slogan "Dari Obi, untuk Indonesia".',
    'The group began with Lim Tju King\'s 1915 trading shop in Long Iram; "Harita" joins founder Hariyanto and his wife Rita.',
    "Mining started at Kawasi in 2010; hilirisasi drove the build-out: MSP (2016) → HPL, Indonesia's first HPAL (23 June 2021) → HJF (2022) → ONC (August 2024) → KPS (2025–26).",
    "NCKL listed on 12 April 2023 at Rp1,250 per share, raising about Rp10 trillion — Indonesia's largest IPO of 2023; PT Harita Jayaraya still holds about 79.8%, with Glencore at roughly 6–7% since 2026.",
    'One island runs both technologies: RKEF makes ferronickel for stainless steel, HPAL makes MHP and battery salts for electric vehicles.',
  ],
  topics: ['history', 'group-structure'],
}
