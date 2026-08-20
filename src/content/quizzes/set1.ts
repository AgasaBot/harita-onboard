import type { Quiz } from '../types'

export const quiz: Quiz = {
  setId: 'set1',
  title: 'Set 1 Checkpoint — Knowing Harita',
  passScore: 80,
  questions: [
    {
      id: 's1q01',
      topic: 'history',
      question: "The Harita Group's story began in 1915. What was the very first business?",
      options: [
        'A plywood factory in East Kalimantan',
        'A small trading shop in Long Iram, East Kalimantan',
        'A gold mine near the Mahakam River',
        'A nickel mine on Obi Island',
      ],
      answer: 1,
      explanation:
        'In 1915, Lim Tju King opened a small trading shop in Long Iram, a settlement far up the Mahakam River in East Kalimantan. Timber, plywood, gold, and nickel all came later, built on that first family business.',
    },
    {
      id: 's1q02',
      topic: 'history',
      question: 'Which of these Obi plant milestones came FIRST?',
      options: [
        'First ferronickel produced at MSP (RKEF smelter 1)',
        "Indonesia's first HPAL refinery began operations at HPL",
        "HJF's second RKEF smelter came into operation",
        'ONC reached full commercial operation',
      ],
      answer: 0,
      explanation:
        'MSP produced its first ferronickel in 2016 — among the first ferronickel smelters in Indonesia. HPL followed with the first HPAL refinery in 2021, HJF in 2022, and ONC reached full commercial operation in August 2024.',
    },
    {
      id: 's1q03',
      topic: 'history',
      question:
        "Harita Nickel listed on the Indonesia Stock Exchange on 12 April 2023. Which statement about that IPO is correct?",
      options: [
        'Shares were priced at Rp1,285, the bottom of the bookbuilding range',
        'It raised about Rp50 trillion to fund plant construction',
        "Shares were priced at Rp1,250, and it was Indonesia's largest IPO of 2023",
        'The listing sold about 79.8% of the company to the public',
      ],
      answer: 2,
      explanation:
        'Shares were priced at Rp1,250 — the top of the Rp1,220–1,250 range — raising close to Rp10 trillion in what was Indonesia\'s largest IPO of 2023. The founding family\'s holding company, PT Harita Jayaraya, kept about 79.8%.',
    },
    {
      id: 's1q04',
      topic: 'group-structure',
      question:
        'Which company is the listed parent of the Harita Nickel family — the entity behind the NCKL ticker?',
      options: [
        'PT Trimegah Bangun Persada Tbk (TBP)',
        'PT Halmahera Persada Lygend (HPL)',
        'PT Megah Surya Pertiwi (MSP)',
        'PT Obi Nickel Cobalt (ONC)',
      ],
      answer: 0,
      explanation:
        'PT Trimegah Bangun Persada Tbk (TBP) is the listed parent company, branded Harita Nickel, trading under ticker NCKL and operating the Kawasi nickel mine. HPL, MSP, and ONC are plants within the family.',
    },
    {
      id: 's1q05',
      topic: 'group-structure',
      question:
        "A colleague's badge says ONC. Which part of the integrated chain do they work in?",
      options: [
        'The Kawasi nickel mine',
        'An RKEF ferronickel smelter',
        'The Loji mining concession',
        'An HPAL refinery producing MHP',
      ],
      answer: 3,
      explanation:
        'PT Obi Nickel Cobalt (ONC) is the second HPAL refinery, with 3 production lines making MHP, fully operational since August 2024. The RKEF smelters are MSP, HJF, and KPS; mining is run by TBP at Kawasi and GPS at Loji.',
    },
    {
      id: 's1q06',
      topic: 'group-structure',
      question:
        "Who is Harita Nickel's controlling shareholder, holding about 79.8% of NCKL?",
      options: [
        'Glencore',
        'PT Harita Jayaraya, the family holding company',
        'Lygend Resources',
        'PT Cita Mineral Investindo Tbk',
      ],
      answer: 1,
      explanation:
        'PT Harita Jayaraya, the founding family\'s holding company, owns about 79.8% of NCKL. Glencore acquired only a roughly 6–7% stake in 2026, and Lygend Resources is the joint-venture partner in the HPL refinery.',
    },
    {
      id: 's1q07',
      topic: 'vision-mission',
      question: "Which of these is Harita Nickel's official MISSION, word for word?",
      options: [
        '"To optimize the value of our resources to best contribute to shareholders, stakeholders, and the nation"',
        '"Dari Obi, untuk Indonesia"',
        '"Sustainable excellence through continuous improvement of people and process"',
        '"Satu Harita, Satu Cerita"',
      ],
      answer: 2,
      explanation:
        'The mission is "Sustainable excellence through continuous improvement of people and process." The first option is the vision; "Dari Obi, untuk Indonesia" is the slogan and "Satu Harita, Satu Cerita" the community motto.',
    },
    {
      id: 's1q08',
      topic: 'vision-mission',
      question:
        'Which real example best shows the vision phrase "optimize the value of our resources" in action?',
      options: [
        'HPAL refineries turning low-grade limonite ore — long treated as waste — into battery raw materials',
        'Serving three buffet meals a day at the site mess',
        'Holding the annual Harita Nickel sports olympiad',
        'Flying employees home at the end of each roster',
      ],
      answer: 0,
      explanation:
        'Optimizing resource value means wasting nothing: the HPAL refineries process low-grade limonite ore, which the industry long treated as waste, into raw materials for electric-vehicle batteries — getting the most from every tonne.',
    },
    {
      id: 's1q09',
      topic: 'core-values',
      question: 'Which of the following is NOT one of the six H.A.R.I.T.A core values?',
      options: ['Humility', 'Teamwork', 'Honesty', 'Accountability'],
      answer: 2,
      explanation:
        'The six values spell HARITA: Humility, Achievement Oriented, Respect for Every Individual, Integrity, Teamwork, and Accountability. "Honesty" is not a separate value — truthfulness lives inside Integrity.',
    },
    {
      id: 's1q10',
      topic: 'core-values',
      question:
        'Which core value specifically calls for courtesy "in accordance with Eastern customs" (adat istiadat ketimuran)?',
      options: [
        'Integrity',
        'Respect for Every Individual',
        'Humility',
        'Achievement Oriented',
      ],
      answer: 1,
      explanation:
        'Respect for Every Individual is officially described as interacting with courtesy in accordance with Eastern customs — the same greeting for a security guard, a director, or a canteen cook, and for neighbors in the village.',
    },
    {
      id: 's1q11',
      topic: 'core-values',
      question:
        'In your first month you misread a work order and a batch of samples is mislabeled. Nobody has noticed yet. What do you do first?',
      options: [
        'Quietly relabel the samples and say nothing',
        'Wait to see whether it actually causes a problem',
        'Casually ask a friend on another team what they would do',
        'Report it to your supervisor immediately and help fix it',
      ],
      answer: 3,
      explanation:
        'Integrity means reporting the mistake immediately, Humility means admitting it plainly, and Accountability means helping fix it and prevent a repeat. At Harita, a reported mistake is a lesson; a hidden mistake is a hazard.',
    },
    {
      id: 's1q12',
      topic: 'obi-island',
      question:
        'Why does every trip to the Obi site end with a boat rather than a flight straight to the island?',
      options: [
        'There is no public airport on Obi — everyone and everything arrives by sea',
        'Flights to Obi exist but are reserved for cargo only',
        'The company requires the boat leg as a team-building tradition',
        "The island's airport closed when mining began in 2010",
      ],
      answer: 0,
      explanation:
        'Obi Island has no public airport, so the standard route is Jakarta to Ternate by air (~3.5 hours), an ATR flight to Labuha (~50 minutes), then a speedboat of about 3–4 hours to Kawasi — around 17 hours door to door.',
    },
    {
      id: 's1q13',
      topic: 'obi-island',
      question:
        'You step off the speedboat at Kawasi for your very first roster. What happens first?',
      options: [
        'You settle into your room in the living quarters',
        'You go straight to your department to meet the team',
        'You complete the mandatory new employee safety induction (Induksi Karyawan Baru)',
        'You collect your uniform and equipment from the warehouse',
      ],
      answer: 2,
      explanation:
        'Your very first activity on site is the mandatory Induksi Karyawan Baru — the new employee safety induction. Everyone entering operational areas gets one, including guests and contractors; only then do you settle into the living quarters.',
    },
    {
      id: 's1q14',
      topic: 'community',
      question:
        'The SUTAN program — one you will hear colleagues mention — supports which of our neighbors?',
      options: [
        'Honorary teachers in village schools',
        "Obi's fishermen (nelayan)",
        'Heavy-equipment trainees in the Pelita program',
        "The women's group running HOP Mart",
      ],
      answer: 1,
      explanation:
        "SUTAN supports Obi's fishermen and sits in the Economy pillar of Harita's six-pillar PPM community program. Honorary teachers, Pelita vocational trainees, and women-led businesses like HOP Mart are supported by other programs.",
    },
    {
      id: 's1q15',
      topic: 'community',
      question:
        'Off-shift in Kawasi village, you are unsure whether it is appropriate to visit an area that may be culturally important to the community. What should you do first?',
      options: [
        'Go ahead — off-shift time is personal time',
        'Ask around in the village until someone says it is fine',
        'Post the question in a public social-media group',
        'Ask your supervisor or the Community and External Relations team first',
      ],
      answer: 3,
      explanation:
        'When in doubt about neighbors, land, or local customs, ask your supervisor or the Community and External Relations team first. A moment of humility protects a community relationship built over many years — some sago areas on Obi are culturally important and set aside as conservation zones.',
    },
  ],
}
