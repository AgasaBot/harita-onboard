import type { Module } from '../types'

export const module: Module = {
  id: 'm9-life-growth',
  setId: 'set3',
  order: 3,
  title: 'Life & Growth on Obi',
  subtitle:
    'The roster, the camp, the calendar — and every way Harita grows you while you are here',
  minutes: 12,
  heroIcon: '🌱',
  objectives: [
    'Describe the 10:2 roster and the three-leg journey to Kawasi.',
    'Navigate camp facilities, health services, and the site events calendar.',
    'Identify growth paths: MT program, training, languages, internal mobility.',
    'Match PELITA, Harita Mengajar, and Harita Gemilang to their missions.',
  ],
  sections: [
    {
      id: 'three-legs-to-kawasi',
      title: 'Three Legs to Kawasi',
      blocks: [
        {
          kind: 'p',
          text:
            'Obi Island has **no public airport**. So every hitch — including your first — starts at a Jakarta check-in counter, with three legs of travel between you and Site Kawasi.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '✈️',
              title: 'Jakarta → Ternate',
              text: 'About **3.5 hours** in the air to Sultan Babullah Airport in North Maluku.',
            },
            {
              icon: '🛩️',
              title: 'Ternate → Labuha',
              text: 'An ATR turboprop hop of about **50 minutes** to Oesman Sadik Airport on Bacan Island.',
            },
            {
              icon: '🚤',
              title: 'Labuha → Kawasi',
              text:
                'A speedboat crossing of **3 to 4 hours** to Obi\'s west coast, where the mine, smelters, and HPAL refinery all sit. Sea conditions can add delays — leave slack.',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'Press visitors clock the trip at about **17 hours** door to door. Then the boat slows, the Kawasi jetty slides into view, and someone on deck says it first: **Selamat datang, Anak Tambang** — welcome, "child of the mine." The more than 20,000 people who run this operation, contractors included, all answer to that name. From today, so do you.',
        },
        {
          kind: 'figure',
          figure: 'roster-cycle',
          caption:
            'Ten weeks at Kawasi, two at home — round-trip travel to your point of hire (POH) paid by the company.',
        },
        {
          kind: 'check',
          question:
            'Your first hitch begins on a Monday. When do you next sleep in your own bed — and who books the travel?',
          options: [
            'After 4 weeks, at your own expense',
            'After 10 weeks — company-paid round trip to your point of hire',
            'After 6 months, company-paid as far as Ternate',
            'After 2 weeks, at your own expense',
          ],
          answer: 1,
          correct:
            'The standard Obi roster is 10 weeks on-site, then 2 weeks off — and the company covers round-trip travel to your point of hire (POH).',
          incorrect:
            'The Obi standard is the 10:2 roster: 10 weeks on-site, 2 weeks off, with the round trip to your point of hire (POH) on the company — the full route, never part-way.',
        },
      ],
    },
    {
      id: 'camp-covered',
      title: 'The Camp Has You Covered',
      blocks: [
        {
          kind: 'p',
          text:
            'First shift done, you discover the deal Kawasi quietly makes: almost everything daily life needs is already here, already paid for. JobStreet reviewers rate the company **4.5 out of 5** and call the site "aman, nyaman dan kekeluargaan yang tinggi" — safe, comfortable, strongly family-like.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: '🛏️',
              title: 'Mess & meals',
              text:
                'Air-conditioned living quarters with laundry service and **three free buffet meals a day**. Part of the catering comes from **KSU Annisa Jaya**, a Kawasi women\'s cooperative that began as a Ramadan takjil stall.',
            },
            {
              icon: '🛒',
              title: 'HOP Mart & Nyala Cafe',
              text:
                'An on-site minimarket and café run with local women\'s groups — company media rates the shopping "comparable to big cities." Snacks, essentials, and proper coffee without leaving site.',
            },
            {
              icon: '🏋️',
              title: 'Activity center',
              text:
                'A multi-storey hub: **cinema, gym, swimming pool, billiards, karaoke, badminton, table tennis, barbershop, library, and a PlayStation corner** — plus organized yoga, Zumba, e-sports, and movie nights.',
            },
            {
              icon: '🏥',
              title: 'Health on site',
              text:
                'Company clinics — the KHNO Clinic\'s laboratory is quality-assessed to **ISO 15189** — plus ambulances, doctors, and paramedics. Every employee gets a mandatory annual **Medical Check-Up (MCU)**; mental-health screening started in 2024.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Bring a Telkomsel SIM',
          text:
            '**Telkomsel is the only mobile network on Obi Island** — eight base stations serve everyone. Sort your SIM before you travel; reviewers name connectivity the site\'s biggest everyday gripe.',
        },
        {
          kind: 'video',
          title: 'Cerita Chef-nya Anak Tambang di Site Obi',
          desc:
            'Meet the chefs behind those three daily buffet meals — the kitchens that feed the whole Anak Tambang family.',
          url: 'https://www.youtube.com/results?search_query=Cerita+Chef-nya+Anak+Tambang+di+Site+Obi',
          duration: '3:04',
          source: 'Harita Nickel — YouTube',
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'Anak Tambang',
              def: '"Child of the mine" — the family name everyone on site shares.',
            },
            {
              term: 'POH (Point of Hire)',
              def: 'Your home base city; the company pays round-trip travel between it and site.',
            },
            { term: 'Mess', def: 'The air-conditioned living quarters, laundry service included.' },
            { term: 'MCU', def: 'Medical Check-Up — the mandatory annual health examination.' },
            {
              term: 'Induksi Karyawan Baru',
              def: 'New Employee Induction — the safety training required before entering any operational area.',
            },
          ],
        },
      ],
    },
    {
      id: 'one-year-one-story',
      title: 'One Year, One Story',
      blocks: [
        {
          kind: 'p',
          text:
            'Ten weeks could feel long — so the site calendar refuses to let it. Safety month, holy days, carnivals, and a full company olympiad turn thousands of coworkers into one crowd.',
        },
        {
          kind: 'timeline',
          items: [
            {
              year: 'Jan–Feb',
              title: 'Bulan K3 Nasional',
              text:
                'National K3 Month (12 January – 12 February): past editions ran a **PPE-donning race**, first-aid and safety-talk contests, the "Ranking 1" safety quiz, K3 photo and video competitions, and health walks.',
            },
            {
              year: 'Ramadan',
              title: 'Fasting far from home, never alone',
              text:
                'On a 10:2 roster you will likely spend a Ramadan or Lebaran on site at some point. The site family breaks fast and celebrates together.',
            },
            {
              year: 'Festive days',
              title: 'Carnival Day & Extra Miles Day',
              text:
                '**Carnival Day** brings parade-style, dress-up festivity to site; **Extra Miles Day** is its operational-awareness twin — celebration and focus, side by side.',
            },
            {
              year: 'Olympiad',
              title: 'Olimpiade Harita Nickel',
              text:
                'The annual company sports olympiad. The 2023 opening carried the theme **"Satu Harita, Satu Cerita"** — One Harita, One Story.',
            },
            {
              year: 'All year',
              title: 'Saruma, tournaments, movie nights',
              text:
                'The **Youth Forum & Harita Saruma** gives young employees room to grow, while the activity center runs badminton and e-sports tournaments — and the **Obi Fishing Tournament**.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'Culture with a trophy',
          text:
            'The internal **"Satu Harita"** employee-relations campaign won an **Indonesia DEI & ESG Award in 2024**. That one-family feeling is a designed, sustained program — never an accident.',
        },
      ],
    },
    {
      id: 'growing-your-career',
      title: 'Growing Your Career',
      blocks: [
        {
          kind: 'p',
          text:
            'Many of the engineers running the plants arrived through the **Management Trainee (MT) program**: S1 fresh graduates in Chemical Engineering, Chemistry, Engineering Physics, Metallurgical Engineering, or Mechanical Engineering, recruited via university career centers with a **minimum GPA of 3.00** — then placed straight onto Obi, on the same 10:2 roster as everyone.',
        },
        {
          kind: 'stats',
          items: [
            {
              value: '14,646',
              label: 'Employee participants in OHS training',
              sub: 'In 2024 alone',
            },
            { value: '85,099', label: 'Training hours logged', sub: 'Health & safety, 2024' },
            {
              value: '76',
              label: 'Open positions at research time',
              sub: 'Across Site Kawasi and Jakarta',
            },
            { value: '3.00', label: 'Minimum GPA for MT applicants', sub: 'S1 fresh graduates' },
          ],
        },
        {
          kind: 'p',
          text:
            'The site also runs in two languages. Indonesian staff work beside colleagues from partner **Lygend Resources** — "collaboration among nations," in company words — so Harita hires **Mandarin-speaking coordinators** and a dedicated team of **interpreters** who bridge the two languages every day. Every language you speak here is career currency.',
        },
        {
          kind: 'check',
          question:
            'A commissioning briefing keeps stalling between Indonesian- and Chinese-speaking engineers. Who is on site specifically to bridge that gap?',
          options: [
            'A dedicated team of interpreters',
            'The government liaison office',
            'An external translation agency on call from Jakarta',
            'Each department\'s admin staff',
          ],
          answer: 0,
          correct:
            'A dedicated interpreter team works on site every day, because Harita and partner Lygend Resources run the operation together. That is exactly why language skills are a genuine career asset here.',
          incorrect:
            'The bridge is in-house: Harita employs a dedicated team of interpreters, plus Mandarin-speaking coordinators, because the operation runs jointly with partner Lygend Resources.',
        },
        {
          kind: 'quote',
          text:
            'I have been working at Harita Group for six years now. Beyond the daily work, I am truly grateful — there are so many self-development activities run by Harita Group.',
          by: 'Witri Iskandar',
          role: 'Mechanical Maintenance Crew — Power Plant',
        },
      ],
    },
    {
      id: 'growing-obi',
      title: 'Growing Obi While You Grow',
      blocks: [
        {
          kind: 'p',
          text:
            'Watch the loop run: a Kawasi student wins a scholarship, a village neighbor certifies as an operator, an employee spends a Saturday teaching. Three programs drive it — flip each card.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Program Vokasi PELITA',
              frontSub: 'The operator pipeline',
              back:
                'Vocational training running since **2024** that turns Obi youth into **certified heavy-equipment operators**. Batch IV (February 2026) trained 40 young people; graduates are absorbed into the workforce as mine mechanics.',
            },
            {
              front: 'Harita Mengajar',
              frontSub: 'Employees who teach',
              back:
                'Employees volunteer to **teach in local schools**, and the company backs them: monthly incentives for **62 honorary teachers**, school renovations, and apprenticeships at UNKHAIR Ternate and UPN Veteran Yogyakarta.',
            },
            {
              front: 'Beasiswa Harita Gemilang',
              frontSub: 'The scholarship',
              back:
                'Diploma and bachelor scholarships for Obi Island students — **100 recipients in 2025**, up from an earlier cohort of 60. Selection weighs academics, family economic condition, and commitment to return to the region.',
            },
          ],
        },
        {
          kind: 'check',
          question:
            'A neighbor\'s son in Kawasi wants to operate excavators for a living. Which program was built for him?',
          options: [
            'Beasiswa Harita Gemilang',
            'Harita Mengajar',
            'Program Vokasi PELITA',
            'The Management Trainee program',
          ],
          answer: 2,
          correct:
            'PELITA trains Obi youth into certified heavy-equipment operators — Batch IV alone trained 40 — and graduates step into jobs like mine mechanic. Gemilang is the scholarship; Mengajar is volunteer teaching.',
          incorrect:
            'For heavy equipment, the fit is **Program Vokasi PELITA** — vocational training since 2024 that certifies Obi youth as operators. Gemilang funds students; Mengajar sends employees to teach.',
        },
        {
          kind: 'callout',
          variant: 'story',
          title: 'From the training ground to the toolbox',
          text:
            'By April 2026, media reports followed PELITA graduates stepping straight into jobs as **mine mechanics** at Harita Nickel. Some of the newest Anak Tambang were, a year earlier, village youth watching the operation from across the bay.',
        },
      ],
    },
    {
      id: 'your-first-90-days',
      title: 'Your First 90 Days',
      blocks: [
        {
          kind: 'p',
          text:
            'Ninety days is roughly your first roster plus your first break. The questions every new Anak Tambang actually asks — tap to open.',
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'What should I pack?',
              a:
                'Pack light. The mess has laundry service, HOP Mart covers essentials, and meals are provided — so focus on your Telkomsel SIM, personal medicines, and something for the activity center (gym kit, badminton racket). PPE is covered in induction.',
            },
            {
              q: 'What happens in my first week?',
              a:
                'Two non-negotiables: **Induksi Karyawan Baru**, the mandatory safety induction, and your **MCU** medical check, which the clinic schedules. Expect classroom time after that too — one local hire describes about **three months** of initial training and certification.',
            },
            {
              q: 'Is there phone signal?',
              a:
                'Yes — but **Telkomsel only**, on eight base stations serving the whole island. Set expectations with family before you fly; video calls will not always cooperate.',
            },
            {
              q: 'When is my first leave?',
              a:
                'After your first 10 weeks on-site you get 2 weeks off, with the round trip to your point of hire booked and paid by the company. Leave slack for sea conditions on the speedboat leg.',
            },
            {
              q: 'Do I need much money on site?',
              a:
                'Very little. Meals come free three times a day, housing and laundry are covered, and the main temptations are HOP Mart and Nyala Cafe. On JobStreet, 97% rate the salary high or average.',
            },
            {
              q: 'What if I get sick?',
              a:
                'Start at the site clinics — doctors, paramedics, and ambulances are on site, and the KHNO Clinic\'s laboratory is quality-assessed to ISO 15189. Serious cases are referred to RSUD Obi or RSUD Labuha.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'Induction is the gate',
          text:
            'Nobody — employee, guest, or contractor — enters an operational area before completing safety induction. K3 is the stated foremost priority, with a zero-harm goal, and in 2024 the site recorded **zero work-related fatalities**. Keep it that way.',
        },
        {
          kind: 'p',
          text:
            'Ninety days from now the speedboat will feel routine, the mess staff will know your plate, and someone newer than you will ask where the badminton court is. That is when the phrase stops being a slogan. Selamat datang, Anak Tambang — welcome home.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'The Obi roster is 10 weeks on-site / 2 weeks off, company-paid to your point of hire; Jakarta to Kawasi runs flight, ATR, then speedboat — about 17 hours in all.',
    'Camp covers daily life: air-conditioned mess, three free buffet meals, HOP Mart and Nyala Cafe, a multi-storey activity center, clinics, and a mandatory annual MCU.',
    'Telkomsel is the island\'s only mobile network — set expectations with family before you fly.',
    'Growth runs through the MT program (S1 engineering, GPA ≥ 3.00), heavy training investment, and interpreter-bridged work with partner Lygend Resources.',
    'PELITA certifies Obi youth as heavy-equipment operators, Harita Mengajar sends employees to teach, and Harita Gemilang funded 100 scholarships in 2025.',
  ],
  topics: ['site-life', 'growth-development', 'people-programs'],
}
