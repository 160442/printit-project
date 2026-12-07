import giftImage from '../assets/gift.svg'
import { ORDER_MEASUREMENTS_COPY as COPY } from '../constants/order-measurements'

/** Gift-box illustration of the measurements step. */
export function MeasurementGuide() {
  return (
    <div className="flex items-center justify-center rounded-sm bg-[#f2f4fa] dark:bg-muted p-6">
      <img
        src={giftImage}
        alt={COPY.guideAlt}
        loading="lazy"
        decoding="async"
        className="h-[290px] w-[220px] object-contain"
      />
    </div>
  )
}
