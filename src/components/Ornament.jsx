// A simple gopuram (temple tower) silhouette used as a recurring motif —
// echoes Guruvayoor's tiered temple architecture without literally
// depicting the shrine.
export default function Ornament({ className = '', color = '#C89B3C' }) {
  return (
    <svg
      viewBox="0 0 120 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M60 2 L68 10 L60 8 L52 10 Z M60 8 C70 12 76 18 78 24 L42 24 C44 18 50 12 60 8 Z"
        fill={color}
        opacity="0.9"
      />
      <path d="M30 24 H90" stroke={color} strokeWidth="1" opacity="0.5" />
      <circle cx="60" cy="30" r="2" fill={color} opacity="0.8" />
      <path d="M20 30 H100" stroke={color} strokeWidth="1" opacity="0.3" />
      <path d="M0 36 H120" stroke={color} strokeWidth="0.75" opacity="0.25" />
    </svg>
  )
}
