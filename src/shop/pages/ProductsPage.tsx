import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { PackageSearch } from 'lucide-react'
import { env } from '@/shared/lib/env'
import { getErrorText } from '@/api/errors'
import { Container } from '@/shop/shared/components/layout'
import { Reveal } from '@/shop/shared/components/motion/Reveal'
import { EmptyState } from '@/shop/shared/components/ui/empty-state'
import { Skeleton } from '@/shop/shared/components/ui/skeleton'
import {
  PartCard,
  PartsToolbar,
  partsCountLabel,
  useParts,
  PART_KINDS,
  type PartSort,
} from '@/shop/features/products'
import type { PartKind } from '@/shop/shared/types'

export function ProductsPage() {
  const [search, setSearch] = useState('')
  // The category lives in the URL, so footer / home links (/products?kind=gifts) and the select stay in sync.
  const [searchParams, setSearchParams] = useSearchParams()
  const kindParam = searchParams.get('kind')
  const kind: PartKind | '' = PART_KINDS.some((item) => item.value === kindParam) ? (kindParam as PartKind) : ''
  const setKind = (value: PartKind | '') => setSearchParams(value ? { kind: value } : {}, { replace: true })
  const [sort, setSort] = useState<PartSort>('recommended')

  const { data = [], isLoading, isError, error, refetch } = useParts({ search, kinds: kind ? [kind] : [] })

  const isShowingFallback = data.some((part) => part.isFallback)

  const parts = useMemo(
    () => (sort === 'name' ? [...data].sort((a, b) => a.name.localeCompare(b.name, 'ar')) : data),
    [data, sort],
  )

  return (
    <div>
      <Container className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <p className="text-xs text-muted-foreground">مكتبة Print It</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">قطع جاهزة لأفكارك.</h1>
        {env.useMockApi && (
          <p className="mt-6 border-s-4 border-[#ffcc09] ps-3 text-xs leading-relaxed text-foreground">
            مجموعة عرض توضيحية، وليست متوفرة فعلياً. الأسعار والتوافر يُحدَّدان بعد مراجعة الطلب.
          </p>
        )}

        {isShowingFallback && (
          <div
            role="status"
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-s-4 border-[#ffcc09] ps-3 text-xs leading-relaxed text-foreground"
          >
            <p>تعذّر الاتصال بالمتجر حالياً، فعم نعرض نماذج توضيحية. الأسعار والإضافة للسلة بترجع أول ما يرجع الاتصال.</p>
            <button type="button" className="font-bold underline underline-offset-4" onClick={() => void refetch()}>
              إعادة المحاولة
            </button>
          </div>
        )}

        <div className="mt-8">
          <PartsToolbar
            search={search}
            onSearchChange={setSearch}
            kind={kind}
            onKindChange={setKind}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        <p className="mt-8 text-xs font-medium text-foreground" aria-live="polite">
          {isLoading ? '…' : partsCountLabel(parts.length)}
        </p>

        <div className="mt-4">
          {isLoading ? (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i}>
                  <Skeleton className="aspect-[3/2] w-full rounded-none" />
                  <Skeleton className="mt-4 h-3 w-16" />
                  <Skeleton className="mt-2 h-5 w-3/5" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="space-y-3 text-sm text-foreground" role="alert">
              <p>تعذّر تحميل المكتبة: {getErrorText(error)}</p>
              <button type="button" className="pi-btn pi-btn-outline btn-effect--sweep" onClick={() => void refetch()}>
                إعادة المحاولة
              </button>
            </div>
          ) : parts.length === 0 ? (
            <EmptyState
              icon={<PackageSearch className="size-7" />}
              title="ما لقينا نموذج بهذه المواصفات"
              description="جرّب تغيير البحث أو التصنيف."
            />
          ) : (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {parts.map((part, index) => (
                <Reveal key={part.id} index={index % 3}>
                  <PartCard part={part} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
