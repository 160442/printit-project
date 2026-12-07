import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Camera, Ruler, Settings2, UserRound } from 'lucide-react'
import { Card, CardContent } from '@/shop/shared/components/ui/card'
import type { QuoteDraft } from '@/features/quote/types'

function Row({ icon, label, children, to }: { icon: ReactNode; label: string; children: ReactNode; to: string }) {
  return (
    <div className="flex items-start gap-3 border-b border-border py-4 last:border-b-0">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center bg-primary text-[#3b1d55]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-caption font-bold text-foreground">{label}</p>
        <div className="mt-1 text-caption text-muted-foreground">{children}</div>
      </div>
      <Link to={to} className="text-caption font-semibold text-foreground hover:underline">
        تعديل
      </Link>
    </div>
  )
}

export function QuoteSummaryCard({ draft }: { draft: QuoteDraft }) {
  return (
    <Card>
      <CardContent className="px-5 py-2">
        <Row icon={<Camera className="size-4" />} label="الصور" to="/request/photos">
          {draft.photos.length} صورة مرفقة
        </Row>
        <Row icon={<Ruler className="size-4" />} label="القياسات" to="/request/measurements">
          العرض {draft.measurements.width} × الطول {draft.measurements.height} × العمق {draft.measurements.depth} {draft.measurements.unit}
        </Row>
        <Row icon={<Settings2 className="size-4" />} label="الاستخدام" to="/request/usage">
          {draft.usage}
          {draft.notes ? ` · ${draft.notes}` : ''}
        </Row>
        <Row icon={<UserRound className="size-4" />} label="بيانات التواصل" to="/request/review">
          {draft.name} · {draft.phone} · {draft.brand} {draft.model}
        </Row>
      </CardContent>
    </Card>
  )
}
