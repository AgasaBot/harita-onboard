import type { Module } from '../types'

export const module: Module = {
  id: 'm3-obi-island',
  setId: 'set1',
  order: 3,
  title: 'Obi Island: Our Home',
  subtitle: 'The island, the way in, and the neighbors behind "Dari Obi, untuk Indonesia"',
  minutes: 12,
  heroIcon: '🏝️',
  objectives: [
    'Locate Obi Island and the Kawasi site in North Maluku.',
    'Describe the three-leg trip and your first day on site.',
    'Match community programs like SUTAN to their PPM pillars.',
    'Act as a good guest, guided by adat and our values.',
  ],
  sections: [
    {
      id: 'where-is-obi',
      title: 'Find Yourself on the Map',
      blocks: [
        {
          kind: 'p',
          text: 'Open a maps app and type **Pulau Obi**. The pin drops far east of Jakarta — past Sulawesi, south of Ternate and Halmahera, into the island scatter of **North Maluku province**. Obi belongs to **South Halmahera Regency**, and for the length of your roster, it is home.',
        },
        {
          kind: 'figure',
          figure: 'obi-map',
          caption: 'One stretch of west coast at **Kawasi** holds everything: pits, smelters, HPAL refineries, power plants and ports.',
        },
        {
          kind: 'p',
          text: 'Mining at Kawasi began in **2010**. Today more than **22,000 people** work on this coast, and what leaves the island — ferronickel, mixed hydroxide precipitate, battery-grade chemicals — sails out from the company\'s own jetties.',
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Why Indonesia watches this island',
          text: 'In **2020** the Obi industrial area was designated a **National Strategic Project (Proyek Strategis Nasional)** and a National Vital Object. The battery materials refined here anchor Indonesia\'s electric-vehicle push — the reason we say **"Dari Obi, untuk Indonesia"** (From Obi, for Indonesia).',
        },
        {
          kind: 'check',
          question: 'Before flying out, a colleague suggests buying a second SIM card "for backup coverage on Obi". Which network is the only one that will actually work there?',
          options: ['Telkomsel', 'XL Axiata', 'Indosat', 'Any of them — the site has full coverage'],
          answer: 0,
          correct: 'Right — **Telkomsel is the only mobile network on Obi**, served by 8 base stations. Download your playlists and offline maps before you board.',
          incorrect: 'Only Telkomsel reaches Obi — 8 base stations cover the island. Any other SIM goes dark the moment you land at Kawasi, so download what you need before you travel.',
        },
      ],
    },
    {
      id: 'the-way-in',
      title: 'Three Legs and a Sea',
      blocks: [
        {
          kind: 'p',
          text: 'Search for a flight to Obi and you will find nothing. The island has **no public airport — everyone and everything arrives by sea**. From Jakarta, the standard route breaks into three legs.',
        },
        {
          kind: 'figure',
          figure: 'journey-to-obi',
          caption: 'About **17 hours** door to door — and the sea, not the timetable, decides the last leg.',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            '**Jakarta → Ternate** (Sultan Babullah airport): commercial jet, about **3.5 hours**.',
            '**Ternate → Labuha** on Bacan Island (Oesman Sadik airport): ATR turboprop, about **50 minutes**.',
            '**Labuha → Kawasi**: speedboat carrying roughly 10–20 passengers, **3–4 hours** across open water.',
          ],
        },
        {
          kind: 'p',
          text: 'Some colleagues take an overnight boat straight from Ternate instead, and neighbors from villages like **Soligi** commute by speedboat in about 45 minutes. Whatever the route, rough water can hold the boats — build slack into your plans.',
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Roster and tickets',
          text: 'Site roles run a **10 weeks on / 2 weeks off** roster, and the company pays **round-trip travel to your point of hire**. Keep your documents within reach at every leg — you will show them more than once.',
        },
      ],
    },
    {
      id: 'arrival-day',
      title: 'Your First Day, Step by Step',
      blocks: [
        {
          kind: 'p',
          text: 'The speedboat noses up to the Kawasi jetty and your legs are still swaying. Here is how the rest of the day goes.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '🛥️',
              title: 'Step off at the jetty',
              text: 'You have landed on the west-coast estate — mine, plants and living quarters all share this shoreline. Take a breath; the sea part is over.',
            },
            {
              icon: '🦺',
              title: 'Induksi Karyawan Baru',
              text: 'Before your room, before your team, before anything: the mandatory **new employee safety induction**. Everyone entering operational areas gets one — guests and contractors included.',
            },
            {
              icon: '🛏️',
              title: 'Settle into the living quarters',
              text: 'An air-conditioned mess, **three free buffet meals a day**, laundry handled for you. Unpack — ten weeks is long enough to make the room yours.',
            },
            {
              icon: '🏊',
              title: 'Find the activity center',
              text: 'A multi-storey building with a cinema, gym, swimming pool, badminton court, karaoke and a library. This is where site evenings go.',
            },
          ],
        },
        {
          kind: 'check',
          question: 'A supplier arrives at Kawasi for a two-day equipment inspection inside the plant. Does she sit through the safety induction first?',
          options: [
            'No — inductions are only for permanent employees',
            'Only if she will operate machinery herself',
            'Yes — everyone entering operational areas is inducted, guests and contractors included',
            'No — her own company handles her training',
          ],
          answer: 2,
          correct: 'Exactly. Induksi is universal: employees, guests and contractors are all inducted before entering operational areas. Your own induction is the very first thing you do on site.',
          incorrect: 'Induction at Harita is universal — employees, guests and contractors alike are inducted before entering operational areas. It is the first thing anyone does on site, including you.',
        },
      ],
    },
    {
      id: 'kawasi-and-neighbors',
      title: 'The Village Next Door',
      blocks: [
        {
          kind: 'p',
          text: 'A short walk from the estate sits **Kawasi village** — around **4,000 residents**, fishing boats on the beach, warungs and boarding houses that have fed and housed site workers for years. The island is their home first; we share it.',
        },
        {
          kind: 'stats',
          items: [
            {
              value: '>50%',
              label: 'of direct employees come from North Maluku',
              sub: 'some reports put it as high as 65%',
            },
            {
              value: '>85%',
              label: 'of the workforce is Indonesian',
            },
            {
              value: '~4,000',
              label: 'residents in Kawasi, our nearest neighbor',
            },
            {
              value: '89/100',
              label: 'community satisfaction score',
              sub: 'company-reported, 2024',
            },
          ],
        },
        {
          kind: 'p',
          text: 'That local majority is built deliberately. **Program Vokasi Pelita** turns Obi youth into certified heavy-equipment operators — Batch IV alone trained 40 — and **Beasiswa Harita Gemilang** put **100 island students** on scholarships in 2025, up from 60 the cohort before. You will work beside people whose family homes are one boat ride away.',
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'The sago groves stay',
          text: 'Some **sago-growing areas on Obi are culturally important** to local communities, so Harita has voluntarily set them aside as **conservation zones**. And wherever development touches customary land, heritage or livelihoods, the company commits to **FPIC** — Free, Prior and Informed Consent.',
        },
      ],
    },
    {
      id: 'programs-you-will-see',
      title: 'Six Pillars You Can Point To',
      blocks: [
        {
          kind: 'p',
          text: 'Community development here has a name — **PPM, Community Development and Empowerment** — and six pillars. Flip each one for the programs behind it; you will spot most of them within your first roster.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Education',
              frontSub: 'Scholarships and schools',
              back: '**Harita Gemilang** scholarships (100 Obi students in 2025), two schools in New Kawasi, monthly incentives for **62 honorary teachers**, and **Harita Mengajar** — employees who volunteer to teach.',
            },
            {
              front: 'Health',
              frontSub: 'From clinic to hospital',
              back: 'The **Kawasi auxiliary health center** — built 2020, running since 2024 — staffed with a doctor, five nurses and three midwives alongside the district government. Company clinics take public emergencies too; serious cases go to RSUD Obi and RSUD Labuha.',
            },
            {
              front: 'Economy',
              frontSub: 'SUTAN and village business',
              back: '**SUTAN**, the support program for Obi\'s fishermen (nelayan), plus women-led businesses in the supply chain. In total, **63 local suppliers** transact about **Rp 9 billion a month** with the site, supporting 691 local jobs.',
            },
            {
              front: 'Socio-cultural',
              frontSub: 'Faith and tradition',
              back: 'Religious holidays celebrated together, support for community traditions, and the culturally important sago areas kept as conservation zones.',
            },
            {
              front: 'Environment',
              frontSub: 'Mangroves and coral',
              back: 'More than **40,000 mangrove seedlings** planted across roughly 23.7 hectares since 2021, starting at Soligi village, and a **coral reef transplantation** program rebuilding reefs in Obi\'s waters.',
            },
            {
              front: 'Infrastructure',
              frontSub: 'New Kawasi',
              back: 'The **New Kawasi** settlement: schools, clinic, mosque, church, community hall, sports centre, markets — and free **24-hour electricity**.',
            },
          ],
        },
        {
          kind: 'video',
          title: 'Program SUTAN untuk Nelayan Obi',
          desc: 'Two and a half minutes with the nelayan (fishermen) of Obi — SUTAN is the Economy-pillar program colleagues mention most.',
          url: 'https://www.youtube.com/results?search_query=Program+SUTAN+untuk+Nelayan+Obi',
          duration: '2:39',
          source: 'Harita Nickel — YouTube',
        },
        {
          kind: 'callout',
          variant: 'story',
          title: 'From takjil stall to site kitchen',
          text: 'The women\'s cooperative **KSU Annisa Jaya** began as a small Kawasi group selling takjil snacks during Ramadan. Today it is part of the catering that feeds the site — when you take your buffet tray at the mess, some of that food comes from your neighbors.',
        },
        {
          kind: 'check',
          question: 'A colleague points at a fishing boat near Kawasi and says, "That one is in the SUTAN program." Which PPM pillar are you looking at?',
          options: ['Education', 'Health', 'Economy', 'Environment'],
          answer: 2,
          correct: 'Yes — **SUTAN supports Obi\'s fishermen (nelayan)** and sits in the **Economy** pillar, alongside women-led businesses like HOP Mart and the 63 local suppliers trading with the site.',
          incorrect: 'SUTAN belongs to the **Economy** pillar — it supports Obi\'s fishermen (nelayan). Education covers scholarships and honorary teachers; Environment covers the mangroves and coral work.',
        },
      ],
    },
    {
      id: 'being-a-good-guest',
      title: 'Being a Good Guest',
      blocks: [
        {
          kind: 'p',
          text: 'Off-shift, you are the most visible thing Harita sends into the village. Two values carry you: **Humility** — be humble, listen first — and **Respect for Every Individual**, which calls for courtesy in line with **adat istiadat ketimuran**, Eastern customs. Here is how that looks in practice.',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'Should I greet people I pass in Kawasi?',
              a: 'Always. Greet first and listen more than you talk — let neighbors, elders and long-serving colleagues show you how things are done here. That is **Humility** doing its daily work.',
            },
            {
              q: 'Is it okay to eat and shop in the village?',
              a: 'Please do. Kawasi\'s warungs, **HOP Mart** and **Nyala Cafe** are run by your neighbors — every rupiah you spend there strengthens the relationship.',
            },
            {
              q: 'Can I explore anywhere on the island off-shift?',
              a: 'Not quite. Some places — like the **sago groves** — are culturally important and set aside as conservation zones. Unsure whether a place or custom is sensitive? **Ask your supervisor or the Community and External Relations team first.**',
            },
            {
              q: 'A villager complains to me about the company. What do I do?',
              a: 'Listen respectfully — never argue it out on the spot. Point them to the official **grievance channels**, and pass what you heard to Community or External Relations. These relationships are managed carefully; protect them.',
            },
            {
              q: 'Does religious life matter on site?',
              a: 'Deeply. The site celebrates religious holidays together, and village observances deserve the same regard. The courtesy adat expects applies everywhere — in the village and online.',
            },
          ],
        },
        {
          kind: 'quote',
          text: 'Being placed at Site Kawasi made me more independent and connected me with people from many different regions.',
          by: 'Reysha Monica Baganu',
          role: 'Admin Industrial Relations — HR&GA',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'Adat',
              def: 'Customary traditions and local wisdom of a community. Our value **Respect for Every Individual** calls for courtesy in accordance with these Eastern customs.',
            },
            {
              term: 'Anak Tambang',
              def: 'Literally "mining kid" — the affectionate name for members of the site family on Obi. That now includes you.',
            },
            {
              term: 'FPIC',
              def: 'Free, Prior and Informed Consent — Harita\'s commitment to consult communities wherever development affects customary land rights, cultural heritage or livelihoods.',
            },
            {
              term: 'PPM',
              def: 'Community Development and Empowerment — the six-pillar community program: education, health, economy, socio-cultural life, environment and infrastructure.',
            },
            {
              term: 'Warung',
              def: 'A small family-run shop or eatery. Kawasi\'s warungs have served site workers every day for years.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'One rule covers every doubt',
          text: 'If you are ever unsure how to act toward neighbors, land or local customs, **ask your supervisor or the Community and External Relations team first**. A moment of humility protects a relationship built over many years.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'Obi Island sits in South Halmahera Regency, North Maluku; the integrated site is at Kawasi on the west coast and has been a National Strategic Project since 2020.',
    'There is no public airport on Obi: Jakarta to Ternate (~3.5 hours), ATR to Labuha (~50 minutes), then a 3–4 hour speedboat — about 17 hours door to door.',
    'Your first activity on site is the mandatory Induksi Karyawan Baru safety induction — required for everyone entering operational areas, guests and contractors included.',
    'The workforce is majority local — over 50% of direct employees from North Maluku, over 85% Indonesian — fed by Pelita vocational training and Harita Gemilang scholarships.',
    'Community programs run on six PPM pillars; SUTAN (Obi\'s fishermen, Economy pillar) is the one you will hear most. When unsure about local customs, ask Community and External Relations first.',
  ],
  topics: ['obi-island', 'community'],
}
