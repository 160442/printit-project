import { useLocation, useNavigate } from 'react-router'
import { Stepper } from '@/shop/shared/components/ui/stepper'

const steps = ['الصور', 'القياسات', 'الاستخدام', 'المراجعة', 'التأكيد']
const paths = ['/request/photos', '/request/measurements', '/request/usage', '/request/review', '/request/confirmation']

export function RequestStepper() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = Math.max(0, paths.findIndex((path) => location.pathname === path))

  return (
    <div className="mb-8 border border-border bg-card p-4">
      <Stepper steps={steps} current={current} onStepClick={(index) => navigate(paths[index])} />
    </div>
  )
}
