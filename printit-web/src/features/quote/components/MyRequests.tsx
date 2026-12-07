import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { quoteKeys } from '@/features/quote/api/queryKeys'
import { liveQuoteApi } from '@/features/quote/api/quote.live'

/** The signed-in customer's custom requests, each linking to its quote. */
export function MyRequests() {
  const { data } = useQuery({ queryKey: quoteKeys.requests, queryFn: liveQuoteApi.listRequests, staleTime: 0 })
  if (!data?.length) return null

  return (
    <section className="pi-card p-5 sm:p-7">
      <h2 className="text-lg font-bold text-foreground">طلبات القطع المخصصة</h2>
      <ul className="mt-4 space-y-3">
        {data.map((request) => (
          <li key={request.id} className="flex items-center justify-between gap-3 text-sm">
            <span className="truncate">{request.title}</span>
            <Link to={`/quote/${request.id}`} className="pi-btn pi-btn-outline btn-effect--sweep shrink-0">
              {request.quoteId ? 'عرض السعر' : 'قيد المراجعة'}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
