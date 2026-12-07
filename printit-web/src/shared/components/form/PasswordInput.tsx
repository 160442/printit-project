import { useState, type ComponentProps } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Input } from '@/shared/components/ui/input'
import { useTranslation } from '@/shared/hooks/useTranslation'

/** Password field with a show / hide toggle. Always left-to-right. */
export function PasswordInput(props: Omit<ComponentProps<typeof Input>, 'type'>) {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <div dir="ltr" className="relative">
      <Input type={visible ? 'text' : 'password'} className="pe-11" {...props} />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? t.auth.fields.hidePassword : t.auth.fields.showPassword}
        className="absolute inset-y-0 end-0 inline-flex w-11 cursor-pointer items-center justify-center text-field-foreground/60 hover:text-field-foreground"
      >
        <Icon className="size-4" />
      </button>
    </div>
  )
}
