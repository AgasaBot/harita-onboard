// Personas, roles, skill matrices, training catalog and HR cohort seed data.

export type RoleId = 'process-engineer' | 'hse-officer' | 'mine-engineer' | 'community-relations'

export interface SkillDef {
  id: string
  name: string
  category: 'Technical' | 'Safety' | 'People' | 'Compliance'
  required: number // level 1-5 required for the role
  current: number // level the new hire starts with (assessment)
}

export interface RoleInfo {
  id: RoleId
  title: string
  department: string
  summary: string
  skills: SkillDef[]
}

export type CatalogKind = 'training' | 'certification' | 'event' | 'video-series' | 'mentoring'

export interface CatalogItem {
  id: string
  kind: CatalogKind
  title: string
  desc: string
  duration: string
  where: string
  when?: string
  roles: RoleId[] | 'all'
  skills?: string[] // skill ids this item develops
  mandatory?: boolean
  tag?: string
}

// ---------------------------------------------------------------------------
// Roles & skill matrices
// ---------------------------------------------------------------------------

export const ROLES: Record<RoleId, RoleInfo> = {
  'process-engineer': {
    id: 'process-engineer',
    title: 'Process Engineer — HPAL Plant',
    department: 'Processing',
    summary:
      'Runs and improves the High-Pressure Acid Leach circuit that turns limonite ore into MHP — the raw material of EV batteries.',
    skills: [
      { id: 'hpal-fund', name: 'HPAL Process Fundamentals', category: 'Technical', required: 4, current: 2 },
      { id: 'dcs-ops', name: 'DCS / Control Room Operations', category: 'Technical', required: 3, current: 1 },
      { id: 'met-account', name: 'Metallurgical Accounting', category: 'Technical', required: 3, current: 2 },
      { id: 'pressure-safety', name: 'Pressure Vessel & Acid Safety', category: 'Safety', required: 4, current: 1 },
      { id: 'ptw', name: 'Permit to Work (PTW) System', category: 'Safety', required: 4, current: 1 },
      { id: 'k3-basic', name: 'K3 Foundations (SMKP)', category: 'Safety', required: 3, current: 2 },
      { id: 'cross-team', name: 'Cross-cultural Teamwork', category: 'People', required: 3, current: 2 },
      { id: 'reporting', name: 'Technical Reporting', category: 'Compliance', required: 3, current: 2 },
    ],
  },
  'hse-officer': {
    id: 'hse-officer',
    title: 'HSE Officer — Site Kawasi',
    department: 'Occupational Health & Safety',
    summary:
      'Keeps 26,000+ people safe: hazard identification, inspections, safety campaigns and emergency readiness across the Obi site.',
    skills: [
      { id: 'hiradc', name: 'HIRADC / Hazard Identification', category: 'Safety', required: 4, current: 2 },
      { id: 'smkp', name: 'SMKP Minerba Framework', category: 'Compliance', required: 4, current: 2 },
      { id: 'incident-inv', name: 'Incident Investigation', category: 'Safety', required: 3, current: 1 },
      { id: 'emergency-mgmt', name: 'Emergency Response Management', category: 'Safety', required: 4, current: 2 },
      { id: 'bbs', name: 'Behavior-Based Safety Coaching', category: 'People', required: 3, current: 1 },
      { id: 'k3-campaign', name: 'Safety Campaigns & Training Delivery', category: 'People', required: 3, current: 2 },
      { id: 'audit', name: 'Safety Audit & Inspection', category: 'Compliance', required: 3, current: 1 },
      { id: 'reporting-hse', name: 'HSE Data & Reporting', category: 'Compliance', required: 3, current: 2 },
    ],
  },
  'mine-engineer': {
    id: 'mine-engineer',
    title: 'Mine Planning Engineer',
    department: 'Mining',
    summary: 'Designs safe, efficient and progressively-rehabilitated mining sequences for saprolite and limonite ore.',
    skills: [
      { id: 'mine-plan', name: 'Short-term Mine Planning', category: 'Technical', required: 4, current: 2 },
      { id: 'grade-control', name: 'Grade Control & Ore Blending', category: 'Technical', required: 3, current: 2 },
      { id: 'geotech', name: 'Geotechnical Awareness', category: 'Safety', required: 3, current: 1 },
      { id: 'rehab', name: 'Progressive Rehabilitation', category: 'Compliance', required: 3, current: 1 },
      { id: 'k3-basic', name: 'K3 Foundations (SMKP)', category: 'Safety', required: 3, current: 2 },
      { id: 'survey-data', name: 'Survey & Pit Data Systems', category: 'Technical', required: 3, current: 2 },
    ],
  },
  'community-relations': {
    id: 'community-relations',
    title: 'Community Relations Officer',
    department: 'External Relations',
    summary:
      'Builds trust with Kawasi and Obi communities: social programs, local hiring pipelines and grievance response.',
    skills: [
      { id: 'stakeholder', name: 'Stakeholder Mapping & Engagement', category: 'People', required: 4, current: 2 },
      { id: 'social-program', name: 'Social Program Design (PPM)', category: 'Technical', required: 3, current: 2 },
      { id: 'grievance', name: 'Grievance Mechanism Handling', category: 'Compliance', required: 3, current: 1 },
      { id: 'local-culture', name: 'Obi Culture & Local Wisdom', category: 'People', required: 3, current: 2 },
      { id: 'comms', name: 'Public Communication', category: 'People', required: 3, current: 2 },
      { id: 'k3-basic', name: 'K3 Foundations (SMKP)', category: 'Safety', required: 2, current: 1 },
    ],
  },
}

// ---------------------------------------------------------------------------
// Training, events & learning catalog (role-tagged)
// ---------------------------------------------------------------------------

export const CATALOG: CatalogItem[] = [
  // Mandatory / all
  {
    id: 'k3-induction',
    kind: 'certification',
    title: 'Site Obi K3 Safety Induction',
    desc: 'Mandatory before first site entry: golden rules, PPE, permit systems, emergency muster points and site hazards.',
    duration: '1 day',
    where: 'Site Kawasi — Training Center',
    when: 'Every Monday',
    roles: 'all',
    skills: ['k3-basic', 'smkp'],
    mandatory: true,
    tag: 'Mandatory',
  },
  {
    id: 'leksikonikel',
    kind: 'video-series',
    title: 'Leksikonikel — Nickel from A to Z',
    desc: "Harita's own bite-size video series decoding nickel industry terms, from laterite to precursor.",
    duration: 'Self-paced',
    where: 'Harita Nickel YouTube',
    roles: 'all',
    tag: 'Self-paced',
  },
  {
    id: 'bulan-k3',
    kind: 'event',
    title: 'Bulan K3 Nasional — Safety Month',
    desc: 'National OHS month: safety competitions, emergency drills, inspections and awards across every department.',
    duration: '4 weeks',
    where: 'Site-wide',
    when: 'January — February 2027',
    roles: 'all',
    tag: 'Event',
  },
  {
    id: 'olimpiade',
    kind: 'event',
    title: 'Olimpiade Harita Nickel',
    desc: '"Satu Harita, Satu Cerita" — the annual inter-department sports & arts olympiad at Site Obi.',
    duration: '2 weeks',
    where: 'Site Kawasi sports complex',
    when: 'October 2026',
    roles: 'all',
    tag: 'Event',
  },
  {
    id: 'carnaval',
    kind: 'event',
    title: 'TBP Carnaval Day & 17an Festival',
    desc: 'Independence-day carnival with costume parades — where Obi community and Harita employees celebrate together.',
    duration: '1 day',
    where: 'Kawasi, Obi Island',
    when: 'August 2027',
    roles: 'all',
    tag: 'Event',
  },
  {
    id: 'first-aid',
    kind: 'certification',
    title: 'Basic First Aid (P3K) Certification',
    desc: 'Hands-on first-responder skills with the site Emergency Response Team, certified refresher every 2 years.',
    duration: '2 days',
    where: 'Site Kawasi — ERT Hall',
    roles: 'all',
    skills: ['emergency-mgmt'],
    tag: 'Certification',
  },
  {
    id: 'bahasa-mandarin',
    kind: 'training',
    title: 'Workplace Mandarin Basics',
    desc: 'Practical Mandarin for daily coordination with joint-venture colleagues — taught by the Site Obi interpreter team.',
    duration: '8 weeks, 2h/week',
    where: 'Online + Site classroom',
    roles: ['process-engineer', 'mine-engineer', 'hse-officer'],
    skills: ['cross-team'],
    tag: 'Language',
  },

  // Process engineer
  {
    id: 'hpal-familiar',
    kind: 'training',
    title: 'HPAL Plant Familiarization Walkdown',
    desc: 'Guided walkdown of the autoclave, CCD and neutralization circuits with senior operators — from ore slurry to MHP.',
    duration: '3 days',
    where: 'HPL Plant, Site Kawasi',
    roles: ['process-engineer'],
    skills: ['hpal-fund'],
    mandatory: true,
    tag: 'Mandatory',
  },
  {
    id: 'ptw-cert',
    kind: 'certification',
    title: 'Permit to Work (PTW) Authorization',
    desc: 'Certification to request and receive work permits: hot work, confined space, working at height, energy isolation.',
    duration: '2 days + exam',
    where: 'Training Center',
    roles: ['process-engineer', 'mine-engineer'],
    skills: ['ptw', 'pressure-safety'],
    mandatory: true,
    tag: 'Mandatory',
  },
  {
    id: 'dcs-sim',
    kind: 'training',
    title: 'DCS Simulator: Autoclave Start-up & Upsets',
    desc: 'Simulator hours on autoclave start-up, acid ratio control and upset response before touching the real DCS.',
    duration: '1 week',
    where: 'HPL Control Room Simulator',
    roles: ['process-engineer'],
    skills: ['dcs-ops'],
    tag: 'Technical',
  },
  {
    id: 'met-balance',
    kind: 'training',
    title: 'Metallurgical Accounting & Mass Balance',
    desc: 'Nickel/cobalt recovery tracking, sampling theory and the daily metallurgical balance workflow.',
    duration: '3 days',
    where: 'Online + plant lab',
    roles: ['process-engineer'],
    skills: ['met-account'],
    tag: 'Technical',
  },

  // HSE
  {
    id: 'hiradc-workshop',
    kind: 'training',
    title: 'HIRADC Workshop: Hazard to Control',
    desc: 'Field practice writing hazard identification and risk assessments for live jobs at the mine and plant.',
    duration: '3 days',
    where: 'Site Kawasi',
    roles: ['hse-officer', 'mine-engineer'],
    skills: ['hiradc'],
    mandatory: true,
    tag: 'Mandatory',
  },
  {
    id: 'smkp-course',
    kind: 'certification',
    title: 'SMKP Minerba Implementation Course',
    desc: "Indonesia's mining safety management system: elements, audits and your role in certification.",
    duration: '4 days',
    where: 'Ternate / Online',
    roles: ['hse-officer'],
    skills: ['smkp', 'audit'],
    tag: 'Certification',
  },
  {
    id: 'ert-joint',
    kind: 'training',
    title: 'Joint Emergency Drill with Tim Field Fire',
    desc: 'Large-scale emergency simulation with the site fire & rescue team — land and sea scenarios.',
    duration: '2 days',
    where: 'Site-wide',
    when: 'Quarterly',
    roles: ['hse-officer'],
    skills: ['emergency-mgmt'],
    tag: 'Drill',
  },
  {
    id: 'bbs-coach',
    kind: 'training',
    title: 'Behavior-Based Safety Coaching Lab',
    desc: 'Coaching conversations that change behavior: observation, feedback and the psychology of safe habits.',
    duration: '2 days',
    where: 'Training Center',
    roles: ['hse-officer'],
    skills: ['bbs', 'k3-campaign'],
    tag: 'People',
  },

  // Growth / people
  {
    id: 'pelita-mentor',
    kind: 'mentoring',
    title: 'PELITA Program — Volunteer Mentor',
    desc: 'Mentor Obi youth in the PELITA vocational program (heavy equipment, electrical, hospitality) as a certified buddy.',
    duration: '1 batch (3 months)',
    where: 'Kawasi Community Training Center',
    roles: 'all',
    tag: 'Volunteer',
  },
  {
    id: 'saruma-forum',
    kind: 'event',
    title: 'Harita Saruma Youth Forum',
    desc: 'The youth forum where young Harita people and Obi students co-design ideas for the island\'s future.',
    duration: '2 days',
    where: 'Labuha, South Halmahera',
    when: 'November 2026',
    roles: 'all',
    tag: 'Event',
  },
  {
    id: 'english-club',
    kind: 'training',
    title: 'Harita English Club',
    desc: 'Weekly conversation club with rotating industry topics — present your department in English.',
    duration: 'Weekly, 1.5h',
    where: 'Site Kawasi & Jakarta',
    roles: 'all',
    tag: 'Language',
  },
  {
    id: 'lead-frontline',
    kind: 'training',
    title: 'Frontline Leadership Essentials',
    desc: 'For future supervisors: planning shifts, giving feedback, and leading toolbox talks that people remember.',
    duration: '4 days',
    where: 'Training Center',
    roles: ['process-engineer', 'hse-officer', 'mine-engineer'],
    tag: 'Leadership',
  },
]

// ---------------------------------------------------------------------------
// HR dashboard cohort (seeded mock new hires; live personas merge on top)
// ---------------------------------------------------------------------------

export interface CohortRow {
  id: string
  name: string
  roleTitle: string
  department: string
  site: string
  startDate: string
  modulesDone: number // of 9
  setsPassed: number // of 3
  avgScore: number | null
  lastActive: string
  status: 'on-track' | 'ahead' | 'at-risk' | 'not-started'
  avatarHue: number
}

export const SEED_COHORT: CohortRow[] = [
  { id: 'c1', name: 'Andi Firmansyah', roleTitle: 'Mine Planning Engineer', department: 'Mining', site: 'Site Kawasi', startDate: '2026-07-20', modulesDone: 9, setsPassed: 3, avgScore: 91, lastActive: '2026-08-19', status: 'ahead', avatarHue: 12 },
  { id: 'c2', name: 'Putri Ayudiah', roleTitle: 'Chemical Analyst', department: 'Laboratory', site: 'Site Kawasi', startDate: '2026-07-20', modulesDone: 9, setsPassed: 3, avgScore: 84, lastActive: '2026-08-18', status: 'on-track', avatarHue: 320 },
  { id: 'c3', name: 'Yusuf Halim', roleTitle: 'Electrical Technician', department: 'Maintenance', site: 'Site Kawasi', startDate: '2026-07-27', modulesDone: 7, setsPassed: 2, avgScore: 78, lastActive: '2026-08-20', status: 'on-track', avatarHue: 200 },
  { id: 'c4', name: 'Maria Kristina Wanma', roleTitle: 'Community Relations Officer', department: 'External Relations', site: 'Labuha', startDate: '2026-07-27', modulesDone: 8, setsPassed: 2, avgScore: 88, lastActive: '2026-08-20', status: 'on-track', avatarHue: 150 },
  { id: 'c5', name: 'Bagus Wicaksono', roleTitle: 'Process Engineer — RKEF', department: 'Processing', site: 'Site Kawasi', startDate: '2026-08-03', modulesDone: 5, setsPassed: 1, avgScore: 73, lastActive: '2026-08-17', status: 'on-track', avatarHue: 100 },
  { id: 'c6', name: 'Sarah Pattiasina', roleTitle: 'HSE Officer', department: 'OHS', site: 'Site Kawasi', startDate: '2026-08-03', modulesDone: 6, setsPassed: 2, avgScore: 90, lastActive: '2026-08-20', status: 'ahead', avatarHue: 45 },
  { id: 'c7', name: 'Deni Kurniawan', roleTitle: 'Warehouse Supervisor', department: 'Supply Chain', site: 'Site Kawasi', startDate: '2026-08-03', modulesDone: 3, setsPassed: 0, avgScore: 55, lastActive: '2026-08-12', status: 'at-risk', avatarHue: 0 },
  { id: 'c8', name: 'Fitriani Abubakar', roleTitle: 'Finance Analyst', department: 'Finance', site: 'Jakarta HO', startDate: '2026-08-10', modulesDone: 4, setsPassed: 1, avgScore: 82, lastActive: '2026-08-19', status: 'on-track', avatarHue: 280 },
  { id: 'c9', name: 'Jonathan Saiya', roleTitle: 'Port Operations Officer', department: 'Logistics', site: 'Site Kawasi', startDate: '2026-08-10', modulesDone: 3, setsPassed: 1, avgScore: 68, lastActive: '2026-08-16', status: 'on-track', avatarHue: 220 },
  { id: 'c10', name: 'Aisyah Rahmawati', roleTitle: 'Environmental Officer', department: 'Environment', site: 'Site Kawasi', startDate: '2026-08-10', modulesDone: 1, setsPassed: 0, avgScore: null, lastActive: '2026-08-13', status: 'at-risk', avatarHue: 170 },
  { id: 'c11', name: 'Gregorius Weruin', roleTitle: 'Heavy Equipment Trainer', department: 'Mining', site: 'Site Kawasi', startDate: '2026-08-17', modulesDone: 1, setsPassed: 0, avgScore: null, lastActive: '2026-08-20', status: 'on-track', avatarHue: 30 },
  { id: 'c12', name: 'Lestari Handayani', roleTitle: 'Nurse — Site Clinic', department: 'Health Services', site: 'Site Kawasi', startDate: '2026-08-17', modulesDone: 0, setsPassed: 0, avgScore: null, lastActive: '—', status: 'not-started', avatarHue: 340 },
]
