import { useId } from 'react'
import type { PartArtwork as ArtworkKey } from '@/shop/shared/types'

/** Soft studio-style illustrations used until real product photos are uploaded. */
export function PartArtwork({ artwork, label }: { artwork: ArtworkKey; label: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const common = {
    viewBox: '0 0 400 300',
    preserveAspectRatio: 'xMidYMid slice' as const,
    role: 'img',
    'aria-label': label,
    className: 'size-full',
  }

  if (artwork === 'handle') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff9dc" />
            <stop offset="1" stopColor="#ffeea6" />
          </linearGradient>
          <linearGradient id={`${uid}-body`} x1="90" y1="240" x2="320" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#2a1340" />
            <stop offset="0.55" stopColor="#4a2a68" />
            <stop offset="1" stopColor="#5b3a7d" />
          </linearGradient>
          <filter id={`${uid}-blur`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <rect width="400" height="300" fill={`url(#${uid}-bg)`} />
        <ellipse cx="215" cy="252" rx="150" ry="17" fill="#3b1d55" opacity="0.28" filter={`url(#${uid}-blur)`} />
        {/* arch */}
        <path
          d="M104 226 C116 160 150 124 214 116 L300 108"
          fill="none"
          stroke={`url(#${uid}-body)`}
          strokeWidth="40"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* top highlight */}
        <path
          d="M112 214 C125 156 156 130 216 123 L296 115"
          fill="none"
          stroke="#b79bd6"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* feet */}
        <rect x="58" y="212" width="84" height="42" rx="16" fill={`url(#${uid}-body)`} transform="rotate(-16 100 233)" />
        <rect x="286" y="90" width="64" height="38" rx="14" fill={`url(#${uid}-body)`} transform="rotate(-8 318 109)" />
        {/* screw holes + grip slot */}
        <ellipse cx="92" cy="233" rx="9" ry="6" fill="#2a1340" />
        <ellipse cx="322" cy="107" rx="7" ry="5" fill="#2a1340" />
        <ellipse cx="136" cy="186" rx="8" ry="20" fill="#2a1340" opacity="0.85" transform="rotate(24 136 186)" />
      </svg>
    )
  }

  const knobX = [112, 200, 288]
  return (
    <svg {...common}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffeea6" />
          <stop offset="1" stopColor="#ffe680" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe680" />
          <stop offset="0.45" stopColor="#ffeea6" />
          <stop offset="1" stopColor="#ffd84d" />
        </linearGradient>
        <pattern id={`${uid}-ridges`} width="7" height="10" patternUnits="userSpaceOnUse">
          <rect width="2" height="10" fill="#e6b800" opacity="0.35" />
        </pattern>
        <filter id={`${uid}-blur`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="400" height="300" fill={`url(#${uid}-bg)`} />
      {knobX.map((x) => (
        <g key={x}>
          <ellipse cx={x + 16} cy="214" rx="40" ry="9" fill="#3b1d55" opacity="0.3" filter={`url(#${uid}-blur)`} />
          {/* stem + screw */}
          <rect x={x - 11} y="160" width="22" height="42" rx="4" fill="#ffe680" />
          <rect x={x - 9} y="194" width="18" height="14" rx="3" fill="#e6b800" />
          <rect x={x - 9} y="198" width="18" height="2" fill="#e6b800" opacity="0.7" />
          {/* body */}
          <path d={`M${x - 36} 112 V150 Q${x - 36} 168 ${x} 168 Q${x + 36} 168 ${x + 36} 150 V112 Z`} fill={`url(#${uid}-side)`} />
          <path d={`M${x - 36} 112 V150 Q${x - 36} 168 ${x} 168 Q${x + 36} 168 ${x + 36} 150 V112 Z`} fill={`url(#${uid}-ridges)`} />
          {/* top */}
          <ellipse cx={x} cy="112" rx="36" ry="13" fill="#fff6cc" />
          <ellipse cx={x} cy="112" rx="27" ry="9" fill="none" stroke="#ffe680" strokeWidth="2" />
          <circle cx={x} cy="111" r="1.8" fill="#e6b800" />
        </g>
      ))}
    </svg>
  )
}
