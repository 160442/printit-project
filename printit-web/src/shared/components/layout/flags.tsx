import type { SVGProps } from 'react'
import type { Language } from '@/shared/types/common.types'

/** Tiny inline flags for the language menu (no extra image requests). */

function SyriaFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" {...props}>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#007a3d" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      {[8.5, 15, 21.5].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 10)`}
          d="M0-2.4 0.7-0.8 2.3-0.7 1.1 0.4 1.5 2.1 0 1.2-1.5 2.1-1.1 0.4-2.3-0.7-0.7-0.8Z"
          fill="#ce1126"
        />
      ))}
    </svg>
  )
}

function UkFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" {...props}>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="8" />
    </svg>
  )
}

export function Flag({ lang, className }: { lang: Language; className?: string }) {
  return lang === 'ar' ? <SyriaFlag className={className} /> : <UkFlag className={className} />
}
