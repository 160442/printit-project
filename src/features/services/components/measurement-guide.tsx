import bowImage from '../assets/gift-bow.svg'
import ribbonImage from '../assets/gift-ribbon.svg'
import { ORDER_MEASUREMENTS_COPY as COPY } from '../constants/order-measurements'

/** Gift-box illustration of the measurements step: purple box body under the Figma ribbon and bow. */
export function MeasurementGuide() {
  return (
    <div className="flex items-center justify-center rounded-sm bg-[#f2f4fa] dark:bg-muted p-6">
      <div role="img" aria-label={COPY.guideAlt} className="relative h-[290px] w-[220px]">
        <svg viewBox="0 0 160 183" className="absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="box-left" x1="0" x2="1">
              <stop offset="0" stopColor="#4b2a6b" />
              <stop offset="1" stopColor="#3b1d55" />
            </linearGradient>
            <linearGradient id="box-top" x1="0" x2="1">
              <stop offset="0" stopColor="#9a6bb8" />
              <stop offset="1" stopColor="#6d3f8f" />
            </linearGradient>
          </defs>
          <polygon points="0,47.6 13.5,54.6 127,62.9 144.6,58.1 32.5,0" fill="url(#box-top)" />
          <polygon points="0,47.6 127,62.9 127,182.6 0,167.3" fill="url(#box-left)" />
          <polygon points="127,62.9 144.6,58.1 144.6,177.9 127,182.6" fill="#2a1340" />
        </svg>
        <img src={ribbonImage} alt="" loading="lazy" decoding="async" className="absolute inset-x-0 bottom-0 w-full" />
        <img src={bowImage} alt="" loading="lazy" decoding="async" className="absolute -top-2 left-1/2 w-[75%] -translate-x-1/2" />
      </div>
    </div>
  )
}
