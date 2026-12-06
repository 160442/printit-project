import { useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { FormField } from '@/shared/components/form/FormField'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Textarea } from '@/shared/components/ui/textarea'
import { usePageText } from '@/shared/i18n/pages'
import { sendContactMessage } from '../api/contact.api'

const FIELD = 'rounded-md shadow-xs transition duration-300 hover:border-highlight hover:shadow-md'

export function ContactMessageForm() {
  const { contact } = usePageText()
  const [status, setStatus] = useState<'success' | 'saved-locally' | 'failed' | null>(null)

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, contact.nameError),
        email: z.string().trim().pipe(z.email(contact.emailError)),
        message: z.string().trim().min(10, contact.messageError),
      }),
    [contact],
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', message: '' },
  })

  const onSubmit = async (values: z.infer<typeof schema>) => {
    setStatus(null)
    try {
      const result = await sendContactMessage(values)
      reset()
      setStatus(result.delivered ? 'success' : 'saved-locally')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <FormField label={contact.name} htmlFor="contact-name" error={errors.name?.message}>
        <Input
          id="contact-name"
          autoComplete="name"
          className={FIELD}
          aria-invalid={Boolean(errors.name)}
          {...register('name')}
        />
      </FormField>

      <FormField label={contact.email} htmlFor="contact-email" error={errors.email?.message}>
        <Input
          id="contact-email"
          type="email"
          dir="ltr"
          autoComplete="email"
          className={FIELD}
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      <FormField label={contact.message} htmlFor="contact-message" error={errors.message?.message}>
        <Textarea
          id="contact-message"
          rows={6}
          placeholder={contact.placeholder}
          className={FIELD}
          aria-invalid={Boolean(errors.message)}
          {...register('message')}
        />
      </FormField>

      {status && (
        <Alert variant={status === 'failed' ? 'error' : status === 'saved-locally' ? 'error' : 'success'}>
          {status === 'success'
            ? contact.success
            : status === 'saved-locally'
              ? contact.savedLocally
              : contact.failed}
        </Alert>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="group rounded-md bg-[#3b1d55] text-white hover:border-primary hover:bg-[#4a2570]"
      >
        {contact.submit}
        <ArrowLeft className="transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
      </Button>
    </form>
  )
}