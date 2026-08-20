// Hand-crafted instructional figures, drawn in the Harita palette.
// Each renders as a responsive SVG inside the module reader.
import type { FigureId } from '../content/types'
import type { ReactNode } from 'react'

const C = {
  navy: '#232E66',
  navyDark: '#151C3E',
  teal: '#0E8494',
  tealSoft: '#C9EAEE',
  gold: '#C9A24B',
  goldSoft: '#F5EACB',
  leaf: '#2FAC66',
  leafSoft: '#CBEBD9',
  mint: '#EDF5F1',
  ink: '#10241C',
  rust: '#B4532A',
  rustSoft: '#F6DDD1',
  sea: '#D6EBF2',
  line: '#B9C8C1',
}

const f = "'Poppins', sans-serif"

function T({
  x,
  y,
  size = 12,
  w = 500,
  color = C.ink,
  anchor = 'start',
  children,
}: {
  x: number
  y: number
  size?: number
  w?: number
  color?: string
  anchor?: 'start' | 'middle' | 'end'
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={w}
      fill={color}
      textAnchor={anchor}
      fontFamily={f}
    >
      {children}
    </text>
  )
}

function ArrowDef() {
  return (
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill={C.navy} />
      </marker>
      <marker id="arrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill={C.teal} />
      </marker>
    </defs>
  )
}

// ---------------------------------------------------------------------------

function ObiMap() {
  return (
    <svg viewBox="0 0 720 380" role="img" aria-label="Map of Obi Island showing Kawasi and the industrial estate">
      <rect width="720" height="380" rx="14" fill={C.sea} />
      {/* ripples */}
      {[60, 620, 340].map((x, i) => (
        <g key={i} stroke="#AFD4E0" strokeWidth="2" fill="none" opacity="0.7">
          <path d={`M${x} ${330 + i * 8} q 10 -6 20 0 q 10 6 20 0`} />
        </g>
      ))}
      {/* island body */}
      <path
        d="M150 210 Q170 130 260 110 Q340 92 420 108 Q510 122 570 160 Q615 190 590 235 Q560 285 470 292 Q380 300 300 285 Q200 268 165 245 Q145 230 150 210 Z"
        fill="#DFEAD2"
        stroke="#9DBB8A"
        strokeWidth="3"
      />
      {/* highlands */}
      <path d="M300 190 L330 150 L360 190 Z" fill="#B9D3A4" />
      <path d="M340 200 L375 152 L410 200 Z" fill="#A9C793" />
      <path d="M380 195 L405 162 L430 195 Z" fill="#B9D3A4" />
      {/* Kawasi & estate on west coast */}
      <circle cx="205" cy="225" r="9" fill={C.gold} stroke="#fff" strokeWidth="3" />
      <T x={222} y={219} size={13} w={700} color={C.navy}>Kawasi Village</T>
      <T x={222} y={236} size={11} color="#4B5B54">our host community</T>
      <rect x="176" y="248" width="86" height="34" rx="6" fill={C.teal} opacity="0.92" />
      <T x={219} y={262} size={10.5} w={700} color="#fff" anchor="middle">Obi Industrial</T>
      <T x={219} y={275} size={10.5} w={700} color="#fff" anchor="middle">Estate</T>
      {/* jetty */}
      <rect x="150" y="262" width="26" height="6" rx="3" fill={C.navy} />
      <T x={146} y={256} size={10.5} w={600} color={C.navy} anchor="end">Port / jetty</T>
      {/* labels */}
      <T x={445} y={245} size={13} w={700} color="#57755F">Obi Island</T>
      <T x={445} y={262} size={11} color="#57755F">South Halmahera, North Maluku</T>
      {/* compass */}
      <g transform="translate(658,54)">
        <circle r="24" fill="#fff" opacity="0.85" />
        <path d="M0 -16 L6 6 L0 2 L-6 6 Z" fill={C.navy} />
        <T x={0} y={20} size={10} w={700} color={C.navy} anchor="middle">N</T>
      </g>
      {/* scale of ops chip */}
      <g transform="translate(28,26)">
        <rect width="240" height="46" rx="10" fill="#fff" opacity="0.92" />
        <T x={14} y={20} size={11.5} w={700} color={C.navy}>National Strategic Project</T>
        <T x={14} y={36} size={11} color="#4B5B54">mine · smelters · refineries on one island</T>
      </g>
    </svg>
  )
}

function ValueChain() {
  const lane = (y: number, color: string, soft: string, label: string) => (
    <g>
      <rect x="180" y={y} width="516" height="86" rx="12" fill={soft} opacity="0.5" />
      <T x={192} y={y + 20} size={11} w={700} color={color}>{label}</T>
    </g>
  )
  const box = (x: number, y: number, wd: number, l1: string, l2: string, fill: string, txt = '#fff') => (
    <g>
      <rect x={x} y={y} width={wd} height={46} rx="9" fill={fill} />
      <T x={x + wd / 2} y={y + 20} size={11.5} w={700} color={txt} anchor="middle">{l1}</T>
      <T x={x + wd / 2} y={y + 35} size={10} color={txt} anchor="middle">{l2}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 720 300" role="img" aria-label="Value chain from Obi ore to stainless steel and EV batteries">
      <ArrowDef />
      <rect width="720" height="300" rx="14" fill="#fff" />
      <rect width="720" height="300" rx="14" fill="none" stroke={C.line} />
      {/* source */}
      <g>
        <rect x="24" y="106" width="132" height="88" rx="12" fill={C.navy} />
        <T x={90} y={140} size={13} w={700} color="#fff" anchor="middle">Laterite ore</T>
        <T x={90} y={158} size={10.5} color="#C7D0F0" anchor="middle">mined at Obi</T>
        <T x={90} y={176} size={10.5} color="#C7D0F0" anchor="middle">two layers, two roads</T>
      </g>
      {lane(34, C.gold, C.goldSoft, 'THE FIRE ROAD · pyrometallurgy')}
      {lane(180, C.teal, C.tealSoft, 'THE CHEMISTRY ROAD · hydrometallurgy')}
      {/* fire lane */}
      {box(196, 62, 96, 'Saprolite', '≥1.5% Ni', '#8a6d1c')}
      {box(316, 62, 96, 'RKEF', 'smelters', C.gold, C.navyDark)}
      {box(436, 62, 96, 'Ferronickel', 'FeNi', C.gold, C.navyDark)}
      {box(556, 62, 128, 'Stainless steel', 'mills worldwide', C.navy)}
      {/* chemistry lane */}
      {box(196, 208, 96, 'Limonite', '~0.8–1.5% Ni', '#0B6A77')}
      {box(316, 208, 96, 'HPAL', 'refineries', C.teal)}
      {box(436, 208, 96, 'MHP', 'Ni + Co', C.teal)}
      {box(556, 208, 128, 'EV batteries', 'NiSO₄ · CoSO₄', C.navy)}
      {/* arrows */}
      <line x1="156" y1="128" x2="192" y2="90" stroke={C.navy} strokeWidth="2.5" markerEnd="url(#arr)" />
      <line x1="156" y1="172" x2="192" y2="226" stroke={C.navy} strokeWidth="2.5" markerEnd="url(#arr)" />
      {[292, 412, 532].map(x => (
        <g key={x}>
          <line x1={x} y1="85" x2={x + 22} y2="85" stroke={C.navy} strokeWidth="2.5" markerEnd="url(#arr)" />
          <line x1={x} y1="231" x2={x + 22} y2="231" stroke={C.teal} strokeWidth="2.5" markerEnd="url(#arrTeal)" />
        </g>
      ))}
      <T x={360} y={288} size={10.5} color="#67766F" anchor="middle">Both roads run side by side at Kawasi — one integrated site from pit to product.</T>
    </svg>
  )
}

function LateriteProfile() {
  const layer = (y: number, h: number, fill: string, name: string, grade: string, dest: string, destColor: string) => (
    <g>
      <rect x="60" y={y} width="360" height={h} fill={fill} />
      <T x={78} y={y + h / 2 + 4} size={12.5} w={700} color="#fff">{name}</T>
      <T x={430} y={y + h / 2 - 4} size={11.5} w={700} color={C.ink}>{grade}</T>
      <T x={430} y={y + h / 2 + 13} size={11} w={600} color={destColor}>{dest}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 720 330" role="img" aria-label="Cross-section of a laterite deposit from topsoil down to bedrock">
      <rect width="720" height="330" rx="14" fill="#fff" />
      <rect width="720" height="330" rx="14" fill="none" stroke={C.line} />
      <T x={60} y={34} size={13} w={700} color={C.navy}>One deposit, two ores — depth decides the road</T>
      {/* layers */}
      <rect x="60" y="52" width="360" height="26" fill="#7C9862" />
      <T x={78} y={70} size={11.5} w={700} color="#fff">Topsoil & overburden</T>
      <T x={430} y={70} size={11} color="#67766F">saved for rehabilitation</T>
      {layer(78, 84, '#B4532A', 'LIMONITE', '~0.8–1.5% Ni · cobalt-rich', '→ HPAL · battery materials', C.teal)}
      {layer(162, 84, '#C08A2E', 'SAPROLITE', '≥1.5% Ni', '→ RKEF · ferronickel', '#8a6d1c')}
      <rect x="60" y="246" width="360" height="40" fill="#8E9AA6" />
      <T x={78} y={271} size={11.5} w={700} color="#fff">Bedrock (peridotite)</T>
      {/* depth arrow */}
      <line x1="42" y1="56" x2="42" y2="282" stroke={C.navy} strokeWidth="2" markerEnd="url(#arr)" />
      <ArrowDef />
      <T x={34} y={172} size={10.5} w={600} color={C.navy} anchor="end">depth</T>
      <T x={60} y={312} size={10.5} color="#67766F">Limonite sits on top — once stripped as waste, now the feed for EV-battery chemistry.</T>
    </svg>
  )
}

function HpalFlow() {
  const steps = [
    { t: 'Ore slurry', s: 'limonite + water', icon: '🟤' },
    { t: 'Autoclave', s: '~250°C · high pressure · H₂SO₄', icon: '⚗️' },
    { t: 'CCD wash', s: 'separate liquor from solids', icon: '🔁' },
    { t: 'Neutralise', s: 'precipitate the metals', icon: '🧪' },
    { t: 'MHP', s: '~35–40% Ni · 3–4% Co', icon: '📦' },
  ]
  return (
    <svg viewBox="0 0 720 240" role="img" aria-label="Five steps of high pressure acid leaching from ore slurry to MHP">
      <ArrowDef />
      <rect width="720" height="240" rx="14" fill="#fff" />
      <rect width="720" height="240" rx="14" fill="none" stroke={C.line} />
      <T x={360} y={36} size={13} w={700} color={C.navy} anchor="middle">HPAL in five steps — dissolve the metal out of the rock</T>
      {steps.map((st, i) => {
        const x = 30 + i * 136
        const hot = i === 1
        return (
          <g key={i}>
            <rect x={x} y={64} width={116} height={104} rx="12" fill={hot ? C.teal : C.mint} stroke={hot ? C.teal : C.line} />
            <text x={x + 58} y={102} fontSize="26" textAnchor="middle">{st.icon}</text>
            <T x={x + 58} y={128} size={12} w={700} color={hot ? '#fff' : C.navy} anchor="middle">{st.t}</T>
            {st.s.split(' · ').map((line, li) => (
              <T key={li} x={x + 58} y={144 + li * 13} size={9.5} color={hot ? '#D8F0F4' : '#4B5B54'} anchor="middle">{line}</T>
            ))}
            {i < 4 && <line x1={x + 118} y1={116} x2={x + 132} y2={116} stroke={C.navy} strokeWidth="2.5" markerEnd="url(#arr)" />}
          </g>
        )
      })}
      <T x={360} y={206} size={10.5} color="#67766F" anchor="middle">The autoclave is the hard part: acid, heat and pressure that few companies in the world run at this scale.</T>
      <T x={360} y={224} size={10.5} w={600} color={C.teal} anchor="middle">HPL on Obi was the first HPAL plant ever to operate in Indonesia (2021).</T>
    </svg>
  )
}

function HaritaValues() {
  const vals = [
    { l: 'H', name: 'Humility', c: C.teal },
    { l: 'A', name: 'Achievement Oriented', c: C.gold },
    { l: 'R', name: 'Respect for Every Individual', c: C.leaf },
    { l: 'I', name: 'Integrity', c: C.teal },
    { l: 'T', name: 'Teamwork', c: C.leaf },
    { l: 'A', name: 'Accountability', c: C.gold },
  ]
  return (
    <svg viewBox="0 0 720 210" role="img" aria-label="The six HARITA values spelling the company name">
      <rect width="720" height="210" rx="14" fill={C.navyDark} />
      <T x={360} y={40} size={13} w={700} color={C.goldSoft} anchor="middle">Six values. One name.</T>
      {vals.map((v, i) => {
        const x = 30 + i * 112
        return (
          <g key={i}>
            <rect x={x} y={58} width={100} height={74} rx="10" fill={v.c} />
            <T x={x + 50} y={108} size={40} w={800} color="#fff" anchor="middle">{v.l}</T>
            {v.name.split(' ').length > 2 ? (
              <>
                <T x={x + 50} y={152} size={9.5} w={600} color="#E7ECF6" anchor="middle">{v.name.split(' ').slice(0, 2).join(' ')}</T>
                <T x={x + 50} y={165} size={9.5} w={600} color="#E7ECF6" anchor="middle">{v.name.split(' ').slice(2).join(' ')}</T>
              </>
            ) : (
              <T x={x + 50} y={155} size={10.5} w={600} color="#E7ECF6" anchor="middle">{v.name}</T>
            )}
          </g>
        )
      })}
      <T x={360} y={194} size={10.5} color="#93A0C7" anchor="middle">Read the initials top to bottom: they spell H·A·R·I·T·A.</T>
    </svg>
  )
}

function JourneyToObi() {
  const stops = [
    { name: 'Jakarta', sub: 'point of hire', icon: '🏙️' },
    { name: 'Ternate', sub: '~3.5 h flight', icon: '✈️' },
    { name: 'Obi waters', sub: 'overnight boat', icon: '🚢' },
    { name: 'Kawasi', sub: 'welcome home', icon: '🏝️' },
  ]
  return (
    <svg viewBox="0 0 720 200" role="img" aria-label="The journey from Jakarta to Kawasi on Obi Island">
      <rect width="720" height="200" rx="14" fill={C.sea} />
      <path d="M60 118 C 200 78, 380 158, 660 108" fill="none" stroke={C.navy} strokeWidth="2.5" strokeDasharray="7 7" />
      {stops.map((s, i) => {
        const pts = [
          { x: 60, y: 118 },
          { x: 262, y: 96 },
          { x: 452, y: 130 },
          { x: 660, y: 108 },
        ][i]
        return (
          <g key={i}>
            <circle cx={pts.x} cy={pts.y} r="24" fill="#fff" stroke={C.teal} strokeWidth="3" />
            <text x={pts.x} y={pts.y + 7} fontSize="20" textAnchor="middle">{s.icon}</text>
            <T x={pts.x} y={pts.y + 48} size={12.5} w={700} color={C.navy} anchor="middle">{s.name}</T>
            <T x={pts.x} y={pts.y + 64} size={10.5} color="#3D5561" anchor="middle">{s.sub}</T>
          </g>
        )
      })}
      <T x={360} y={34} size={13} w={700} color={C.navy} anchor="middle">Roughly two days, door to site — flights on the company</T>
    </svg>
  )
}

function K3Hierarchy() {
  const rows = [
    { name: 'Elimination', sub: 'remove the hazard entirely', wd: 200, c: C.leaf },
    { name: 'Substitution', sub: 'swap for something safer', wd: 280, c: '#57A15F' },
    { name: 'Engineering', sub: 'guards, interlocks, ventilation', wd: 360, c: C.teal },
    { name: 'Administrative', sub: 'procedures, permits, training', wd: 440, c: C.gold },
    { name: 'PPE', sub: 'your last line of defence — not the first', wd: 520, c: C.rust },
  ]
  return (
    <svg viewBox="0 0 720 320" role="img" aria-label="Hierarchy of controls from elimination down to PPE">
      <ArrowDef />
      <rect width="720" height="320" rx="14" fill="#fff" />
      <rect width="720" height="320" rx="14" fill="none" stroke={C.line} />
      <T x={360} y={34} size={13} w={700} color={C.navy} anchor="middle">The hierarchy of controls — start at the top, not at PPE</T>
      {rows.map((r, i) => {
        const y = 54 + i * 48
        const x = (720 - r.wd) / 2
        return (
          <g key={i}>
            <rect x={x} y={y} width={r.wd} height={40} rx="8" fill={r.c} />
            <T x={360} y={y + 18} size={12} w={700} color="#fff" anchor="middle">{r.name}</T>
            <T x={360} y={y + 33} size={9.5} color="#F2F5F0" anchor="middle">{r.sub}</T>
          </g>
        )
      })}
      <line x1="70" y1="74" x2="70" y2="270" stroke={C.navy} strokeWidth="2" markerEnd="url(#arr)" />
      <T x={62} y={160} size={10} w={600} color={C.navy} anchor="end">less</T>
      <T x={62} y={174} size={10} w={600} color={C.navy} anchor="end">effective</T>
      <T x={360} y={306} size={10.5} color="#67766F" anchor="middle">A helmet protects one head. A guard rail protects everyone who ever walks there.</T>
    </svg>
  )
}

function SpeakUp() {
  const steps = [
    { t: 'You notice it', s: 'hazard, fraud, harassment — anything off', icon: '👀' },
    { t: 'Report it', s: 'supervisor · hazard card · whistleblowing channel', icon: '📢' },
    { t: 'It gets investigated', s: 'confidential, by mandate', icon: '🔍' },
    { t: 'You are protected', s: 'zero retaliation, by policy', icon: '🛡️' },
  ]
  return (
    <svg viewBox="0 0 720 210" role="img" aria-label="The four steps of speaking up, from noticing to protection">
      <ArrowDef />
      <rect width="720" height="210" rx="14" fill="#fff" />
      <rect width="720" height="210" rx="14" fill="none" stroke={C.line} />
      {steps.map((st, i) => {
        const x = 26 + i * 172
        return (
          <g key={i}>
            <rect x={x} y={38} width={152} height={112} rx="12" fill={i === 3 ? C.leafSoft : C.mint} stroke={i === 3 ? C.leaf : C.line} />
            <text x={x + 76} y={76} fontSize="26" textAnchor="middle">{st.icon}</text>
            <T x={x + 76} y={102} size={12} w={700} color={C.navy} anchor="middle">{st.t}</T>
            {st.s.split(' · ').map((line, li) => (
              <T key={li} x={x + 76} y={118 + li * 13} size={9.5} color="#4B5B54" anchor="middle">{line}</T>
            ))}
            {i < 3 && <line x1={x + 154} y1={94} x2={x + 168} y2={94} stroke={C.navy} strokeWidth="2.5" markerEnd="url(#arr)" />}
          </g>
        )
      })}
      <T x={360} y={186} size={11} w={600} color={C.teal} anchor="middle">Anonymous reports are accepted. Retaliation against a good-faith reporter is itself a violation.</T>
    </svg>
  )
}

function DryStack() {
  return (
    <svg viewBox="0 0 720 300" role="img" aria-label="Dry stack tailings storage compared with rejected deep sea disposal">
      <rect width="720" height="300" rx="14" fill="#fff" />
      <rect width="720" height="300" rx="14" fill="none" stroke={C.line} />
      {/* left: dry stack */}
      <T x={186} y={38} size={13} w={700} color={C.leaf} anchor="middle">✓ What we do: dry stacking</T>
      <rect x="40" y="196" width="292" height="44" fill="#C8B99C" />
      {/* liner */}
      <path d="M60 196 L90 176 L280 176 L312 196" fill="none" stroke={C.navy} strokeWidth="3" />
      {/* stack layers */}
      <path d="M86 176 L286 176 L266 156 L106 156 Z" fill="#A88A5C" />
      <path d="M106 156 L266 156 L246 136 L126 136 Z" fill="#B69768" />
      <path d="M126 136 L246 136 L226 116 L146 116 Z" fill="#C4A574" />
      <T x={186} y={98} size={10.5} color="#4B5B54" anchor="middle">filtered · compacted · monitored</T>
      <T x={186} y={260} size={10.5} color="#67766F" anchor="middle">engineered liner + drainage beneath</T>
      <T x={186} y={278} size={10.5} w={600} color={C.leaf} anchor="middle">Indonesia's first dry stack tailings facility</T>
      {/* right: DSTP crossed */}
      <T x={534} y={38} size={13} w={700} color={C.rust} anchor="middle">✗ What we prohibit: deep-sea tailings</T>
      <rect x="388" y="120" width="292" height="120" fill={C.sea} />
      <path d="M420 120 q 20 -14 46 0" fill="none" stroke="#8FB9C9" strokeWidth="3" />
      <path d="M470 120 q 20 -14 46 0" fill="none" stroke="#8FB9C9" strokeWidth="3" />
      <path d="M480 130 C 500 160, 520 190, 560 220" stroke="#8A8FA6" strokeWidth="8" fill="none" strokeDasharray="4 8" opacity="0.65" />
      <g transform="translate(534,178)">
        <circle r="40" fill="none" stroke={C.rust} strokeWidth="6" />
        <line x1="-28" y1="-28" x2="28" y2="28" stroke={C.rust} strokeWidth="6" />
      </g>
      <T x={534} y={262} size={10.5} color="#67766F" anchor="middle">piping tailings into the ocean — banned by our policy</T>
      <T x={534} y={280} size={10.5} color="#67766F" anchor="middle">(still practiced elsewhere in the industry)</T>
    </svg>
  )
}

function RosterCycle() {
  return (
    <svg viewBox="0 0 720 190" role="img" aria-label="The ten weeks on, two weeks off site roster">
      <rect width="720" height="190" rx="14" fill="#fff" />
      <rect width="720" height="190" rx="14" fill="none" stroke={C.line} />
      <T x={360} y={36} size={13} w={700} color={C.navy} anchor="middle">The site rhythm: 10 weeks on · 2 weeks off</T>
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i}>
          <rect x={36 + i * 54} y={62} width={46} height={46} rx="8" fill={C.teal} opacity={0.75 + (i % 2) * 0.25} />
          <T x={59 + i * 54} y={90} size={11} w={700} color="#fff" anchor="middle">W{i + 1}</T>
        </g>
      ))}
      {[0, 1].map(i => (
        <g key={i}>
          <rect x={576 + i * 54} y={62} width={46} height={46} rx="8" fill={C.gold} />
          <text x={599 + i * 54} y={92} fontSize="20" textAnchor="middle">🏠</text>
        </g>
      ))}
      <T x={306} y={132} size={11} w={600} color={C.teal} anchor="middle">on site — work, live, eat, play with your team</T>
      <T x={630} y={132} size={11} w={600} color="#8a6d1c" anchor="middle">home leave</T>
      <T x={360} y={164} size={10.5} color="#67766F" anchor="middle">Return flights to your point of hire are covered by the company, every roster.</T>
    </svg>
  )
}

export const FIGURES: Record<FigureId, { title: string; el: () => ReactNode }> = {
  'obi-map': { title: 'Obi Island at a glance', el: ObiMap },
  'value-chain': { title: 'From Obi ore to the world', el: ValueChain },
  'laterite-profile': { title: 'Inside a laterite deposit', el: LateriteProfile },
  'hpal-flow': { title: 'How HPAL works', el: HpalFlow },
  'harita-values': { title: 'The H.A.R.I.T.A values', el: HaritaValues },
  'journey-to-obi': { title: 'Getting to site', el: JourneyToObi },
  'k3-hierarchy': { title: 'Hierarchy of controls', el: K3Hierarchy },
  'speak-up': { title: 'How speaking up works', el: SpeakUp },
  'dry-stack': { title: 'Tailings, done differently', el: DryStack },
  'roster-cycle': { title: 'Your roster', el: RosterCycle },
}
