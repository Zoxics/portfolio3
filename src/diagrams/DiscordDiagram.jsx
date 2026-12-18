// Discord chat interface schematic
const APPEAR = (d) => ({ animation: `float-up 0.4s ease-out ${d}ms both` })

const DIM    = 'var(--text-dim)'
const TEXT   = 'var(--text)'
const ORANGE = 'var(--orange)'

// One chat message: avatar, name (+ APP badge for the bot), boxed lines.
// Rows are 24 units apart so nothing overlaps; all text is >= 5 units.
function Message({ y, bot, name, lines, boxH = 10, boxW = 100, delay }) {
  const stroke = bot ? ORANGE : '#252520'
  return (
    <g style={APPEAR(delay)}>
      <circle cx="116" cy={y + 2} r="5" fill={bot ? 'rgba(232,82,26,0.1)' : 'none'}
        stroke={stroke} strokeWidth="0.5"/>
      <text x="116" y={y + 2} textAnchor="middle" dominantBaseline="central"
        fill={bot ? ORANGE : DIM} fontSize="5">{bot ? 'B' : 'U'}</text>
      <text x="126" y={y} fill={bot ? ORANGE : TEXT} fontSize="5.5" fontWeight="500">{name}</text>
      {bot && (
        <g>
          <rect x="144" y={y - 5} width="15" height="7" rx="1" fill="#1a0c04"
            stroke={ORANGE} strokeWidth="0.3"/>
          <text x="151.5" y={y - 1.5} textAnchor="middle" dominantBaseline="central"
            fill={ORANGE} fontSize="5">APP</text>
        </g>
      )}
      <rect x="126" y={y + 3} width={boxW} height={boxH} rx="1"
        fill={bot ? 'rgba(232,82,26,0.04)' : 'none'}
        stroke={bot ? ORANGE : '#1e1e18'} strokeWidth={bot ? 0.3 : 0.4}/>
      {lines.map((l, i) => (
        <text key={i} x="130" y={y + 10 + i * 7}
          fill={l.dim ? DIM : TEXT} fontSize="5">{l.t}</text>
      ))}
    </g>
  )
}

export default function DiscordDiagram() {
  return (
    <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}>

      {/* ── App window frame ── */}
      <rect x="8" y="8" width="284" height="184" fill="none" stroke="#e8521a" strokeWidth="0.8"/>
      <rect x="8" y="8" width="2" height="2" fill="#e8521a"/>
      <rect x="290" y="8" width="2" height="2" fill="#e8521a"/>
      <rect x="8" y="190" width="2" height="2" fill="#e8521a"/>
      <rect x="290" y="190" width="2" height="2" fill="#e8521a"/>

      {/* ── Server sidebar (icons only) ── */}
      <rect x="8" y="8" width="28" height="184" fill="#060606" stroke="none"/>
      <line x1="36" y1="8" x2="36" y2="192" stroke="#1e1e18" strokeWidth="0.5"/>
      {[26, 50, 74, 98].map((y, i) => (
        <rect key={i} x="15" y={y} width="14" height="14" rx="7" fill="none"
          stroke={i === 0 ? '#e8521a' : '#252520'} strokeWidth="0.6"/>
      ))}

      {/* ── Channel sidebar ── */}
      <rect x="36" y="8" width="68" height="184" fill="#080808" stroke="none"/>
      <line x1="104" y1="8" x2="104" y2="192" stroke="#1e1e18" strokeWidth="0.5"/>
      <rect x="36" y="8" width="68" height="18" fill="#060606" stroke="none"/>
      <line x1="36" y1="26" x2="104" y2="26" stroke="#1e1e18" strokeWidth="0.4"/>
      <text x="42" y="20" fill={TEXT} fontSize="6" fontWeight="700">MY SERVER</text>
      {['general', 'logs', 'alerts', 'dev'].map((ch, i) => (
        <g key={ch}>
          <rect x="36" y={34 + i * 14} width="68" height="13"
            fill={i === 0 ? 'rgba(255,255,255,0.04)' : 'none'} stroke="none"/>
          <text x="42" y={43 + i * 14} fill={i === 0 ? TEXT : DIM} fontSize="5.5"># {ch}</text>
        </g>
      ))}

      {/* ── Main chat area ── */}
      <rect x="104" y="8" width="186" height="184" fill="#0a0a0a" stroke="none"/>
      <rect x="104" y="8" width="186" height="18" fill="#080808" stroke="none"/>
      <line x1="104" y1="26" x2="290" y2="26" stroke="#1e1e18" strokeWidth="0.4"/>
      <text x="112" y="20" fill={TEXT} fontSize="6"># general</text>

      <Message y={40} name="user_01" delay={0}
        lines={[{ t: '!ping' }]} boxW={80}/>
      <Message y={64} bot name="BOT" delay={600}
        lines={[{ t: 'Pong! Latency: 42ms' }]} boxW={110}/>
      <Message y={88} name="user_01" delay={300}
        lines={[{ t: '!ask what is entropy' }]} boxW={100}/>
      <Message y={112} bot name="BOT" delay={900} boxH={29} boxW={150}
        lines={[{ t: 'Entropy is a measure of' }, { t: 'disorder in a system...' },
                { t: 'via Ollama · llama3', dim: true }]}/>

      {/* Typing indicator */}
      <g style={{ animation: 'node-pulse 1.5s ease-in-out infinite' }}>
        <circle cx="116" cy="160" r="5" fill="rgba(232,82,26,0.08)" stroke={ORANGE} strokeWidth="0.4"/>
        <text x="116" y="160" textAnchor="middle" dominantBaseline="central" fill={ORANGE} fontSize="5">B</text>
        <text x="126" y="160" dominantBaseline="central" fill={DIM} fontSize="5">BOT is typing</text>
        <circle cx="180" cy="160" r="1.5" fill={DIM}/>
        <circle cx="186" cy="160" r="1.5" fill={DIM}/>
        <circle cx="192" cy="160" r="1.5" fill={DIM}/>
      </g>

      {/* Input bar */}
      <rect x="104" y="174" width="186" height="18" fill="#060606" stroke="none"/>
      <line x1="104" y1="174" x2="290" y2="174" stroke="#1e1e18" strokeWidth="0.4"/>
      <rect x="110" y="178" width="172" height="10" rx="1" fill="none" stroke="#252520" strokeWidth="0.4"/>
      <text x="115" y="185" fill={DIM} fontSize="5">Message #general</text>
    </svg>
  )
}
