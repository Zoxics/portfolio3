// Qubit count vs control capacity (schematic — no data)
const CSS = `
.dq-draw { stroke-dasharray: 260; stroke-dashoffset: 260; animation: dq-draw 6s ease-in-out infinite; }
.dq-draw2 { animation-delay: 0.5s; }
@keyframes dq-draw { 0% {stroke-dashoffset:260} 55%,90% {stroke-dashoffset:0} 100% {stroke-dashoffset:0; opacity:0} }
@media (prefers-reduced-motion: reduce) {
  .dq-draw { animation: none; stroke-dashoffset: 0; }
}
`

export default function DoQuantumDiagram() {
  return (
    <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"
      style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <style>{CSS}</style>

      {/* Frame */}
      <rect x="8" y="8" width="284" height="184" fill="none" stroke="#e8521a" strokeWidth="0.8"/>
      <rect x="8" y="8" width="2" height="2" fill="#e8521a"/>
      <rect x="290" y="8" width="2" height="2" fill="#e8521a"/>
      <rect x="8" y="190" width="2" height="2" fill="#e8521a"/>
      <rect x="290" y="190" width="2" height="2" fill="#e8521a"/>

      {/* Grid */}
      {[0, 1, 2, 3, 4].map(i => (
        <line key={`h${i}`} x1="40" y1={30 + i * 32} x2="272" y2={30 + i * 32} stroke="#1e1e18" strokeWidth="0.4"/>
      ))}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <line key={`v${i}`} x1={40 + i * 46.4} y1="30" x2={40 + i * 46.4} y2="158" stroke="#1e1e18" strokeWidth="0.4"/>
      ))}

      {/* Axes */}
      <line x1="40" y1="30" x2="40" y2="158" stroke="#484840" strokeWidth="0.8"/>
      <line x1="40" y1="158" x2="272" y2="158" stroke="#484840" strokeWidth="0.8"/>
      <text x="156" y="174" textAnchor="middle" fill="var(--text-dim)" fontSize="5.5" letterSpacing="0.5">QUBIT COUNT →</text>
      <text x="18" y="94" fill="var(--text-dim)" fontSize="5.5" letterSpacing="0.5" transform="rotate(-90 18 94)" textAnchor="middle">CAPACITY</text>

      {/* Qubit count (reference) */}
      <path className="dq-draw" d="M 40 158 L 272 52" fill="none" stroke="#686858" strokeWidth="1"/>
      {/* Control capacity (must grow faster) */}
      <path className="dq-draw dq-draw2" d="M 40 158 Q 170 140 272 36" fill="none" stroke="#e8521a" strokeWidth="1.2"/>

      {/* Labels */}
      <text x="214" y="72" fill="var(--text)" fontSize="5">QUBITS</text>
      <text x="170" y="116" fill="var(--orange)" fontSize="5">CONTROL CAPACITY</text>
      <text x="48" y="44" fill="var(--orange)" fontSize="5.5" style={{ animation: 'node-pulse 2s ease-in-out infinite' }}>CLOPS</text>

      <text x="12" y="186" fill="var(--text-dim)" fontSize="6">SIG: CONTROL_SCALING_v1</text>
    </svg>
  )
}
