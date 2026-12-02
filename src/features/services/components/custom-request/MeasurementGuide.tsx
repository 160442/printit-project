import partImage from '../../assets/measurement-part.svg'
import shadowImage from '../../assets/measurement-shadow.svg'
import { REQUEST_MEASUREMENTS_COPY as COPY } from '../../constants/request-measurements'

/**
 * Dimensional reference of the Measurements stage (right column in RTL).
 * The illustration is the two original Figma assets (part + shadow) placed
 * inside the 395 × 176 area at their Figma offsets (part top 46px, shadow 137px).
 */
export function MeasurementGuide() {
  return (
    <div className="flex flex-col items-center bg-background p-5">
      <div role="img" aria-label={COPY.guideAlt} className="relative h-44 w-full max-w-[395px]">
        <img
          src={shadowImage}
          alt=""
          width={137}
          height={17}
          className="absolute top-[137px] left-1/2 -translate-x-1/2"
        />
        <img
          src={partImage}
          alt=""
          width={131}
          height={72}
          className="absolute top-[46px] left-1/2 -translate-x-1/2"
        />
      </div>
      <p className="mt-3 text-center text-sm/5">{COPY.guideLineOne}</p>
      <p className="text-center text-sm/5">{COPY.guideLineTwo}</p>
    </div>
  )
}
