import type { Module } from '../types'

export const module: Module = {
  id: 'm2-vision-values',
  setId: 'set1',
  order: 2,
  title: 'Vision, Mission & the H.A.R.I.T.A Values',
  subtitle: 'Two sentences to steer by — and six values that spell our name',
  minutes: 12,
  heroIcon: '🧭',
  objectives: [
    'Recite the vision, mission, and slogan word for word',
    'Name all six H.A.R.I.T.A values and the behavior each demands',
    'Apply the values when no procedure covers the moment',
    'Explain how shared values unite 20,000 people from many nations',
  ],
  sections: [
    {
      id: 'culture-on-an-island',
      title: 'Culture on an Island',
      blocks: [
        {
          kind: 'p',
          text:
            'Your commute is a 3.5-hour flight to Ternate and an overnight boat — roughly two days from Jakarta to **Kawasi, Obi Island**. Then you stay: the standard site roster is **10 weeks on, 2 weeks off**, with company-paid flights home.',
        },
        {
          kind: 'p',
          text:
            'So the people you work with are the people you eat with — three free buffet meals a day in the mess — play sports with, and celebrate holidays with. More than **20,000 people** live this way at the Obi site, and no rulebook covers every moment of it. What covers the rest is six shared values.',
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'A name made of people',
          text:
            'Harita is not a geology term. It comes from **Hariyanto** — Lim Hariyanto Wijaya Sarwono, who built the family business — and his wife **Rita**. And the six core values spell the name right back: **H.A.R.I.T.A**.',
        },
      ],
    },
    {
      id: 'two-sentences',
      title: 'Two Sentences to Steer By',
      blocks: [
        {
          kind: 'callout',
          variant: 'important',
          title: 'Learn these words — exactly',
          text:
            'Our **vision**: "To optimize the value of our resources to best contribute to shareholders, stakeholders, and the nation." Our **mission**: "Sustainable excellence through continuous improvement of people and process."',
        },
        {
          kind: 'p',
          text:
            'One sentence each — but every phrase is load-bearing. Unpack them and you have a map of how Harita Nickel thinks, and of what will be expected of you.',
        },
        {
          kind: 'table',
          headers: ['The phrase', 'What it demands'],
          rows: [
            [
              '**"Optimize the value of our resources"**',
              'Waste nothing. Our HPAL refineries turn **low-grade limonite ore** — long treated by the industry as waste — into raw materials for electric-vehicle batteries.',
            ],
            [
              '**"Shareholders, stakeholders..."**',
              'Not only investors: you, your teammates, our neighbors in Kawasi and across Obi, our customers and partners.',
            ],
            [
              '**"...and the nation"**',
              'The Obi Industrial Estate was designated a **National Strategic Project in 2020**. Hence the slogan: "Dari Obi, untuk Indonesia" — From Obi, for Indonesia.',
            ],
            [
              '**"Sustainable excellence"**',
              'Results that last — for the business, the environment, and the community — not wins that borrow from tomorrow.',
            ],
            [
              '**"Improvement of people and process"**',
              'People: training and mentoring at every level — including you. Process: first ferronickel in 2016, Indonesia\'s first HPAL refinery in 2021, the country\'s first battery-grade nickel sulfate in 2023.',
            ],
          ],
        },
        {
          kind: 'check',
          question:
            'Painted on a wall at the port: "Dari Obi, untuk Indonesia." A new colleague asks what that officially is. You say —',
          options: ['Our vision', 'Our mission', 'Our slogan', 'Our community motto'],
          answer: 2,
          correct:
            'It is the slogan: From Obi, for Indonesia. The vision begins "To optimize the value of our resources..."; the mission is "Sustainable excellence through continuous improvement of people and process"; the community motto is "Satu Harita, Satu Cerita."',
          incorrect:
            'It is the slogan — From Obi, for Indonesia. Keep the four apart: the vision begins "To optimize the value of our resources...", the mission is "Sustainable excellence through continuous improvement of people and process", and "Satu Harita, Satu Cerita" is the community motto.',
        },
        {
          kind: 'video',
          title: 'Transformasi dari Tanah Obi',
          desc:
            'The vision made visible: how mining and refining on one island grew into an operation that reaches far beyond it. Four minutes.',
          url: 'https://www.youtube.com/results?search_query=Transformasi+dari+Tanah+Obi+Harita+Nickel',
          duration: '4:34',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'six-values-one-name',
      title: 'Six Values, One Name',
      blocks: [
        {
          kind: 'p',
          text:
            'Six official core values, shared across the whole Harita Group — and their initials spell **HARITA**. Flip each card: the front is the value, the back is the behavior it demands from your first day.',
        },
        {
          kind: 'figure',
          figure: 'harita-values',
          caption:
            'Read the first letters top to bottom and you get the name on your badge — spell HARITA and you can recall all six.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Humility',
              frontSub: 'H',
              back:
                'Humble and willing to listen to others, to create a caring culture. **Day one:** ask before you answer — the operator who has run that machine for six years knows things no manual contains.',
            },
            {
              front: 'Achievement Oriented',
              frontSub: 'A',
              back:
                'Continuously deliver the best results, to company standards. **Day one:** learn the standard a task must meet before you start it. "Close enough" is not a Harita result.',
            },
            {
              front: 'Respect for Every Individual',
              frontSub: 'R',
              back:
                'Courtesy in accordance with Eastern customs — **adat istiadat ketimuran**. **Day one:** the same greeting for a security guard, a director, and a canteen cook.',
            },
            {
              front: 'Integrity',
              frontSub: 'I',
              back:
                '**No compromise** where core values are at stake. **Day one:** record what actually happened, not what looks good.',
            },
            {
              front: 'Teamwork',
              frontSub: 'T',
              back:
                'Group success first, with an **"abundance mentality"** — there is enough credit for everyone. **Day one:** share what you know freely.',
            },
            {
              front: 'Accountability',
              frontSub: 'A',
              back:
                'Significant personal effort when the work gets hard. **Day one:** own your task end to end — push through obstacles or escalate them, never quietly drop them.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Notice what is missing',
          text:
            '"Honesty" is not a seventh value — truthfulness lives inside **Integrity**. If a quiz or a colleague tries to slip it onto the list, you will know better.',
        },
        {
          kind: 'check',
          question:
            'In a planning meeting, the most senior engineer goes quiet and takes notes while the newest foreman reports what he saw at the pit face. Which value is at work?',
          options: ['Achievement Oriented', 'Humility', 'Accountability', 'Teamwork'],
          answer: 1,
          correct:
            'Humility: humble and willing to listen to others, to create a caring culture. The freshest field report can carry information no seniority substitutes for.',
          incorrect:
            'This one is Humility — humble and willing to listen to others to create a caring culture. A senior engineer listening hard to the newest foreman is that value in its purest form.',
        },
      ],
    },
    {
      id: 'values-under-pressure',
      title: 'When the Values Get Tested',
      blocks: [
        {
          kind: 'p',
          text:
            'Every value gets tested eventually — usually in a small moment, with nobody watching. Operations run around the clock, so start with the moment that repeats every single day: the shift handover.',
        },
        {
          kind: 'check',
          question:
            'Ten minutes before handover, you notice a reading on your shift drifted off-spec for a while. It has recovered, and nobody saw. Your log should —',
          options: [
            'Skip it — the process corrected itself',
            'Say "minor fluctuation" and leave out the numbers',
            'Record exactly what happened and flag it to the incoming shift',
            'Stay clean; mention it verbally if someone asks',
          ],
          answer: 2,
          correct:
            'A handover is a promise from one shift to the next. Integrity means the numbers are real — even the awkward ones — and Accountability means the incoming shift starts from an accurate picture.',
          incorrect:
            'Record it exactly and flag it. Integrity means the numbers are real — even the awkward ones — and a handover is a promise: the incoming shift must start from an accurate picture, because every record feeds collective improvement.',
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'The mistake rule',
          text:
            'Misread a work order? Mislabeled a batch of samples? The instinct to hide it is human — and wrong. **Report it to your supervisor immediately**, admit it plainly, and help fix it. At Harita, a reported mistake is a lesson; a hidden mistake is a hazard.',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'What if no procedure covers the decision in front of me?',
              a:
                'Run the six-value check: Am I listening? Does this meet the standard? Is it respectful? Is it honest? Does it help the team? Will I own the outcome? Any "no" — stop and ask your supervisor.',
            },
            {
              q: 'What if someone asks me to bend a record?',
              a:
                'That is exactly the moment Integrity exists for. Decline — and use the **Whistleblowing System**. Its grievance channels are safe, accessible, and open to everyone on site.',
            },
            {
              q: 'What if helping another department slows my own task?',
              a:
                'Teamwork here comes with an "abundance mentality" — enough credit for everyone. Helping another team succeed is not extra work; it is the work. Flag the delay to your supervisor, and help.',
            },
            {
              q: 'What if I see a colleague treated without courtesy?',
              a:
                'Respect for Every Individual covers every role, region, and nationality. Speak up in the moment if you safely can, and raise it with your supervisor or HR — the same channels that protect you protect them.',
            },
          ],
        },
        {
          kind: 'stats',
          items: [
            {
              value: '23,443',
              label: 'participants in ethics & compliance training',
              sub: 'in 2024 alone',
            },
            {
              value: '1st',
              label: 'company in Indonesia to undergo a full IRMA audit',
              sub: 'Initiative for Responsible Mining Assurance',
            },
            {
              value: '30,000+',
              label: 'workers and contractors covered by that audit',
              sub: 'backed by a Code of Ethics and Conduct and an Anti-Corruption Policy',
            },
          ],
        },
      ],
    },
    {
      id: 'satu-harita-satu-cerita',
      title: 'Satu Harita, Satu Cerita',
      blocks: [
        {
          kind: 'p',
          text:
            '"**Satu Harita, Satu Cerita**" — One Harita, One Story. You will hear it boom across the field at the opening of the annual **sports olympiad**, and watch it work quietly every day in between: at carnival day, on Extra Miles Day, at shared holiday celebrations.',
        },
        {
          kind: 'stats',
          items: [
            {
              value: '20,000+',
              label: 'people at the Obi site',
              sub: 'employees and contractors combined',
            },
            {
              value: '>85%',
              label: 'of the workforce is Indonesian',
            },
            {
              value: '>50%',
              label: 'of direct employees from North Maluku',
              sub: 'a majority-local workforce',
            },
            {
              value: '6',
              label: 'values shared by every entity',
              sub: 'H.A.R.I.T.A',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'Harita Nickel is a family of companies — the mine under PT Trimegah Bangun Persada, RKEF smelters, HPAL refineries built with joint-venture partner **Lygend Resources**, a power plant — side by side on one island. Dedicated **interpreter teams** keep Indonesian and Chinese-speaking colleagues understanding each other on the job; the company calls it "collaboration among nations." Procedures differ between a smelter and a mine pit. The values do not.',
        },
        {
          kind: 'quote',
          text:
            'Being placed at Site Kawasi made me more independent, and connected me with people from many different regions.',
          by: 'Reysha Monica Baganu',
          role: 'Admin Industrial Relations — HR&GA, Harita Nickel',
        },
      ],
    },
    {
      id: 'your-first-roster',
      title: 'Your First Roster Starts Now',
      blocks: [
        {
          kind: 'p',
          text:
            'The careers page greets you with "**Join The Winning Team!**" — and winning teams are built one commitment at a time. Four moves for your first ten weeks:',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            '**Spell it.** Name all six values from the letters H-A-R-I-T-A without looking. You will be asked — in your checkpoint quiz, and on site.',
            '**Spot it.** Catch one real moment of a value in action this week — a complete handover log, a patient answer, shared credit — and tell the person you saw it.',
            '**Stretch it.** Pick the value hardest for you personally — admitting mistakes, speaking up — choose one behavior to practice, write it down, and tell your mentor.',
            '**Cross a line on the org chart.** Introduce yourself to someone from another department, region, or country. Satu Harita starts with satu conversation.',
          ],
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'Visi (vision)',
              def:
                '"To optimize the value of our resources to best contribute to shareholders, stakeholders, and the nation."',
            },
            {
              term: 'Misi (mission)',
              def:
                '"Sustainable excellence through continuous improvement of people and process."',
            },
            {
              term: 'Dari Obi, untuk Indonesia',
              def:
                '"From Obi, for Indonesia" — the slogan tying one island\'s daily work to the whole nation.',
            },
            {
              term: 'Satu Harita, Satu Cerita',
              def:
                '"One Harita, One Story" — the community motto that opens the olympiad and unites the site.',
            },
            {
              term: 'Abundance mentality',
              def:
                'The Teamwork mindset: there is enough credit for everyone, so share knowledge freely.',
            },
          ],
        },
      ],
    },
  ],
  keyTakeaways: [
    'Vision, word for word: "To optimize the value of our resources to best contribute to shareholders, stakeholders, and the nation." Mission: "Sustainable excellence through continuous improvement of people and process."',
    'The six values spell HARITA: Humility, Achievement Oriented, Respect for Every Individual, Integrity, Teamwork, Accountability — "Honesty" is not one of them; truthfulness lives inside Integrity.',
    'Values are behavior: listen first, deliver to standard, greet everyone with the same courtesy, keep records honest, share credit, own your outcomes.',
    'A reported mistake is a lesson; a hidden mistake is a hazard — and the Code of Ethics, Anti-Corruption Policy, and Whistleblowing System back you up.',
    '"Satu Harita, Satu Cerita": one motto for a 20,000-plus site workforce, over 85% Indonesian and majority North Maluku, working alongside international partners as one team.',
  ],
  topics: ['vision-mission', 'core-values'],
}
