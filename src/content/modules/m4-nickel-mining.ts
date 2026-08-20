import type { Module } from '../types'

export const module: Module = {
  id: 'm4-nickel-mining',
  setId: 'set2',
  order: 1,
  title: 'Nickel 101 & Mining at Obi',
  subtitle: 'Why the world wants nickel, and how we mine it responsibly on Obi Island',
  minutes: 12,
  heroIcon: '⛏️',
  objectives: [
    'Match saprolite and limonite to their grades and processing routes.',
    'Explain how hilirisasi shapes what leaves Obi Island.',
    'Walk the open-pit sequence from planning to rehabilitation.',
    'Recall headline FY2024 figures, including 23.75 million wmt of ore sold.',
  ],
  sections: [
    {
      id: 'why-nickel',
      title: 'Why the World Wants Nickel',
      blocks: [
        {
          kind: 'p',
          text: 'Pick up a spoon in the mess hall. Stainless steel — about 8% **nickel** in the most common grade, and that nickel is what stops it rusting. Now picture an electric car gliding past: its battery cathode is nickel-rich too. One metal, two very different customers, and both of them buy from Obi.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Ferronickel',
              frontSub: 'FeNi — from saprolite ore',
              back: 'An iron–nickel alloy from our RKEF smelters, sold almost entirely to **stainless steel** makers — kitchens, hospitals, food lines, building facades.',
            },
            {
              front: 'MHP',
              frontSub: 'Mixed Hydroxide Precipitate',
              back: 'The HPAL plants\' nickel–cobalt intermediate, leached from limonite ore. It feeds the on-site refinery that makes battery chemicals.',
            },
            {
              front: 'Nickel sulfate',
              frontSub: 'battery grade',
              back: 'Refined from MHP. Nickel-rich cathodes let lithium-ion batteries store more energy — press reports trace Obi nickel into supply chains for **Tesla, BMW, Mercedes-Benz and Toyota**.',
            },
            {
              front: 'Cobalt sulfate',
              frontSub: 'battery grade',
              back: 'Also refined from MHP — the cobalt half of the EV cathode recipe, recovered from ore Indonesia once threw away.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Hilirisasi: why nothing leaves raw',
          text: 'Since **2020**, Indonesia has banned exporting unprocessed nickel ore. The policy is called **hilirisasi** (downstreaming): ore must become higher-value products inside Indonesia. Harita\'s answer is mines, smelters and refineries side by side on one island — **Dari Obi, untuk Indonesia** (From Obi, for Indonesia).',
        },
        {
          kind: 'check',
          question: 'Your cousin asks why Harita does not simply ship Obi\'s ore abroad and skip building factories. What do you tell her?',
          options: [
            'Laterite ore is too wet to survive a sea voyage',
            'Indonesia banned exporting unprocessed nickel ore in 2020 — it must be processed here',
            'Foreign smelters cannot handle laterite ore',
            'Shipping raw ore costs more than the ore is worth',
          ],
          answer: 1,
          correct: 'That ban is hilirisasi, in force since 2020. It is the reason an entire industrial complex stands at Kawasi instead of a simple export jetty.',
          incorrect: 'The real barrier is legal, not technical: since 2020, hilirisasi has banned raw ore exports. Every tonne must be processed in Indonesia — which is exactly what the Kawasi complex is for.',
        },
      ],
    },
    {
      id: 'two-ores',
      title: 'Reading the Ground: Two Ores, One Hillside',
      blocks: [
        {
          kind: 'p',
          text: 'Obi\'s deposits are **nickel laterites** — no hard-rock veins, no deep shafts. Millions of years of tropical rain weathered nickel-bearing ultramafic rock into a soft, soil-like blanket and sorted it into two paying layers as it went. Depth decides where each layer goes.',
        },
        {
          kind: 'figure',
          figure: 'laterite-profile',
          caption: 'Rain did the sorting: iron- and cobalt-rich limonite on top, richer saprolite beneath it.',
        },
        {
          kind: 'table',
          headers: ['Ore layer', 'Limonite (upper)', 'Saprolite (deeper)'],
          rows: [
            ['Nickel grade', 'Lower — roughly under 1.3–1.6%', 'Higher — about 1.5% and up'],
            ['Also carries', 'Iron and **cobalt**', 'Magnesium silicates'],
            ['Destination', '**HPAL** plants (HPL, ONC) → MHP', '**RKEF** smelters (MSP, HJF, KPS) → ferronickel'],
          ],
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'Yesterday\'s waste, today\'s battery feedstock',
          text: 'For decades, Indonesian miners stripped limonite off as **overburden** — waste dumped just to reach the saprolite. HPAL changed the math: our first HPAL phase was planned around about **5.05 million wmt of limonite per year** from the TBP and GPS mines. Harita calls this **mineral conservation** — monetizing ore once discarded.',
        },
        {
          kind: 'check',
          question: 'Miners here used to dump limonite without a second thought. What turned that "waste" into money?',
          options: [
            'RKEF smelters learned to run on lower-grade ore',
            'World stainless steel demand doubled',
            'HPAL technology, which leaches nickel and cobalt out of low-grade limonite',
            'New machines made deeper saprolite cheaper to reach',
          ],
          answer: 2,
          correct: 'HPAL made low-grade, cobalt-rich limonite economic — that is mineral conservation. The RKEF smelters still take only the higher-grade saprolite.',
          incorrect: 'The unlock was HPAL: acid leaching recovers nickel and cobalt from limonite that smelters cannot use economically. Same hillside, new technology, whole new product line.',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'Laterite',
              def: 'A weathered, soil-like nickel deposit formed from ultramafic rock in wet tropical climates — the deposit type at Obi.',
            },
            {
              term: 'Saprolite',
              def: 'The deeper layer: about 1.5% Ni and above, smelted via RKEF into ferronickel.',
            },
            {
              term: 'Limonite',
              def: 'The iron-rich upper layer: lower nickel grade but relatively rich in cobalt, leached via HPAL.',
            },
            {
              term: 'Grade',
              def: 'The percentage of nickel in ore — more grade, more metal per tonne mined.',
            },
            {
              term: 'wmt',
              def: 'Wet metric tonne: ore weighed as-is, moisture included — the standard unit for laterite volumes.',
            },
          ],
        },
      ],
    },
    {
      id: 'open-pit-sequence',
      title: 'How We Mine: Life of an Open Pit',
      blocks: [
        {
          kind: 'p',
          text: 'Listen for blasting at an Obi pit and you will wait a long time. Laterite is soft and sits near the surface, so mining here is careful, selective earthmoving — excavators and haul trucks working **open pits** under mining licenses (IUP) held principally by **PT Trimegah Bangun Persada (TBP)** and **PT Gane Permai Sentosa (GPS)**.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '🗺️',
              title: 'Assess and plan',
              text: 'Environmental studies come first — the AMDAL permit process, plus a **High Conservation Value (HCV)** assessment, mandated by our Sustainability Policy before any high-risk zone is opened.',
            },
            {
              icon: '🌿',
              title: 'Clear and salvage',
              text: 'Vegetation is cleared and **topsoil is scraped and stored** for later reuse. Primary forest is never cleared — policy, not preference.',
            },
            {
              icon: '🚜',
              title: 'Mine the limonite',
              text: 'The iron-rich upper layer comes off first — not stripped as waste, but mined as feed for the HPAL plants.',
            },
            {
              icon: '⛏️',
              title: 'Mine the saprolite',
              text: 'Beneath it, the higher-grade layer is dug selectively as feed for the RKEF smelters.',
            },
            {
              icon: '🧪',
              title: 'Control the grade',
              text: 'Ore is sampled, assayed and blended on stockpiles so each plant receives feed in its target grade range. A truckload routed wrong wastes energy, reagents and money.',
            },
            {
              icon: '🚛',
              title: 'Haul and barge',
              text: 'Trucks run dedicated haul roads to stockpiles and barge-loading points; barges carry the ore along the coast to Kawasi.',
            },
            {
              icon: '🌱',
              title: 'Rehabilitate behind the pit',
              text: 'Mined-out ground is re-contoured, topsoiled and replanted while mining continues nearby.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Every role touches the ore',
          text: 'You do not need an excavator seat to move mining performance. Surveyors, lab analysts, planners, mechanics and camp teams all keep ore flowing at the right grade to the right plant — **Satu Harita, Satu Cerita** (One Harita, One Story) in practice.',
        },
        {
          kind: 'quote',
          text: 'Beyond my daily duties, I was given room to learn and explore Harita Nickel.',
          by: 'Aldin Riadi',
          role: 'Compactor Operator — Production',
        },
      ],
    },
    {
      id: 'pit-to-plant',
      title: 'From Pit to Plant: One Island Logistics',
      blocks: [
        {
          kind: 'p',
          text: 'Obi has no bridges and no mainland highways, so ore moves the island way: **haul road, then barge**, down the coast to the plants at Kawasi. Mines and factories sharing one island also share power plants, a sulfuric acid plant, ports and accommodation — integration that puts Harita in the **lowest cost quartile** for nickel production.',
        },
        {
          kind: 'callout',
          variant: 'story',
          title: 'One tonne, door to door',
          text: 'One wmt of limonite is dug from an upper bench of a TBP pit, sampled, trucked down a haul road, barged to Kawasi, then leached and refined until part of it leaves our own port as battery-grade nickel sulfate bound for cathode makers. Since **2010**, when the Harita Group first mined Obi, that single-island chain has grown into one of Indonesia\'s largest integrated mine-plus-processing complexes.',
        },
        {
          kind: 'video',
          title: 'Dari Pulau Obi untuk Negeri, Perjalanan Penambangan dan Hilirisasi Harita Nickel',
          desc: 'Fifteen seconds, over 635,000 views: pit, haul road, barge, plant and port in one sweep.',
          url: 'https://www.youtube.com/results?search_query=Dari+Pulau+Obi+untuk+Negeri%2C+Perjalanan+Penambangan+dan+Hilirisasi+Harita+Nickel',
          duration: '0:15',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'mining-responsibly',
      title: 'Mining Responsibly: Restoring as We Go',
      blocks: [
        {
          kind: 'p',
          text: 'An open pit changes the land — we do not pretend otherwise. What defines responsible mining is what happens next: **progressive rehabilitation**, restoring ground behind the pit while the pit is still working, never waiting for closure. The questions new hires actually ask:',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'Can we mine under primary forest if the ore there is rich?',
              a: 'No. The Sustainability Policy prohibits clearing **primary forest**, and commits Harita to **net conservation gain by 2043** — restoring more natural value than mining disturbs. Sago areas culturally important to communities are voluntarily set aside as well.',
            },
            {
              q: 'Where do all the replanting seedlings come from?',
              a: 'Our central nursery at Loji, expanded from 1.8 hectares and 160,000 seedlings to **2.8 hectares and 400,000 seedlings** of capacity. The annual reclamation target rose roughly tenfold, from about 6 to about **60 hectares per year**, and 607 hectares of managed watershed were verified for government handover in 2024.',
            },
            {
              q: 'Where does muddy runoff go when tropical rain hits open ground?',
              a: 'Into managed drainage, not the sea: runoff is handled under an **integrated water management plan** with comprehensive monitoring, and effluent is tracked through **SPARING** — real-time monitoring linked to national government systems.',
            },
            {
              q: 'Does restoration reach beyond the pits?',
              a: 'Yes — about **23.7 hectares of mangroves** (40,000+ seedlings) planted across Obi and South Halmahera, plus a coral reef transplantation program in Obi waters.',
            },
            {
              q: 'Who checks these claims?',
              a: 'Operating units hold **ISO 14001:2015** certification; GPS and TBP earned PROPER Blue ratings in the 2024 cycle; and in **October 2024** Harita became the **first mine in Indonesia to commit to an IRMA audit** — the Initiative for Responsible Mining Assurance. Module 6 covers this story, including its hard questions.',
            },
          ],
        },
        {
          kind: 'check',
          question: 'Mining has just finished on a bench of a TBP pit. Under progressive rehabilitation, what happens next?',
          options: [
            'The area is fenced off to regrow naturally after the whole mine closes',
            'It is re-contoured, covered with salvaged topsoil, and replanted while mining continues nearby',
            'It becomes a permanent haul road for the next pit',
            'It is flooded to create a sediment pond',
          ],
          answer: 1,
          correct: 'Progressive means now, not at closure — and it is why that topsoil was salvaged and stored back in step two of the mining sequence.',
          incorrect: 'Progressive rehabilitation does not wait for mine closure: mined-out ground is re-contoured, dressed with the topsoil salvaged during clearing, and replanted while mining carries on next door.',
        },
      ],
    },
    {
      id: 'key-numbers',
      title: 'Obi Mining by the Numbers',
      blocks: [
        {
          kind: 'p',
          text: 'Six figures you will hear again — in town halls, visitor briefings, and your Set 2 checkpoint.',
        },
        {
          kind: 'stats',
          items: [
            { value: '2010', label: 'Harita Group began mining on Obi Island' },
            {
              value: '23.75M wmt',
              label: 'Nickel ore sold in FY2024',
              sub: 'delivered to affiliated processing plants on Obi',
            },
            { value: '5.49M wmt', label: 'Ore delivered in Q1 2025 alone' },
            {
              value: '126,344 t',
              label: 'Ferronickel sold in FY2024',
              sub: 'from saprolite via the RKEF route',
            },
            {
              value: '63,431 t',
              label: 'MHP sold in FY2024',
              sub: 'from limonite via the HPAL route',
            },
            {
              value: '38,622 t',
              label: 'Nickel sulfate sold in FY2024',
              sub: 'battery-grade, refined from MHP',
            },
          ],
        },
        {
          kind: 'p',
          text: 'Behind every figure sits one idea: both laterite layers mined, both monetized — saprolite for stainless steel, limonite for the electric age. Next module, you follow the ore into the plants and watch RKEF and HPAL actually work.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'Nickel serves two markets: ferronickel for stainless steel, and — via MHP — nickel sulfate and cobalt sulfate for EV batteries.',
    'Hilirisasi has banned unprocessed ore exports since 2020, so every tonne of Obi ore is processed on the island.',
    'Saprolite (deeper, about 1.5% Ni and above) feeds RKEF; limonite (upper, iron- and cobalt-rich, lower grade) feeds HPAL — ore once dumped as overburden, now mineral conservation.',
    'Mining is open-pit and selective: HCV and AMDAL studies first, topsoil salvaged, grade control routing every truckload, ore moving by haul road and barge to Kawasi.',
    'Rehabilitation is progressive: a roughly 60-hectare-per-year target, a 400,000-seedling nursery, no primary forest clearance, and net conservation gain committed by 2043.',
  ],
  topics: ['nickel-basics', 'mining-ops'],
}
