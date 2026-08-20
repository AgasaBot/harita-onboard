import type { Module } from '../types'

export const module: Module = {
  id: 'm7-safety-k3',
  setId: 'set3',
  order: 1,
  title: 'Safety First: Living the K3 Culture',
  subtitle:
    'Zero harm is not a slogan — it is how we look after each other, every shift, on land and at sea.',
  minutes: 13,
  heroIcon: '🦺',
  objectives: [
    'Name the three standards our safety system is audited against',
    'Read TRIFR and LTIR — and our honest trend',
    'Use the daily toolkit: JSA, permits, PPE, hazard cards',
    'Act correctly when the emergency alarm sounds',
  ],
  sections: [
    {
      id: 'everyone-goes-home',
      title: 'Everyone Goes Home',
      blocks: [
        {
          kind: 'p',
          text:
            'Your first shift at Site Obi happens in a classroom. Before you enter any operational area, you sit **Induksi Karyawan Baru** — new-employee safety induction — and it opens with one number: **zero**. Zero people harmed by work. Not low. Zero.',
        },
        {
          kind: 'p',
          text:
            'That standard reaches everyone who steps off the boat: in 2024 the OHS system covered **23,443 employees and 16,366 contractor workers** under the same policies. And we never grade our own homework — the whole system is **audited every year against three benchmarks**. Flip the cards to meet them, starting with the word you will hear before all others.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'K3',
              frontSub: 'The word you will hear every day',
              back:
                'Keselamatan dan Kesehatan Kerja — occupational health and safety. On this site it outranks production, schedules, deadlines. Everything.',
            },
            {
              front: 'SMKP Minerba',
              frontSub: 'The mining benchmark',
              back:
                'Indonesia\'s mandatory Mining Safety Management System for mineral and coal miners. It also requires a **KTT** (Kepala Teknik Tambang) — a Mine Technical Head personally accountable for mining safety.',
            },
            {
              front: 'SMK3',
              frontSub: 'The national benchmark',
              back:
                'Indonesia\'s occupational safety and health management system under Government Regulation 50/2012, certified by the Ministry of Manpower.',
            },
            {
              front: 'ISO 45001:2018',
              frontSub: 'The international benchmark',
              back:
                'The global standard for OHS management systems. PT Trimegah Bangun Persada earned it in **February 2023 from SGS**, a UKAS-accredited certifier — held across our TBP, HPL and HJF units.',
            },
          ],
        },
        {
          kind: 'quote',
          text: 'This certification is our commitment to carrying out sustainable practices.',
          by: 'Tonny Gultom',
          role: 'Director of Health, Safety and Environment, on the ISO 45001 certification',
        },
      ],
    },
    {
      id: 'numbers-we-do-not-hide',
      title: 'The Numbers We Do Not Hide',
      blocks: [
        {
          kind: 'p',
          text:
            'Every safety review on site orbits two numbers. **TRIFR** (Total Recordable Injury Frequency Rate) counts **all recordable injuries per one million work hours**. **LTIR** (Lost Time Injury Rate) counts only the injuries that keep someone from their next shift. Lower is better — and both are independently assured in our sustainability reporting.',
        },
        {
          kind: 'stats',
          items: [
            { value: '0', label: 'Work-related fatalities in 2024', sub: 'Employees and contractors' },
            { value: '2.29', label: 'Employee TRIFR in 2024', sub: 'Down 35% from 2023' },
            { value: '0.01', label: 'Employee LTIR in 2024', sub: 'Contractors: 0.00' },
            { value: '130.7M', label: 'Work hours in 2024', sub: '442 recordable injuries group-wide' },
          ],
        },
        {
          kind: 'table',
          headers: ['Metric (Group)', '2022', '2023', '2024'],
          rows: [
            ['TRIFR — employees (per 1M hours)', '2.77', '3.53', '**2.29**'],
            ['TRIFR — contractors', '5.15', '7.00', '**5.16**'],
            ['LTIR — employees', '0.00', '0.07', '**0.01**'],
            ['Fatalities — employees', '1', '2', '**0**'],
            ['Fatalities — contractors', '0', '0', '**0**'],
          ],
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'We are honest about the hard years',
          text:
            'The table hides nothing: we lost **one colleague in 2022 and two in 2023**. Behind each number is a person, a family, a lesson. The system was rebuilt around those lessons — a **Critical Safety Compliance Protocol (CSCP)**, a work-permit system for simultaneous operations, traffic-management plans, and independent benchmarking of our safety practices. Zero fatalities in 2024 is progress, not a finish line.',
        },
        {
          kind: 'check',
          question:
            'A technician cuts her hand, gets treated at the site clinic, and works her next shift as normal. Which safety number moves?',
          options: [
            'TRIFR only — it is recordable, but no work time was lost',
            'LTIR only — clinic treatment counts as lost time',
            'Both TRIFR and LTIR',
            'Neither, because she kept working',
          ],
          answer: 0,
          correct:
            'Exactly. TRIFR counts all recordable injuries per one million work hours; LTIR moves only when an injury keeps someone from their next shift. That is why TRIFR is always the larger, more sensitive number.',
          incorrect:
            'The injury is recordable, so it moves TRIFR — all recordable injuries per one million work hours. LTIR moves only when someone misses their next shift, which did not happen here.',
        },
        {
          kind: 'p',
          text:
            'Culture is drilled, not declared. In 2024, **14,646 employee participants** logged **85,099 hours** of OHS training, with 4,501 contractor participants adding 23,482 more. A **P2K3** safety committee, chaired by company leadership, meets at least monthly — and managers walk the inspections themselves.',
        },
      ],
    },
    {
      id: 'think-before-you-touch',
      title: 'Think Before You Touch',
      blocks: [
        {
          kind: 'p',
          text:
            'No job on Obi begins until someone has answered three questions: what could go wrong, how likely, how bad? Routine work runs through **IBPR/HIRADC** (hazard identification, risk assessment, determining controls); any non-routine job needs a **JSA** (Job Safety Analysis) first. Risk is scored **Probability × Frequency × Severity** on a 2–125 scale.',
        },
        {
          kind: 'figure',
          figure: 'k3-hierarchy',
          caption:
            'The higher the risk score, the higher up the pyramid your control must come from — PPE protects one person only, which is why it is the last resort, never the first answer.',
        },
        {
          kind: 'check',
          question:
            'A colleague waves you over: "Quick weld repair — other crews are working right beside us, and the permit takes too long. Help me out?" What happens next?',
          options: [
            'You help — a short two-person job is low risk',
            'You help, but put on extra PPE first',
            'You watch from a distance so there is a witness',
            'The job waits: non-routine work needs a JSA, and simultaneous operations need a permit to work',
          ],
          answer: 3,
          correct:
            'Right — no JSA, no permit, no start. Simultaneous operations are exactly why the work-permit system exists. Involve the supervisor; the paperwork takes minutes.',
          incorrect:
            'The job does not start. Non-routine work needs a **JSA**, and simultaneous operations need a **permit to work** — extra PPE is the weakest control on the pyramid, not a substitute. Offer to help once both are in place.',
        },
      ],
    },
    {
      id: 'your-daily-toolkit',
      title: 'Your Daily Toolkit',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              icon: '🗣️',
              title: 'Toolbox meetings & safety talks',
              text:
                'Short briefings before work starts: the task, what can go wrong, who does what. Information boards and relaxed "coffee morning" sessions keep the conversation running.',
            },
            {
              icon: '📋',
              title: 'Permit to Work',
              text:
                'High-risk and simultaneous operations need a formal permit before they begin — proof the hazards are controlled and everyone affected knows the job is happening.',
            },
            {
              icon: '🚨',
              title: 'Hazard report cards',
              text:
                '**Any worker can file one at any time — no rank required.** Report a hazard the same day you see it; that is how near-misses stay near-misses.',
            },
            {
              icon: '👀',
              title: 'Behavior-Based Safety',
              text:
                'Colleagues observe how work is really done and coach each other. Peer care, not policing — the goal is habits, not blame.',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'Your **APD (Alat Pelindung Diri — PPE)** is that last line of defense: helmet, safety shoes, hi-vis, glasses and gloves as standard, plus task extras — respirators near furnaces, chemical-resistant gear in the refinery, fall-arrest harnesses at height, life jackets at the jetty. A **third-party chemical-exposure study** even guided the PPE choices for the processing area. Driving on site takes its own license, the **SIMPER/KIMPER**, issued only after tests.',
        },
        {
          kind: 'check',
          question:
            'Walking to the mess, you spot a hydraulic hose weeping oil on a contractor crew\'s excavator. Not your machine, not your department. Your move?',
          options: [
            'Keep walking — contractor equipment is the contractor\'s problem',
            'Tell the crew so the machine is checked, then file a hazard report card the same day',
            'Note it down and raise it at next month\'s P2K3 meeting',
            'Tighten the fitting yourself so nobody is delayed',
          ],
          answer: 1,
          correct:
            'Yes. Hazard report cards are open to any worker, any time, no rank required — and contractors work under the same standards. Walking past a hazard is accepting it.',
          incorrect:
            'The card exists for exactly this moment: any worker can report a hazard at any time, no rank required, and contractors are bound by the same rules. Alert the crew, report it today — and never repair equipment that is not yours to touch.',
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'When in doubt, stop',
          text:
            'If a job cannot be done safely, you are expected to **stop, make the area safe and report it**. Pausing work over a genuine safety concern is always the right call here. Production can wait; people cannot be replaced.',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'IBPR / HIRADC',
              def: 'Hazard identification, risk assessment and determining controls — the risk thinking behind every routine job.',
            },
            {
              term: 'JSA',
              def: 'Job Safety Analysis — required before any non-routine task begins.',
            },
            {
              term: 'APD',
              def: 'Alat Pelindung Diri — your PPE. Non-negotiable in operational areas, checked before every shift.',
            },
            {
              term: 'SIMPER / KIMPER',
              def: 'The site driving permit, issued after tests. Mining supervisors additionally hold POP/POM/POU competency certificates.',
            },
            {
              term: 'P2K3',
              def: 'The joint safety committee, chaired by company leadership, meeting at least monthly.',
            },
          ],
        },
      ],
    },
    {
      id: 'when-the-alarm-sounds',
      title: 'When the Alarm Sounds',
      blocks: [
        {
          kind: 'p',
          text:
            '**27–29 July 2025**: for three days, Site Obi ran a large-scale emergency drill — fire, rescue, evacuation. Months earlier, on **27 March 2025**, earthquake and fire drills swept the Nirwana office area. On an island, readiness reaches the water too: oil-spill control, water-pollution response and tsunami scenarios sit beside fire and earthquake in the drill calendar. Your part in every one of them is the same four moves.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '🛑',
              title: 'Stop work',
              text: 'Make your task safe only if it takes seconds — switch off, set down, step away. Anything longer, leave it.',
            },
            {
              icon: '🚶',
              title: 'Move, hands empty',
              text: 'Belongings stay behind. Follow your evacuation route — the one you walked in induction — to your assembly point.',
            },
            {
              icon: '🙋',
              title: 'Report in',
              text: 'Be counted at the assembly point, so no one searches a building for a person who is already safe.',
            },
            {
              icon: '📻',
              title: 'Follow the ERT',
              text: 'They are trained for this. Never re-enter any area until it is officially declared safe.',
            },
          ],
        },
        {
          kind: 'check',
          question:
            'The alarm is real, not a drill. Halfway to the assembly point a friend turns back: "Thirty seconds — my laptop is right there." What do you tell him?',
          options: [
            'Be quick — thirty seconds will not matter',
            'Go with him so he is not alone',
            'Ask the ERT for permission first',
            'No. Belongings stay behind, and nobody re-enters until the area is declared safe',
          ],
          answer: 3,
          correct:
            'Exactly. Belongings stay, evacuation runs one way, and re-entry happens only when the ERT declares the area safe — not one second earlier.',
          incorrect:
            'Nobody goes back — not for a laptop, not for thirty seconds. Leave belongings, reach your assembly point, report in so you are accounted for, and re-enter only when the area is officially declared safe.',
        },
        {
          kind: 'p',
          text:
            'Behind every drill stands the **ERT — Emergency Response Team (Tim Tanggap Darurat)** — covering the site around the clock, with HSE officers and paramedics answering incident alerts. They train in basic firefighting, **LOTO** energy isolation and safe driving, and have deployed beyond Obi for flood relief in West Halmahera. When they rescue someone from height — **vertical rescue** — they follow four fixed steps, in this order.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '📢',
              title: 'Report',
              text: 'Raise the alarm with a clear location and situation.',
            },
            {
              icon: '🧰',
              title: 'Equipment readiness',
              text: 'The rescue team prepares the right gear for the job.',
            },
            {
              icon: '🚧',
              title: 'Secure the area',
              text: 'Stop the hazard from claiming a second victim.',
            },
            {
              icon: '🛟',
              title: 'Evacuate',
              text: 'Bring the casualty to safety and medical care.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'Drills that include the whole island',
          text:
            'Harita builds its Integrated Disaster Management framework with **Universitas Indonesia\'s Disaster Risk Reduction Center (DRRC)** — and drills involve villagers, local government officials and **TNI** (the Indonesian military) alongside employees. When preparedness improves, all of Obi gets safer.',
        },
        {
          kind: 'video',
          title: 'Latihan Tanggap Darurat Skala Besar untuk Kesiapsiagaan Bencana di Pulau Obi',
          desc:
            'Watch the large-scale emergency drill on Obi Island — fire, rescue and evacuation practiced the way we hope never to need them.',
          url: 'https://www.youtube.com/results?search_query=Latihan+Tanggap+Darurat+Skala+Besar+untuk+Kesiapsiagaan+Bencana+di+Pulau+Obi',
          duration: '2:59',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'fit-ready-celebrated',
      title: 'Fit, Ready, Celebrated',
      blocks: [
        {
          kind: 'accordion',
          items: [
            {
              q: 'What if I get sick or hurt on site?',
              a:
                'Company clinics operate on site — including the **KHNO Clinic** at PT HPL, whose medical laboratory joined an ISO 15189-based external quality program in 2024 — backed by ambulances, company doctors and paramedics. Serious cases are referred to **RSUD Obi and RSUD Labuha**.',
            },
            {
              q: 'Will my health be checked even if I feel fine?',
              a:
                'Yes. A mandatory annual **Medical Check-Up**, Fitness-for-Work checks, a drug and alcohol program and — since 2024 — **mental-health screening**. The occupational health program stands on four pillars: promotive, preventive, curative, rehabilitative.',
            },
            {
              q: 'Do contractors and guests follow the same safety rules?',
              a:
                'The same policies bind everyone — 16,366 non-employee workers were covered by the OHS system in 2024, and guests and contractors receive safety induction before entering operational areas, just like you did.',
            },
            {
              q: 'What is Bulan K3?',
              a:
                'Every year from **12 January to 12 February**, Site Obi joins Indonesia\'s national K3 month with a PPE-donning race, a first-aid competition, a safety-talk contest and the **"Ranking 1"** knockout safety quiz — all chasing the **"3 Nihil"**: zero work accidents, zero K3-norm violations, zero K3 enforcement actions.',
            },
            {
              q: 'Is there really a pocket-sized safety book?',
              a:
                'Yes — business unit PT Megah Surya Pertiwi distributed **"13 Major Hazards"** to all its employees: a field guide for mapping risks that fits in a coverall pocket.',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'The work gets noticed: **Good Mining Practice Awards 2024** from the Ministry of Energy and Mineral Resources, including a "Prestasi Pratama" award, and an OHS award to HPAL from the Governor of North Maluku. Awards are nice. The real prize is everyone home safe.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'K3 (Keselamatan dan Kesehatan Kerja) comes before production: the zero-harm goal covers employees and contractors alike.',
    'Our OHS system is audited every year against SMKP Minerba, SMK3 and ISO 45001 — with ISO 45001:2018 certified by SGS since February 2023.',
    'In 2024: zero fatalities and employee TRIFR (recordable injuries per million work hours) down 35% to 2.29 — after losing one colleague in 2022 and two in 2023. We do not hide that.',
    'No JSA or permit, no start — and any worker can file a hazard report card or stop an unsafe job, no rank required.',
    'When the alarm sounds: stop, leave belongings, reach your assembly point, report in, follow the ERT — whose vertical-rescue sequence is Report, Equipment readiness, Secure the area, Evacuate.',
  ],
  topics: ['safety-k3', 'emergency'],
}
