import type { Module } from '../types'

export const module: Module = {
  id: 'm8-ethics-conduct',
  setId: 'set3',
  order: 2,
  title: 'Integrity at Work: Code of Conduct & Ethics',
  subtitle:
    'The Code of Ethics and Conduct, anti-corruption, human rights, and how to speak up — living the I in HARITA',
  minutes: 12,
  heroIcon: '🧭',
  objectives: [
    'Explain why Integrity means no compromise at Harita Nickel.',
    'Spot conflicts of interest, gratifikasi, and confidentiality risks early.',
    'Use the Whistleblowing System and grievance channels with confidence.',
    'Recognize recruitment scams that misuse the Harita Nickel name.',
  ],
  sections: [
    {
      id: 'no-compromise',
      title: 'Two Words: No Compromise',
      blocks: [
        {
          kind: 'p',
          text: 'On a Jakarta trading screen, everything you will do this year compresses into four letters: **NCKL**. Behind that ticker stand more than 20,000 people at the Obi site, a National Strategic Project, and investors who will never see any of it — they simply trust us. Trust like that is built, or spent, one decision at a time.',
        },
        {
          kind: 'p',
          text: 'That is why the fourth core value carries the hardest definition of the six. **Integrity** officially means **\'no compromise\'** where core values are at stake. Not \'be honest when it is convenient\'. Four working instruments back up those two words — flip each card to meet them.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Code of Ethics and Conduct',
              frontSub: 'The rulebook',
              back: 'How we deal with everyone we touch — colleagues, suppliers, communities, government, investors. Anchored in **Good Corporate Governance**: transparency, accountability, integrity.',
            },
            {
              front: 'Anti-Corruption Policy',
              frontSub: 'The hard line',
              back: 'Zero tolerance for bribery and illegal gratification. No amount, no intermediary, no exception.',
            },
            {
              front: 'Human Rights Policy',
              frontSub: 'The floor',
              back: 'A standalone policy with due diligence on labor issues, aligned with the **UN Guiding Principles** and IFC Performance Standards.',
            },
            {
              front: 'Whistleblowing System',
              frontSub: 'The safety net',
              back: 'A confidential channel for reporting suspected violations — **anonymously** if you prefer. Open to everyone, at every level.',
            },
          ],
        },
        {
          kind: 'stats',
          items: [
            {
              value: '6',
              label: 'core values spell HARITA',
              sub: 'Integrity is the I',
            },
            {
              value: '23,443',
              label: 'ethics & compliance training participants',
              sub: 'employees and stakeholders in 2024',
            },
            {
              value: '1st',
              label: 'Indonesian company through a full IRMA audit',
              sub: 'Initiative for Responsible Mining Assurance',
            },
            {
              value: '30,000+',
              label: 'workers and contractors in the audit scope',
              sub: 'reportedly the widest IRMA coverage anywhere',
            },
          ],
        },
      ],
    },
    {
      id: 'the-code',
      title: 'The Code, in Ordinary Moments',
      blocks: [
        {
          kind: 'p',
          text: 'Ethics failures rarely start with a villain. They start with a parcel at the guardhouse, a cousin\'s CV, a question at a family dinner. The **Code of Ethics and Conduct** exists for exactly those moments — open each one and decide before you tap.',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'My cousin\'s company wants to supply my department. Do I say anything?',
              a: 'Yes — that is a **conflict of interest**. Disclose it and step out of the decision. Even the appearance of favoritism damages trust.',
            },
            {
              q: 'A supplier sends me an expensive parcel \'to celebrate the partnership\'. Keep it?',
              a: 'No. A gift connected to your position is **gratifikasi** — under Indonesian anti-corruption rules it can be a legal matter, not just an awkward one. Decline or report it, and tell your supervisor, especially if a tender or renewal is near.',
            },
            {
              q: 'An official hints a small \'fee\' would speed up our permit. It is tiny.',
              a: 'There is no bribe small enough to be acceptable. Never pay, give, or promise anything to influence an official or win business — directly or through an intermediary.',
            },
            {
              q: 'A bidder asks what the competing offers look like, \'just to sharpen their price\'.',
              a: 'Refuse. We deal fairly and win on quality and performance, never on manipulation. Tender information stays inside the tender.',
            },
            {
              q: 'Can I borrow a company pickup for a personal trip on my day off?',
              a: 'No. Equipment, vehicles, materials, funds, and working time belong to the company and its shareholders. Use them for work.',
            },
            {
              q: 'My family asks how production is really going this quarter. What can I share?',
              a: 'Only what is already public. Harita Nickel is a listed company — undisclosed numbers can move markets, so information goes only to people authorized to have it.',
            },
          ],
        },
        {
          kind: 'check',
          question: 'An old classmate messages you: \'You work at NCKL, right? Any news on the numbers before the report comes out? Thinking of buying shares.\' What do you reply?',
          options: [
            'Share a rough hint — the report is out soon anyway',
            'Say no, warmly but firmly — undisclosed information stays inside the company',
            'Share only the positive news, since it helps the company\'s image',
            'Forward the question to a colleague in Finance',
          ],
          answer: 1,
          correct: 'Undisclosed information about a listed company is confidential — sharing it breaks the Code and could pull you both into insider-trading trouble. Friendship never authorizes disclosure.',
          incorrect: 'Any hint of undisclosed, market-moving information — positive or negative, from you or a colleague — breaks the Code and risks insider-trading trouble for you both. The only safe answer is a warm, firm no.',
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'The front-page test',
          text: 'Not sure whether something crosses a line? Picture it on the front page of a national newspaper with your name attached. Uncomfortable? Stop and ask — supervisor, HR, or compliance — **before** you act, not after.',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'Gratifikasi',
              def: 'Gifts, entertainment, discounts, or favors connected to your position — regulated under Indonesian anti-corruption rules. Decline or report.',
            },
            {
              term: 'GCG — Good Corporate Governance',
              def: 'The foundation of the Code: transparency, accountability, and integrity.',
            },
            {
              term: 'Conflict of interest',
              def: 'Any situation where a personal interest could influence — or appear to influence — your professional judgment.',
            },
            {
              term: 'Whistleblowing System',
              def: 'The confidential channel for reporting suspected violations, with the option to stay anonymous.',
            },
            {
              term: 'UNGP',
              def: 'The UN Guiding Principles on Business and Human Rights — the international standard our human rights commitments align with.',
            },
          ],
        },
      ],
    },
    {
      id: 'clean-hands',
      title: 'Anti-Corruption: Clean Hands Only',
      blocks: [
        {
          kind: 'p',
          text: 'Mining runs on permits, inspections, and government relationships — and Indonesia prosecutes corruption through institutions like the **KPK**, the Corruption Eradication Commission. That is why a dedicated **Anti-Corruption Policy** sits beside the Code, with one stance: **zero tolerance**.',
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'This is not theoretical',
          text: 'In December 2023, an external-relations director of PT Trimegah Bangun Persada was named a suspect in a corruption case involving the then Governor of North Maluku, and Transparency International Indonesia urged the KPK to examine corporate involvement. Corruption risk is real, it can reach close to home — and these rules protect you as much as the company.',
        },
        {
          kind: 'p',
          text: 'Learn the red flags: a payment routed through an unusual third party, an official hinting at a \'fee\', a vendor offering personal benefits while a tender is open. When one appears, work this sequence.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '✋',
              title: 'Decline, clearly',
              text: 'Say no on the spot, without apology or ambiguity. A soft no invites a second attempt.',
            },
            {
              icon: '📝',
              title: 'Record it',
              text: 'Write down who, what, when, and the exact words while they are fresh. Your note protects you.',
            },
            {
              icon: '📣',
              title: 'Report it',
              text: 'Tell your supervisor or use the Whistleblowing System the same day. Silence is what lets small favors grow into criminal cases.',
            },
            {
              icon: '🤝',
              title: 'Let the system work',
              text: 'Do not investigate or negotiate on your own. The compliance function takes it from here — that is what it is for.',
            },
          ],
        },
        {
          kind: 'check',
          question: 'Two weeks before a contract renewal lands on your desk, the supplier\'s sales manager offers you a new smartphone as a \'personal thank-you\'. What do you do?',
          options: [
            'Accept it — it is personal, and the renewal has not started yet',
            'Accept it, but stay out of the renewal decision',
            'Ask him to donate it to the department instead',
            'Decline or report it as gratifikasi, and tell your supervisor before the renewal starts',
          ],
          answer: 3,
          correct: 'A benefit offered because of your position is gratifikasi — regulated under Indonesian anti-corruption rules, and doubly sensitive near a procurement decision. Declining or reporting keeps both you and the renewal clean.',
          incorrect: 'Timing and packaging do not change what this is: a benefit tied to your position, right before a decision the supplier cares about. That is gratifikasi — decline or report it, and tell your supervisor so the renewal stays clean.',
        },
      ],
    },
    {
      id: 'respect-and-rights',
      title: 'Rights and Respect, Side by Side',
      blocks: [
        {
          kind: 'p',
          text: 'Walk into a mess hall at Kawasi and listen: Bahasa Indonesia, regional languages from across the archipelago, Mandarin from technical partner **Lygend Resources**. More than **85%** of the workforce is Indonesian, and a workplace this mixed cannot run on good intentions alone — so the commitments are written down.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: '📜',
              title: 'Human Rights Policy',
              text: 'A standalone policy, backed by **human rights due diligence** on labor issues — commitments aligned with the **UN Guiding Principles (UNGP)** and IFC Performance Standards.',
            },
            {
              icon: '🤝',
              title: 'FPIC',
              text: '**Free, Prior and Informed Consent** — the Group Sustainability Policy requires it where developments affect customary land rights, cultural heritage, or livelihoods.',
            },
            {
              icon: '🌏',
              title: 'Respect for Every Individual',
              text: 'The third core value — \'kesantunan sesuai adat istiadat ketimuran\', courtesy in line with Eastern customs. Harassment, bullying, and discrimination have no place here.',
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
          kind: 'video',
          title: 'Inspiratif! Pemuda Maluku Utara Berbagi Cerita Bekerja di Pulau Obi',
          desc: 'Young North Maluku employees on what working at Obi is actually like — ninety seconds inside the mixed, respectful workplace you are joining.',
          url: 'https://www.youtube.com/results?search_query=Inspiratif%21+Pemuda+Maluku+Utara+Berbagi+Cerita+Bekerja+di+Pulau+Obi',
          duration: '1:31',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'speak-up',
      title: 'See Something? Say Something',
      blocks: [
        {
          kind: 'p',
          text: 'A code only works if broken rules surface. Anyone — any level, any contractor — can raise a concern, and IRMA\'s audit update listed Harita Nickel\'s grievance channels, built to be **safe, accessible, and responsive**, among the company\'s relative strengths. Here is how a report travels.',
        },
        {
          kind: 'figure',
          figure: 'speak-up',
          caption: 'Every route leads to review and action — and good-faith reporters are protected: retaliation is itself a serious violation.',
        },
        {
          kind: 'table',
          headers: ['Your concern', 'A good first route'],
          rows: [
            [
              'A day-to-day work issue — schedule, facilities, workload',
              'Your supervisor or HR, through the normal line',
            ],
            [
              'Suspected fraud, bribery, gratification, or theft',
              'The **Whistleblowing System** — anonymously if you prefer',
            ],
            [
              'Harassment, discrimination, or disrespect',
              'Grievance channels or HR — safe, accessible, responsive',
            ],
            [
              'A concern from the community or an external stakeholder',
              'External grievance channels — open beyond employees',
            ],
          ],
        },
        {
          kind: 'check',
          question: 'You see a senior, well-liked teammate falsifying an inspection record to hit a deadline. What is the right move?',
          options: [
            'He is senior — it is his call and his responsibility',
            'Quietly correct the record yourself and say nothing',
            'Report it through the Whistleblowing System — anonymously if that feels safer',
            'Wait and see whether anything actually goes wrong',
          ],
          answer: 2,
          correct: 'Falsified records endanger people and the company, and rank changes nothing. Reporting honestly and in good faith is never punishable — and retaliating against you would itself be a serious violation.',
          incorrect: 'Staying silent, covering it up, or waiting makes the risk yours too. This is exactly what the Whistleblowing System is for: report what you saw, anonymously if that feels safer. Good-faith reporters are protected.',
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'Real advisory: the recruitment fee scam',
          text: 'Fraudsters misuse Harita Nickel\'s name to \'offer\' jobs and collect money from hopeful candidates. The public advisory is blunt: recruitment runs only through official channels such as **careers.haritanickel.com**, and Harita Nickel **never charges a fee at any stage** — no travel deposits, no \'processing\' payments, no agents collecting cash. If anyone asks a candidate to pay, it is a scam. Warn them, and report it.',
        },
        {
          kind: 'p',
          text: 'That is the promise behind **Satu Harita, Satu Cerita** — One Harita, One Story. The story stays worth telling only if none of us compromises it. When in doubt, ask first. When you see something, speak up.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'Integrity — the I in HARITA — officially means \'no compromise\' where core values are at stake.',
    'The Code of Ethics and Conduct, anchored in Good Corporate Governance, covers conflicts of interest, gifts, bribery, fair dealing, company assets, and confidentiality.',
    'Zero tolerance on bribery and gratifikasi: decline, record, report — 23,443 people joined ethics and compliance training in 2024.',
    'The Whistleblowing System takes reports confidentially and anonymously; good-faith reporters are protected, and retaliation is itself a violation.',
    'Harita Nickel never charges a recruitment fee at any stage — official channels like careers.haritanickel.com only.',
  ],
  topics: ['ethics-conduct'],
}
