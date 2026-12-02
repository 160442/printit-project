import { REQUEST_REVIEW_COPY as COPY } from '../../constants/request-review'

/** Intro, main heading and local-demo notice shared by the request flow screens. */
export function RequestFlowHeader() {
  return (
    <header className="space-y-4">
      <p className="text-sm">{COPY.intro}</p>
      <h1 className="text-balance text-4xl font-bold sm:text-[60px] sm:leading-[75px]">
        {COPY.heading}
      </h1>
      <p className="text-sm">{COPY.localOnly}</p>
    </header>
  )
}
