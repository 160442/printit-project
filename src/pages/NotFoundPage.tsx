import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/shop/shared/components/layout'
import { Button } from '@/shop/shared/components/ui/button'

export function NotFoundPage() {
  return (
    <div>
      <Container className="pt-16 pb-24 sm:pt-24">
        <p className="text-xs text-muted-foreground">404</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">هالصفحة مش موجودة.</h1>
        <p className="mt-5 max-w-md text-sm leading-loose text-muted-foreground">
          يمكن الرابط تغيّر أو فيه خطأ بالكتابة. قطعتك لسا موجودة، ارجع لمكتبة القطع وكمّل من هناك.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button render={<Link to="/products" />}>
            مكتبة القطع
            <ArrowLeft className="size-4" />
          </Button>
          <Button variant="outline" render={<Link to="/" />}>
            الرئيسية
          </Button>
        </div>
      </Container>
    </div>
  )
}
