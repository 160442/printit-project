import { useId } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { Card } from '@/shared/components/ui/card'
import { cn } from '@/shared/lib/utils'
import type { ServiceOption } from '../constants/service-options'
import { useServicesTranslation } from '../hooks/use-services-translation'

interface ServiceOptionCardProps {
  option: ServiceOption
  className?: string
}

/**
 * One entry point of the Services page. The whole card is a single link to
 * the option's flow, so the call-to-action below is visual only (no nested
 * interactive element).
 */
export function ServiceOptionCard({ option, className }: ServiceOptionCardProps) {
  const { t } = useServicesTranslation()
  const { type, path, icon: Icon } = option
  const { title, description, cta } = t.options[type]
  const titleId = useId()
  const descriptionId = useId()

  return (
    <Link
      to={path}
      data-request-type={type}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={cn(
        'group block rounded-2xl outline-none',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      <Card className="flex h-full flex-col gap-6 p-6 transition-colors group-hover:border-highlight sm:p-8">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-primary">
          <Icon className="size-7" aria-hidden="true" />
        </span>

        <div className="flex-1 space-y-2">
          <h2 id={titleId} className="text-xl font-extrabold sm:text-2xl">
            {title}
          </h2>
          <p id={descriptionId} className="text-pretty text-muted-foreground">
            {description}
          </p>
        </div>

        <span className={cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-fit')}>
          {cta}
          <ArrowLeft className="rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
        </span>
      </Card>
    </Link>
  )
}
