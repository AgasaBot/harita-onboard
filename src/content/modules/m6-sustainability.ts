import type { Module } from '../types'

export const module: Module = {
  id: 'm6-sustainability',
  setId: 'set2',
  order: 3,
  title: 'Sustainability: Mining for the Future',
  subtitle:
    'Water, waste, carbon, neighbors — what we do, what critics say, and how we prove it',
  minutes: 12,
  heroIcon: '🌱',
  objectives: [
    'Explain who can revoke Harita\'s license to operate',
    'Describe dry stack tailings and the absolute DSTP ban',
    'Answer Kawasi water questions honestly, with both sides',
    'Recall the climate targets and the verification behind them',
  ],
  sections: [
    {
      id: 'license-to-operate',
      title: 'Our License to Operate',
      blocks: [
        {
          kind: 'p',
          text:
            'The nickel you help make ends up in cars sold as climate solutions — while headlines call Indonesian nickel "dirty": coal power, cleared forest, waste. Carmakers in Europe and North America increasingly refuse to buy without **proof** of responsible production. No proof, no customer.',
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Four ways to lose the license',
          text:
            'A mine holds more than a government permit. Neighbors can protest, regulators can sanction, buyers can walk away, investors can divest — any one of them can stop us as surely as a revoked permit. Keeping the license is daily work, and some of it is yours.',
        },
        {
          kind: 'p',
          text:
            '"Dari Obi, untuk Indonesia" — From Obi, for Indonesia — is the promise. The Group Sustainability Policy is the contract behind it, and four of its commitments will shape decisions you see on site.',
        },
        {
          kind: 'flipcards',
          items: [
            {
              front: 'Net conservation gain',
              frontSub: 'by 2043',
              back:
                'Within 20 years of the commitment, Harita\'s net effect on nature must be **positive** — the island measurably better off, ledger in the black.',
            },
            {
              front: 'No primary forest',
              frontSub: 'HCV first',
              back:
                'Primary forest is never cleared. Before any mining area or tailings facility opens in a high-risk zone, a **High Conservation Value (HCV)** assessment must be completed first.',
            },
            {
              front: 'FPIC',
              frontSub: 'Free, Prior and Informed Consent',
              back:
                'Where work touches customary land, heritage or livelihoods, communities must **genuinely agree first** — informed, in advance, free of pressure.',
            },
            {
              front: 'Water, managed',
              frontSub: 'integrated plan',
              back:
                'An **integrated water management plan** with comprehensive monitoring — the paper promise behind the hardest section on this page.',
            },
          ],
        },
      ],
    },
    {
      id: 'tailings-not-the-ocean',
      title: 'Tailings: Not the Dam, Not the Ocean',
      blocks: [
        {
          kind: 'p',
          text:
            'Every tonne of HPAL nickel leaves roughly **120 tonnes of tailings** behind, by The Washington Post\'s estimate. The industry\'s two old answers were wet dams, which can fail catastrophically, and a pipe into the deep sea. Harita built neither — it **unequivocally prohibits Deep Sea Tailings Placement (DSTP)**, consistent with Indonesia\'s 2021 decision not to permit it.',
        },
        {
          kind: 'figure',
          figure: 'dry-stack',
          caption:
            'Water pressed out, residue stacked over multiple containment layers — partly in mined-out pits, never in the sea.',
        },
        {
          kind: 'steps',
          items: [
            {
              icon: '🗜️',
              title: 'Press',
              text:
                'Filter presses squeeze the water out of the tailings slurry until what remains is dry enough to stack.',
            },
            {
              icon: '🧱',
              title: 'Stack',
              text:
                'The dry residue is stacked in engineered facilities — partly inside former mining pits, so disturbed land does double duty. This is the **first Dry Stack Tailings Facility in Indonesia**.',
            },
            {
              icon: '🛡️',
              title: 'Contain',
              text:
                'Multiple containment layers separate the stack from the soil and groundwater beneath it.',
            },
            {
              icon: '🔬',
              title: 'Verify',
              text:
                'Third-party toxicity tests (LC50/LD50 and sub-chronic) found the tailings non-toxic and non-reactive, and the facilities are being assessed against IRMA Chapters 4.1–4.2.',
            },
          ],
        },
        {
          kind: 'check',
          question:
            'A neighbor asks: "Don\'t nickel companies just pipe their waste into the sea?" What is true at Harita?',
          options: [
            'DSTP is used, but only far offshore in deep water',
            'DSTP was used until the dry stack opened, then stopped',
            'DSTP is unequivocally prohibited here — and Indonesia decided in 2021 not to permit it at all',
            'Tailings are barged to a licensed treatment site off the island',
          ],
          answer: 2,
          correct:
            'The ban is absolute, and the alternative is real: Indonesia\'s first Dry Stack Tailings Facility — residue pressed dry and stacked in engineered containment instead of the ocean.',
          incorrect:
            'No tailings go to the sea — ever. Harita unequivocally prohibits DSTP, in line with Indonesia\'s 2021 decision not to permit it, and stacks pressed-dry residue in Indonesia\'s first dry stack facility instead.',
        },
        {
          kind: 'callout',
          variant: 'didyouknow',
          title: 'Waste with a second career',
          text:
            'A 2024 project pulls **iron for pig iron production** out of the tailings, while slag and residue become construction materials, soil amendment and artificial reefs — work that made Harita the **first nickel company** to win the Green Innovation Award at the ACES Awards 2025.',
        },
        {
          kind: 'p',
          text:
            'Now the counterargument, because you will meet it. The Washington Post and Earthworks question whether dry stacking can hold long term on a seismically active, high-rainfall island, and reporting has questioned the facility\'s capacity. The company answers with engineering, continuous monitoring and independent assessment — the debate is live, and you should know it exists.',
        },
      ],
    },
    {
      id: 'the-water-question',
      title: 'Kawasi, Water, and the Land',
      blocks: [
        {
          kind: 'p',
          text:
            'On an island, every hard question becomes a water question eventually. Kawasi is where Harita has faced its most serious public scrutiny — and where a half-answer from you would do the most damage.',
        },
        {
          kind: 'table',
          headers: ['The scrutiny', 'The company\'s answer'],
          rows: [
            [
              '**2022:** The Guardian reports hexavalent chromium (**chromium-6**) in Kawasi\'s drinking-water spring.',
              'Harita said its 2013–2021 analyses showed the spring met government standards.',
            ],
            [
              '**2025:** The Gecko Project, OCCRP and Tempo, citing thousands of leaked internal documents, allege exceedances were known internally since **2012** while the water was publicly called safe.',
              'Harita disputes that framing; journalists reported the company declined detailed comment on the leaked documents themselves.',
            ],
            [
              'Some residents reported skin and stomach complaints (causation not established).',
              'Kawasi now shares the **same treated water source** as the worker camps; New Kawasi is piped from the **Akelamo River** through a company-run treatment plant; and a patented process developed with Lygend reduces chromium-6 formation inside HPAL.',
            ],
          ],
        },
        {
          kind: 'p',
          text:
            'None of that answer relies on trust alone. Effluent is tracked through **SPARING**, real-time monitoring wired into national regulatory systems; an independent water-management investigation involved Tempo and **ITB** (Bandung Institute of Technology); and chromium-6 runoff risk appears in the 2022, 2023 and 2024 sustainability reports — disclosed, not buried.',
        },
        {
          kind: 'check',
          question:
            'A neighbor asks: "So where does Kawasi actually get its drinking water now?" What is true?',
          options: [
            'The original spring, untreated — nothing has changed since 2022',
            'Treated water — the village shares the same source as the worker camps, and New Kawasi is piped from the Akelamo River',
            'Bottled water shipped in weekly from Ternate',
            'Each family collects rainwater; the company is not involved',
          ],
          answer: 1,
          correct:
            'And you can point to receipts: SPARING real-time effluent monitoring, the Tempo–ITB review, and chromium-6 risk disclosed in the published sustainability reports.',
          incorrect:
            'Kawasi today shares the same treated water source as the worker camps, and New Kawasi is piped from the Akelamo River via a company-run treatment facility — concrete changes made after the water reporting.',
        },
        {
          kind: 'callout',
          variant: 'important',
          title: 'If someone asks you about Kawasi',
          text:
            'Never wave the question away. Acknowledge the reporting, say what has changed and what is monitored today, and point to the published sustainability reports. **"I will check and come back to you"** beats a confident guess every time.',
        },
        { kind: 'h3', text: 'Growing the island back' },
        {
          kind: 'p',
          text:
            'Mining has disturbed about **400 hectares** of forest near Kawasi by the company\'s own estimate — a figure NGOs dispute as too modest. The repair work: an expanded Loji nursery, **mangroves** planted since 2021 starting in Soligi village, **coral** transplanted in Obi waters, and culturally important **sago** areas voluntarily set aside as conservation land.',
        },
        {
          kind: 'stats',
          items: [
            {
              value: '400,000',
              label: 'seedlings — Loji nursery capacity',
              sub: 'up from 160,000',
            },
            {
              value: '~60 ha/yr',
              label: 'reclamation target',
              sub: 'raised tenfold from ~6 ha',
            },
            {
              value: '23.7 ha',
              label: 'mangroves planted by early 2023',
              sub: '40,000+ seedlings',
            },
            {
              value: '5,739 ha',
              label: 'watershed managed or restored',
              sub: '607 ha verified for handover (2024)',
            },
          ],
        },
      ],
    },
    {
      id: 'standing-with-neighbors',
      title: 'Standing with Our Neighbors',
      blocks: [
        {
          kind: 'p',
          text:
            'Follow the money before the brochures: local suppliers on and around Obi do roughly **US$880,000 of business with Harita every month**. On top of that sits community development in **six pillars**, backed by dialogue, FPIC, and an open grievance and anonymous whistleblowing channel.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: '🏫',
              title: 'Education',
              text: 'Two schools built in New Kawasi, plus training and capacity-building programs.',
            },
            {
              icon: '🏥',
              title: 'Health',
              text:
                'The Kawasi auxiliary health center — built 2020, operational 2024 — staffed with a doctor, five nurses and three midwives alongside the district government.',
            },
            {
              icon: '🐟',
              title: 'Economy',
              text:
                'Livelihood programs for fishers and farmers, women-led cooperatives supplying food into company kitchens, and village businesses like Gemar Papeda.',
            },
            {
              icon: '🎭',
              title: 'Socio-cultural',
              text: 'Programs that respect and support local culture and community life on Obi.',
            },
            {
              icon: '🌊',
              title: 'Environment',
              text: 'Community-facing conservation: mangroves, coral restoration and watershed care.',
            },
            {
              icon: '🏗️',
              title: 'Infrastructure',
              text:
                'New Kawasi facilities: jetty, mosque, church, community hall, sports centre, commercial area and free 24-hour electricity.',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'Two names you will hear weekly: **SUTAN**, which supports Obi\'s fishing communities — the **nelayan** — and **PELITA**, vocational training whose graduates now operate heavy equipment on site. The company reports a social return on investment of **2.62** and a community satisfaction score of **89 out of 100**.',
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'The relocation debate',
          text:
            'Harita describes the move from old Kawasi to New Kawasi as government-led and strictly voluntary, aligned with IFC Performance Standard 5 and IRMA Chapter 2.4. Climate Rights International\'s March 2026 report documents residents who say consultation fell short. Both accounts are on the public record — carry them both.',
        },
        {
          kind: 'video',
          title: 'Program SUTAN untuk Nelayan Obi',
          desc:
            'Meet the fishermen SUTAN supports — Harita\'s best-known community livelihood program, in their own words.',
          url: 'https://www.youtube.com/results?search_query=Program+SUTAN+untuk+Nelayan+Obi',
          duration: '2:39',
          source: 'Harita Nickel — YouTube',
        },
      ],
    },
    {
      id: 'the-climate-path',
      title: 'The Climate Math',
      blocks: [
        {
          kind: 'p',
          text:
            'The paradox critics love: nickel for "clean" cars, made on an off-grid island running mainly on **captive coal power**. That is true today. The plan exists to make it stop being true: cut **absolute GHG emissions 30% by 2030** against a 2022 baseline, then reach **net zero by 2060**, aligned with Indonesia\'s national target — with decarbonization pathways studied alongside USAID and Climate Smart Ventures.',
        },
        {
          kind: 'stats',
          items: [
            { value: '−30%', label: 'absolute GHG by 2030', sub: 'vs. a 2022 baseline' },
            { value: '2060', label: 'net zero', sub: 'aligned with Indonesia\'s national target' },
            {
              value: '13.4 vs 68.4',
              label: 'tCO2 per tonne of nickel (2023)',
              sub: 'HPAL-route MHP vs. ferronickel',
            },
            {
              value: '~1.6M tCO2e',
              label: 'emissions avoided in 2024',
              sub: '~2.3M more in the first 9 months of 2025',
            },
          ],
        },
        {
          kind: 'list',
          items: [
            'Rooftop **solar**: a long-term plan for up to 300 MWp on Obi; the first 40 MWp phase, announced in 2024, was described in March 2026 as due to be commissioned soon',
            '**Waste-heat recovery**: a reported ~50 MW project capturing energy the HPAL plants already throw off',
            'Smaller levers that add up: **used cooking oil** as boiler fuel, coal-gas utilization, solar panels on employee housing',
            'An **ISO 50001-aligned** Energy Management System — sustainable-energy use up 29.8% versus 2023',
          ],
        },
        {
          kind: 'check',
          question:
            'A friend messages you: "Clean nickel? Your island runs on coal." What is the honest reply?',
          options: [
            'Wrong — Obi already runs mostly on solar power',
            'Coal is only a backup generator for storms',
            'The energy source makes no real difference to nickel\'s footprint',
            'True today — the complex runs mainly on captive coal, which is exactly what the −30%-by-2030 and net-zero-2060 targets are for',
          ],
          answer: 3,
          correct:
            'Honesty first, then facts: the HPAL route already runs at about 13.4 tCO2 per tonne of nickel versus roughly 68.4 for ferronickel, and solar, waste-heat recovery and biofuels are the next levers.',
          incorrect:
            'Never deny the coal — Obi is off-grid and runs mainly on captive coal today. The credible answer pairs that admission with the targets: −30% absolute GHG by 2030 (2022 baseline) and net zero by 2060.',
        },
      ],
    },
    {
      id: 'proving-it',
      title: 'Proving It',
      blocks: [
        {
          kind: 'p',
          text:
            'Anyone can print commitments; the difference is who you let check. Harita has published a sustainability report every year since FY2022 — prepared with reference to GRI standards and Indonesia\'s POJK rules — and then invited mining\'s hardest exam: **IRMA**, the Initiative for Responsible Mining Assurance.',
        },
        {
          kind: 'timeline',
          items: [
            {
              year: 'Oct 2024',
              title: 'First in Indonesia',
              text: 'Harita becomes the **first mine in Indonesia** to formally commit to an IRMA audit.',
            },
            {
              year: 'Apr 2025',
              title: 'First of its kind anywhere',
              text:
                'SCS Global Services runs a nine-day on-site assessment on Obi — the first IRMA audit anywhere of an integrated mining-and-processing site — followed by a document review from June to September.',
            },
            {
              year: 'Oct 2025',
              title: 'Draft report',
              text:
                'Relative strengths: grievance mechanisms, revenue transparency, emissions management. Corrective work: stakeholder engagement, workforce training, ESIA refinement.',
            },
            {
              year: '2025–26',
              title: 'Corrective Action Period',
              text:
                'Harita elects the optional period of up to 12 months — common among IRMA sites — to close gaps first. No final score has been published yet.',
            },
          ],
        },
        {
          kind: 'accordion',
          items: [
            {
              q: 'Has IRMA actually certified Harita?',
              a:
                'Not yet. The draft audit report arrived in October 2025, and corrective actions come before the final report. Claiming "IRMA certified" today would be wrong — say "first mine in Indonesia to undergo an IRMA audit".',
            },
            {
              q: 'What certifications does the company hold right now?',
              a:
                '**ISO 14001:2015** (environment) and **ISO 45001:2018** (health & safety) across the TBP, HPL and HJF units, plus **SMK3**, Indonesia\'s OHS certification from the Ministry of Manpower.',
            },
            {
              q: 'Is a PROPER Blue rating good?',
              a:
                'Blue means **compliance** — Green and Gold mean going beyond it. Subsidiaries GPS and TBP earned Blue in the 2024 cycle; the company aspires to Green, and some local activists have publicly contested even the Blue rating.',
            },
            {
              q: 'Where can I read the claims for myself?',
              a:
                'The annual sustainability reports, published since FY2022 with reference to GRI standards and POJK rules. The company is also preparing for the IFRS S1/S2 disclosure standards.',
            },
          ],
        },
        {
          kind: 'keyterms',
          items: [
            {
              term: 'Dry stack tailings',
              def: 'Tailings pressed to remove water, then stacked in engineered multi-layer containment — Harita\'s is the first in Indonesia.',
            },
            {
              term: 'DSTP',
              def: 'Deep Sea Tailings Placement — disposing of tailings into the ocean. Unequivocally prohibited at Harita; not permitted by Indonesia since 2021.',
            },
            {
              term: 'IRMA',
              def: 'Initiative for Responsible Mining Assurance — the independent audit widely seen as mining\'s most demanding standard.',
            },
            {
              term: 'SPARING',
              def: 'Real-time effluent monitoring system connected to national regulatory systems.',
            },
            {
              term: 'FPIC',
              def: 'Free, Prior and Informed Consent — communities must genuinely agree before projects affect their customary land, heritage or livelihoods.',
            },
          ],
        },
        {
          kind: 'p',
          text:
            'The honest scorecard, one last time. Harita\'s disclosure and verification go further than most Indonesian nickel peers, and dry stacking, the DSTP ban and community investment are substantive. But the water story raised a real credibility question, and the biggest promises — 300 MWp of solar, net conservation gain by 2043, net zero by 2060 — are still ahead. They get delivered, or not, through choices people like you make on shift.',
        },
      ],
    },
  ],
  keyTakeaways: [
    'Harita runs the first Dry Stack Tailings Facility in Indonesia — tailings pressed dry and stacked in engineered containment, partly in old pits — and unequivocally prohibits deep-sea tailings placement (DSTP).',
    'On Kawasi water, carry both sides: investigations allege chromium-6 was known internally since 2012; the company disputes that framing and points to treated Akelamo River water, SPARING real-time monitoring and an independent Tempo–ITB review.',
    'Climate targets: minus 30% absolute GHG by 2030 against a 2022 baseline and net zero by 2060 — starting honestly from a complex that still runs mainly on captive coal.',
    'Community development runs on six pillars, with SUTAN supporting Obi\'s fishing communities (nelayan) and PELITA training locals who now operate heavy equipment on site.',
    'Verification is the differentiator: first Indonesian mine to commit to an IRMA audit (October 2024), ISO 14001 and 45001, PROPER Blue, and public sustainability reports since FY2022.',
  ],
  topics: ['sustainability', 'esg-programs'],
}
