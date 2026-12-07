import { useId } from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Print it logo, drawn from the brand artwork (viewBox 534 × 292).
 * Light theme: "Print" purple, "it" yellow.
 * Dark theme / on a purple surface: "Print" yellow, "it" white.
 *
 * `animated` plays the intro from the brand Lottie file once: letters pop in,
 * then "it" slides down from under "Print" (~0.9 s, skipped when the user
 * prefers reduced motion). Styles live in globals.css (.logo-animated).
 */

// "Print" (the P has a counter, so it is filled with the even-odd rule)
const PRINT_PATHS = [
  'M1 7A6 6 0 0 1 7 1L97 1A42 42 0 0 1 139 43L139 97A42 42 0 0 1 97 139L45 139L45 174A6 6 0 0 1 39 180L7 180A6 6 0 0 1 1 174ZM47 53A6 6 0 0 1 53 47L86 47A6 6 0 0 1 92 53L92 86A6 6 0 0 1 86 92L53 92A6 6 0 0 1 47 86Z',
  'M156 41A40 40 0 0 1 196 1L217 1A6 6 0 0 1 223 7L223 39A6 6 0 0 1 217 45L205 45A4 4 0 0 0 201 49L201 174A6 6 0 0 1 195 180L162 180A6 6 0 0 1 156 174Z',
  'M240 7A6 6 0 0 1 246 1L279 1A6 6 0 0 1 285 7L285 39A6 6 0 0 1 279 45L246 45A6 6 0 0 1 240 39Z',
  'M240 69A6 6 0 0 1 246 63L279 63A6 6 0 0 1 285 69L285 174A6 6 0 0 1 279 180L246 180A6 6 0 0 1 240 174Z',
  'M308 180A6 6 0 0 1 302 174L302 43A42 42 0 0 1 344 1L367 1A42 42 0 0 1 409 43L409 116A6 6 0 0 1 403 122L370 122A6 6 0 0 1 364 116L364 53.5A8.5 8.5 0 0 0 355.5 45L355.5 45A8.5 8.5 0 0 0 347 53.5L347 174A6 6 0 0 1 341 180Z',
  'M426 7A6 6 0 0 1 432 1L465 1A6 6 0 0 1 471 7L471 22A4 4 0 0 0 475 26L527 26A6 6 0 0 1 533 32L533 65A6 6 0 0 1 527 71L475 71A4 4 0 0 0 471 75L471 116A6 6 0 0 1 465 122L432 122A6 6 0 0 1 426 116Z',
  'M489 97A6 6 0 0 1 495 91L527 91A6 6 0 0 1 533 97L533 129A6 6 0 0 1 527 135L495 135A6 6 0 0 1 489 129Z',
]

// "it"
const IT_PATHS = [
  'M364 144A6 6 0 0 1 370 138L403 138A6 6 0 0 1 409 144L409 177A6 6 0 0 1 403 183L370 183A6 6 0 0 1 364 177Z',
  'M364 206A6 6 0 0 1 370 200L403 200A6 6 0 0 1 409 206L409 286A6 6 0 0 1 403 292L370 292A6 6 0 0 1 364 286Z',
  'M426 144A6 6 0 0 1 432 138L465 138A6 6 0 0 1 471 144L471 151A4 4 0 0 0 475 155L533 155L533 155A45 45 0 0 1 488 200L475 200A4 4 0 0 0 471 204L471 237.5A8.5 8.5 0 0 0 479.5 246L479.5 246A8.5 8.5 0 0 0 488 237.5L488 223A6 6 0 0 1 494 217L527 217A6 6 0 0 1 533 223L533 247A45 45 0 0 1 488 292L471 292A45 45 0 0 1 426 247Z',
]

const sizes = {
  sm: 'h-9',
  md: 'h-11',
  lg: 'h-16',
} as const

// "it" is revealed only inside its final box, so it appears from under "Print".
const IT_CLIP = { x: 360, y: 138, width: 180, height: 156 }

interface BrandLogoProps {
  size?: keyof typeof sizes
  /** Play the intro animation once on mount. */
  animated?: boolean
  /** Force the dark-surface colours (use on purple backgrounds). */
  onBrand?: boolean
  /** Footer colours: "Print" white, "it" yellow. */
  whitePrint?: boolean
  className?: string
}

export function BrandLogo({
  size = 'md',
  onBrand = false,
  animated = false,
  whitePrint = false,
  className,
}: BrandLogoProps) {
  const clipId = `logo-it-clip-${useId().replace(/:/g, '')}`
  let printFill = onBrand ? 'fill-primary' : 'fill-[#3b1c55] dark:fill-primary'
  let itFill = onBrand ? 'fill-[#f3f4f8]' : 'fill-primary dark:fill-[#f3f4f8]'
  if (whitePrint) {
    printFill = 'fill-[#f3f4f8]'
    itFill = 'fill-primary'
  }

  return (
    <svg
      viewBox="0 0 534 292"
      role="img"
      aria-label="Print it"
      className={cn('w-auto shrink-0', sizes[size], animated && 'logo-animated', className)}
    >
      <g className={printFill} fillRule="evenodd">
        {PRINT_PATHS.map((d, index) => (
          <path
            key={d}
            d={d}
            className="logo-pop"
            // the small square after the "t" pops slightly later (as in the Lottie)
            style={index === PRINT_PATHS.length - 1 ? { animationDelay: '0.13s' } : undefined}
          />
        ))}
      </g>
      <clipPath id={clipId}>
        <rect {...IT_CLIP} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <g className={cn('logo-drop', itFill)}>
          {IT_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
    </svg>
  )
}