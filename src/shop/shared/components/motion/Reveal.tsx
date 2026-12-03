import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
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
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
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
  }, [])

  return createElement(
    as,
    {
      ref,
      className: cn('shop-reveal', className),
      'data-visible': visible,
      style: { '--i': index } as CSSProperties,
    },
    children,
  )
}
