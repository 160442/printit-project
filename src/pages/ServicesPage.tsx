import { RequestTypeSelection } from '@/features/services/components/RequestTypeSelection'

/** Entry point of the Services feature: pick a request type (no navbar / footer). */
export function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-6 sm:px-[100px]">
      <RequestTypeSelection />
    </div>
  )
}
