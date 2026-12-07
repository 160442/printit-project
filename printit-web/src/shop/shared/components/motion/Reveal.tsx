import { createElement, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/shop/shared/lib/utils'

type Tag = 'div' | 'li' | 'article' | 'section' | 'dl' | 'ol' | 'ul'

/**
 * Fades and lifts its children in when they scroll into view.
 * `index` staggers siblings (70ms each); keep it small (use `i % 3` for long grids).
 * Without IntersectionObserver, or with reduced motion, the content is simply shown.
 */
export function Reveal({
  as = 'div',
  index = 0,
  className,
  children,
}: {
  as?: Tag
  index?: number
  className?: string
  children: ReactNode
}) {
  // The element lives in state (callback ref), so the effect re-runs once it is mounted.
  const [node, setNode] = useState<HTMLElement | null>(null)
  // Without IntersectionObserver the content is simply shown.
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (!node || visible) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, visible])

  return createElement(
    as,
    {
      ref: (element: HTMLElement | null) => setNode(element),
      className: cn('shop-reveal', className),
      'data-visible': visible,
      style: { '--i': index } as CSSProperties,
    },
    children,
  )
}
