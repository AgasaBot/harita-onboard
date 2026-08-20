import type { Quiz } from '../types'

export const quiz: Quiz = {
  setId: 'set3',
  title: 'Set 3 Checkpoint — Working at Harita',
  passScore: 80,
  questions: [
    {
      id: 's3q01',
      topic: 'safety-k3',
      question:
        "Harita's OHS management system is audited every year against which three benchmarks?",
      options: [
        'ISO 9001, ISO 14001 and SMK3',
        'SMKP Minerba, ISO 26000 and the GRI Standards',
        'SMKP Minerba, SMK3 and ISO 45001',
        'ISO 45001, IRMA and ISO 15189',
      ],
      answer: 2,
      explanation:
        'The whole OHS system is audited annually against SMKP Minerba, SMK3 and ISO 45001 — we do not grade our own homework. PT Trimegah Bangun Persada earned ISO 45001:2018 certification from SGS in February 2023.',
    },
    {
      id: 's3q02',
      topic: 'safety-k3',
      question: 'What does TRIFR (Total Recordable Injury Frequency Rate) measure?',
      options: [
        'All recordable injuries per one million work hours',
        'Fatalities per one thousand employees per year',
        'Lost work days per one hundred workers',
        'Near-misses reported per department each month',
      ],
      answer: 0,
      explanation:
        'TRIFR counts all recordable injuries per one million work hours — lower is better. In 2024, employee TRIFR fell 35% from 2023 to 2.29, and the group recorded zero work-related fatalities.',
    },
    {
      id: 's3q03',
      topic: 'safety-k3',
      question:
        'On your way to the workshop you notice a frayed lifting sling on a crane that belongs to another crew. What should you do first?',
      options: [
        'Nothing — it is not your equipment, so it is not your responsibility',
        'Alert the crew using it so the sling is taken out of service, then file a hazard report card',
        'Wait and mention it at the next monthly safety committee meeting',
        'Replace the sling yourself so the crew is not delayed',
      ],
      answer: 1,
      explanation:
        'Any worker can file a hazard report card at any time — no rank required. Alert the crew so the sling comes out of service and report it the same day; walking past a hazard is accepting it.',
    },
    {
      id: 's3q04',
      topic: 'emergency',
      question:
        "What is the correct order of the Emergency Response Team's four-step vertical-rescue sequence?",
      options: [
        'Evacuate — Report — Secure the area — Equipment readiness',
        'Secure the area — Evacuate — Report — Equipment readiness',
        'Equipment readiness — Report — Evacuate — Secure the area',
        'Report — Equipment readiness — Secure the area — Evacuate',
      ],
      answer: 3,
      explanation:
        'The sequence is Report, Equipment readiness, Secure the area, Evacuate. You raise the alarm first with a clear location, the team prepares the right gear, the area is secured so the hazard cannot claim a second victim, and only then is the casualty evacuated.',
    },
    {
      id: 's3q05',
      topic: 'emergency',
      question:
        'You are mid-task when the emergency alarm sounds — and this time it is not a drill. What is your first move?',
      options: [
        'Collect your personal belongings, then head for the exit',
        'Call your supervisor and wait at your workstation for instructions',
        'Stop work, make the task safe if that takes only seconds, and follow your evacuation route to the assembly point',
        'Join the ERT in searching nearby areas for casualties',
      ],
      answer: 2,
      explanation:
        'Stop work safely, do not gather belongings, and follow your evacuation route to your assembly point exactly as practiced in induction — then report in and follow ERT instructions. Never re-enter an area until it is officially declared safe.',
    },
    {
      id: 's3q06',
      topic: 'ethics-conduct',
      question:
        'What is the official definition of the core value Integrity at Harita Nickel?',
      options: [
        'Always tell the truth to your supervisor',
        "'No compromise' where core values are at stake",
        'Courtesy in line with Eastern customs',
        'Transparency in all financial reporting',
      ],
      answer: 1,
      explanation:
        "Integrity — the I in HARITA — is officially defined as 'no compromise' where core values are at stake. 'Courtesy in line with Eastern customs' is the definition of a different value, Respect for Every Individual.",
    },
    {
      id: 's3q07',
      topic: 'ethics-conduct',
      question:
        "A supplier sends you an expensive gift basket 'to celebrate the partnership' — and a tender involving them opens next month. What is the right response?",
      options: [
        'Keep it — it is a gift, not a payment, and refusing would be rude',
        'Keep it quietly, but stay out of the tender decision',
        'Share it with your whole team so no individual benefits',
        'Decline or report it as gratification, and tell your supervisor so the tender stays clean',
      ],
      answer: 3,
      explanation:
        'Gifts connected to your position are gratifikasi — a regulated matter under Indonesian anti-corruption rules, and especially sensitive near a procurement decision. Under the Code you decline or report it, and involve your supervisor.',
    },
    {
      id: 's3q08',
      topic: 'ethics-conduct',
      question: "Which statement about Harita Nickel's Whistleblowing System is true?",
      options: [
        'You can report suspected violations anonymously, and retaliating against a good-faith reporter is itself a serious violation',
        'Reports must be signed with your full name and employee ID before they are processed',
        'The system is reserved for supervisors and managers only',
        'It accepts reports about safety hazards, but not fraud or bribery',
      ],
      answer: 0,
      explanation:
        'The Whistleblowing System is a confidential channel for suspected violations such as fraud, bribery and gratification, with the option to report anonymously. Reporting honestly in good faith is never punishable, and retaliation against a reporter is itself a serious violation.',
    },
    {
      id: 's3q09',
      topic: 'ethics-conduct',
      question:
        "A friend outside the company says a 'Harita recruiter' offered them a job if they pay a travel deposit first. What do you tell them?",
      options: [
        'Pay it — travel to a remote site is expensive, so deposits are normal',
        'Negotiate a smaller deposit before agreeing',
        'It is a scam — Harita Nickel never charges a fee at any stage of recruitment and hires only through official channels such as careers.haritanickel.com',
        'Only pay if the recruiter can show a company ID card',
      ],
      answer: 2,
      explanation:
        "The company's public advisory is clear: recruitment runs only through official channels like careers.haritanickel.com, and Harita Nickel never charges any fee at any stage — no travel deposits, no processing payments. Anyone asking a candidate to pay is a fraudster; warn your friend and report it.",
    },
    {
      id: 's3q10',
      topic: 'site-life',
      question: 'What is the standard work roster for Obi site roles?',
      options: [
        '4 weeks on-site, 1 week off',
        '10 weeks on-site, 2 weeks off',
        '6 weeks on-site, 6 weeks off',
        '3 months on-site, 1 month off',
      ],
      answer: 1,
      explanation:
        'The standard Obi roster is 10 weeks on-site followed by 2 weeks off, with the company paying round-trip travel between the site and your point of hire (POH).',
    },
    {
      id: 's3q11',
      topic: 'site-life',
      question:
        'Which correctly describes the final leg of the journey from Jakarta to Site Kawasi?',
      options: [
        'A speedboat crossing of about 3 to 4 hours from Labuha to Kawasi',
        'A direct flight from Jakarta into a public airport on Obi Island',
        'A helicopter transfer from Ternate straight to the mine site',
        'An overnight ferry from Ternate to Kawasi',
      ],
      answer: 0,
      explanation:
        'Obi Island has no public airport, so the journey runs in three legs: Jakarta to Ternate by air (about 3.5 hours), Ternate to Labuha by ATR turboprop (about 50 minutes), then a speedboat crossing of about 3 to 4 hours to Kawasi — around 17 hours door to door.',
    },
    {
      id: 's3q12',
      topic: 'growth-development',
      question:
        'What is the minimum GPA required for S1 fresh graduates applying to the Management Trainee (MT) program?',
      options: ['2.75', '3.25', '3.00', '3.50'],
      answer: 2,
      explanation:
        'The MT program recruits S1 fresh graduates in fields like Chemical, Metallurgical and Mechanical Engineering with a minimum GPA of 3.00, recruited through university career centers and placed on Obi Island on the standard 10:2 roster.',
    },
    {
      id: 's3q13',
      topic: 'growth-development',
      question: 'Why are language skills a real career asset at Harita Nickel?',
      options: [
        'All site documentation is written only in English',
        'Government inspectors require reports in three languages',
        'Most customers visit the site and expect tours in their own language',
        'Indonesian staff work alongside colleagues from partner Lygend Resources, so the company hires Mandarin-speaking coordinators and a dedicated team of interpreters',
      ],
      answer: 3,
      explanation:
        "The site is genuinely multinational — company media calls the work with technical partner Lygend Resources 'collaboration among nations'. Interpreters bridge Indonesian and Chinese-speaking teams every day, which makes language skills a concrete career advantage.",
    },
    {
      id: 's3q14',
      topic: 'people-programs',
      question: 'What does Program Vokasi PELITA do?',
      options: [
        'Awards scholarships to Obi Island students at diploma and bachelor level',
        'Trains Obi youth into certified heavy-equipment operators who are absorbed into the workforce',
        'Sends employees to volunteer as teachers in local schools',
        'Funds monthly incentives for honorary teachers in Obi villages',
      ],
      answer: 1,
      explanation:
        'PELITA is vocational training, running since 2024, that turns Obi youth into certified heavy-equipment operators — Batch IV trained 40 young people, and graduates step straight into jobs such as mine mechanics. The scholarship and teaching options describe Beasiswa Harita Gemilang and Harita Mengajar.',
    },
    {
      id: 's3q15',
      topic: 'people-programs',
      question:
        'How many students received a Beasiswa Harita Gemilang scholarship in 2025?',
      options: ['100', '40', '60', '62'],
      answer: 0,
      explanation:
        'Beasiswa Harita Gemilang supported 100 Obi Island students in 2025, up from an earlier cohort of 60. Selection weighs academics, family economic condition, and commitment to return and contribute to the region.',
    },
  ],
}
