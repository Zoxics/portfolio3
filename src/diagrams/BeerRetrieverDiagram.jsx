// Beer Retriever — chat on a phone, fed by CANVAS + CALENDAR through BR_CORE
const DOG = `${import.meta.env.BASE_URL}beer-retriever-dog.png`

const CSS = `
.br-user  { animation: br-user  10s ease-out infinite; }
.br-typing{ animation: br-typing 10s linear infinite; }
.br-reply { animation: br-reply 10s ease-out infinite; }
.br-l1 { animation: br-reply 10s ease-out infinite; }
.br-dot { animation: br-dot 1.2s ease-in-out infinite; }
.br-p1  { animation: br-fall 2s linear infinite; }
.br-p2  { animation: br-rise 2s linear 1s infinite; }
@keyframes br-user   { 0%,4% {opacity:0; transform:translateY(4px)} 9%,92% {opacity:1; transform:none} 97%,100% {opacity:0} }
@keyframes br-typing { 0%,20% {opacity:0} 23%,38% {opacity:1} 41%,100% {opacity:0} }
@keyframes br-reply  { 0%,40% {opacity:0; transform:translateY(4px)} 46%,92% {opacity:1; transform:none} 97%,100% {opacity:0} }
@keyframes br-dot    { 0%,100% {opacity:0.25} 50% {opacity:1} }
@keyframes br-fall   { 0% {transform:translateY(0); opacity:0} 15%,85% {opacity:1} 100% {transform:translateY(24px); opacity:0} }
@keyframes br-rise   { 0% {transform:translateY(0); opacity:0} 15%,85% {opacity:1} 100% {transform:translateY(-24px); opacity:0} }
@media (prefers-reduced-motion: reduce) {
  .br-user, .br-reply, .br-l1 { animation: none; opacity: 1; transform: none; }
  .br-typing { animation: none; opacity: 0; }
  .br-dot, .br-p1, .br-p2, .br-flow { animation: none !important; }
  .br-p1, .br-p2 { opacity: 0; }
}
`

const FLOW = { animation: 'crawl 1.1s linear infinite' }

export default function BeerRetrieverDiagram() {
  return (
    <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <style>{CSS}</style>
      <defs>
        <clipPath id="br-avatar"><circle cx="26" cy="22" r="7"/></clipPath>
        <clipPath id="br-avatar-sm"><circle cx="24" cy="66" r="5"/></clipPath>
      </defs>

      {/* ── Phone ── */}
      <rect x="12" y="8" width="104" height="184" rx="8" fill="#0a0a0a" stroke="#e8521a" strokeWidth="0.8"/>
      <rect x="54" y="11" width="20" height="3" rx="1.5" fill="#1e1e18"/>

      {/* Header */}
      <line x1="12" y1="34" x2="116" y2="34" stroke="#1e1e18" strokeWidth="0.4"/>
      <circle cx="26" cy="22" r="7" fill="rgba(232,82,26,0.1)" stroke="#e8521a" strokeWidth="0.5"/>
      <image href={DOG} x="19" y="15" width="14" height="14" clipPath="url(#br-avatar)" preserveAspectRatio="xMidYMid slice"/>
      <text x="38" y="21" fill="#686858" fontSize="5" fontWeight="500">BEER_RETRIEVER</text>
      <text x="38" y="28" fill="#39d353" fontSize="3.5" opacity="0.7">● ONLINE</text>

      {/* User message */}
      <g className="br-user">
        <rect x="48" y="40" width="62" height="12" rx="2" fill="none" stroke="#252520" strokeWidth="0.5"/>
        <text x="52" y="48" fill="#686858" fontSize="4.5">what's due this week?</text>
      </g>

      {/* Assistant avatar + typing */}
      <circle cx="24" cy="66" r="5" fill="rgba(232,82,26,0.1)" stroke="#e8521a" strokeWidth="0.4"/>
      <image href={DOG} x="19" y="61" width="10" height="10" clipPath="url(#br-avatar-sm)" preserveAspectRatio="xMidYMid slice"/>
      <g className="br-typing">
        <rect x="33" y="61" width="26" height="10" rx="2" fill="rgba(232,82,26,0.04)" stroke="#e8521a" strokeWidth="0.3" opacity="0.6"/>
        {[0, 1, 2].map(i => (
          <circle key={i} className="br-dot" cx={40 + i * 6} cy="66" r="1.3" fill="#484840"
            style={{ animationDelay: `${i * 0.2}s` }}/>
        ))}
      </g>

      {/* Reply */}
      <g className="br-reply">
        <rect x="33" y="58" width="76" height="36" rx="2" fill="rgba(232,82,26,0.04)" stroke="#e8521a" strokeWidth="0.3" opacity="0.8"/>
        <text x="38" y="68" fill="#7a6a60" fontSize="4.2">▸ TASK_01 — DUE TUE</text>
        <text x="38" y="77" fill="#7a6a60" fontSize="4.2">▸ TASK_02 — DUE THU</text>
        <text x="38" y="86" fill="#7a6a60" fontSize="4.2">▸ TASK_03 — DUE FRI</text>
      </g>

      {/* Input bar */}
      <line x1="12" y1="172" x2="116" y2="172" stroke="#1e1e18" strokeWidth="0.4"/>
      <rect x="18" y="176" width="84" height="9" rx="2" fill="none" stroke="#252520" strokeWidth="0.4"/>
      <text x="23" y="182" fill="#252520" fontSize="4.5">Message</text>

      {/* ── Transport: core → phone ── */}
      <line x1="196" y1="100" x2="116" y2="100" stroke="#e8521a" strokeWidth="0.7"
        strokeDasharray="2 3" className="br-flow" style={FLOW} opacity="0.7"/>
      <text x="156" y="95" textAnchor="middle" fill="#e8521a" fontSize="4.5" opacity="0.6">TELEGRAM / WEB</text>

      {/* ── Sources ── */}
      {[['CANVAS', 22], ['CALENDAR', 152]].map(([label, y]) => (
        <g key={label}>
          <rect x="196" y={y} width="84" height="26" fill="#0c0c0c" stroke="#252520" strokeWidth="0.6" strokeDasharray="3 2"/>
          <rect x="196" y={y} width="3" height="3" fill="#e8521a" opacity="0.6"/>
          <text x="238" y={y + 12} textAnchor="middle" fill="#686858" fontSize="6" letterSpacing="0.5">{label}</text>
          <text x="238" y={y + 21} textAnchor="middle" fill="#e8521a" fontSize="3.5" opacity="0.5" letterSpacing="0.5">IN_DEV</text>
        </g>
      ))}
      <line x1="238" y1="48" x2="238" y2="76" stroke="#e8521a" strokeWidth="0.7"
        strokeDasharray="4 3" className="br-flow" style={FLOW}/>
      <line x1="238" y1="152" x2="238" y2="124" stroke="#e8521a" strokeWidth="0.7"
        strokeDasharray="4 3" className="br-flow" style={{ animation: 'crawl 1.1s linear 300ms infinite' }}/>
      <circle className="br-p1" cx="238" cy="50" r="1.8" fill="#e8521a"/>
      <circle className="br-p2" cx="238" cy="150" r="1.8" fill="#e8521a"/>

      {/* ── Core ── */}
      <rect x="196" y="76" width="84" height="48" fill="rgba(232,82,26,0.05)" stroke="#e8521a" strokeWidth="1"/>
      <rect x="196" y="76" width="3" height="3" fill="#e8521a"/>
      <rect x="277" y="76" width="3" height="3" fill="#e8521a"/>
      <rect x="196" y="121" width="3" height="3" fill="#e8521a"/>
      <rect x="277" y="121" width="3" height="3" fill="#e8521a"/>
      <text x="238" y="94" textAnchor="middle" fill="#e8521a" fontSize="7" fontWeight="700"
        style={{ animation: 'node-pulse 2s ease-in-out infinite' }}>BR_CORE</text>
      <text x="238" y="104" textAnchor="middle" fill="#686858" fontSize="4">AGENT · PLANNER</text>
      <text x="238" y="114" textAnchor="middle" fill="#39d353" fontSize="3.5" opacity="0.8">● FOUNDATION LIVE</text>

      <text x="132" y="196" fill="#2a2a22" fontSize="6">SIG: ASSISTANT_FLOW_v1</text>
    </svg>
  )
}
