import { cn } from '@/shared/lib/utils'

interface PatternTilesProps {
  src: string
  tile: number
  cols: number
  rows: number
  /** tile height / tile width (the old SVGs are 0.707, the Figma PNGs 0.65). */
  ratio?: number
  className?: string
}

export function PatternTiles({ src, tile, cols, rows, ratio = 0.707, className }: PatternTilesProps) {
  const height = Math.round(tile * ratio)

  return (
    <div aria-hidden="true" className={cn('pointer-events-none overflow-hidden', className)}>
      <div className="flex flex-wrap" style={{ width: tile * cols }}>
        {Array.from({ length: cols * rows }, (_, index) => {
          const flipX = (index % cols) % 2 === 1
          const flipY = Math.floor(index / cols) % 2 === 1
          return (
            <div
              key={index}
              className="shrink-0"
              style={{
                width: tile,
                height,
                backgroundImage: `url("${src}")`,
                backgroundSize: 'calc(100% + 16px) calc(100% + 16px)',
                backgroundPosition: 'center',
                transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}