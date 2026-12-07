import { useState, type ImgHTMLAttributes, type ReactNode } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/shop/shared/lib/utils'

interface ImageWithFallbackProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string
  /** Shown when there is no `src` or the image fails to load. */
  fallback?: ReactNode
}

/**
 * An `<img>` that never shows a broken-image icon with raw alt text: when the file is missing or
 * fails to load, it renders an icon on the same background instead.
 * Images are lazy by default; pass `loading="eager"` for the first screen.
 */
export function ImageWithFallback({
  src,
  alt,
  className,
  fallback,
  loading = 'lazy',
  decoding = 'async',
  ...props
}: ImageWithFallbackProps) {
  // Remember which URL failed, so a new `src` gets a fresh try without an effect.
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (!src || failedSrc === src) {
    return (
      <div role="img" aria-label={alt} className={cn('flex items-center justify-center bg-muted text-[#c5cce0]', className)}>
        {fallback ?? <ImageOff className="size-1/4 max-h-14 min-h-6 min-w-6 max-w-14" strokeWidth={1} aria-hidden />}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      onError={() => setFailedSrc(src)}
      {...props}
    />
  )
}
