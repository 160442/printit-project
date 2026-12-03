import { Outlet } from 'react-router'
import { Container, PageHeading } from '@/shop/shared/components/layout'
import { RequestStepper } from '@/shop/features/quote'

export function RequestLayout() {
  return (
    <Container className="pt-10 pb-16 sm:pt-14 sm:pb-20">
      <PageHeading
        eyebrow="طلب قطعة مخصّصة"
        title="خلّينا نلاقي لك القطعة."
        description="خمس خطوات قصيرة، وبعدها يصلك عرض سعر واضح خلال 24 ساعة."
      />
      <RequestStepper />
      <div className="mx-auto max-w-3xl">
        <Outlet />
      </div>
    </Container>
  )
}
