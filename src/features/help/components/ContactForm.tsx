import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormField } from '@/shared/components/form/FormField'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Select } from '@/shared/components/ui/select'
import { Textarea } from '@/shared/components/ui/textarea'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { resolveApiError } from '@/shared/lib/apiError'
import { submitHelpRequest } from '../api/help.api'
import { createHelpRequestSchema, type HelpRequestValues } from '../schemas/help.schema'
import { HELP_TOPICS } from '../types/help.types'

/** "Didn't find your answer?" form. */
export function ContactForm() {
  const { t } = useTranslation()
  const form = t.help.form
  const schema = useMemo(() => createHelpRequestSchema(form.validation), [form])

  const [reference, setReference] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HelpRequestValues>({
    resolver: zodResolver(schema),
    defaultValues: { orderNumber: '', message: '' },
  })

  const onSubmit = async (values: HelpRequestValues) => {
    setServerError(null)
    try {
      const receipt = await submitHelpRequest({
        ...values,
        orderNumber: values.orderNumber || undefined,
      })
      setReference(receipt.reference)
      reset()
    } catch (error) {
      setServerError(
        resolveApiError(error, {
          tooManyRequests: t.errors.tooManyRequests,
          fallback: form.genericError,
        }),
      )
    }
  }

  return (
    <aside className="surface-brand rounded-3xl border p-6 sm:p-7">
      <h2 className="text-xl font-extrabold">{form.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{form.desc}</p>

      {reference ? (
        <div className="mt-6 space-y-4">
          <Alert variant="success">
            <strong className="block">{form.successTitle}</strong>
            {form.successDesc}{' '}
            <span dir="ltr" className="inline-block font-bold">
              {reference}
            </span>
          </Alert>
          
          <Button
            type="submit"
            size="lg"
            effect="glow"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? form.submitting : form.submit}
          </Button>

        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
          {serverError && <Alert variant="error">{serverError}</Alert>}

          <FormField label={form.topicLabel} htmlFor="help-topic" error={errors.topic?.message}>
            <Select id="help-topic" aria-invalid={Boolean(errors.topic)} {...register('topic')}>
              <option value="">{form.topicPlaceholder}</option>
              {HELP_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {form.topics[topic]}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField label={form.orderLabel} htmlFor="help-order">
            <Input
              id="help-order"
              dir="ltr"
              placeholder={form.orderPlaceholder}
              {...register('orderNumber')}
            />
          </FormField>

          <FormField
            label={form.messageLabel}
            htmlFor="help-message"
            error={errors.message?.message}
          >
            <Textarea
              id="help-message"
              rows={4}
              placeholder={form.messagePlaceholder}
              aria-invalid={Boolean(errors.message)}
              {...register('message')}
            />
          </FormField>

          
<Button
  variant="outline"
  effect="lift"
  className="w-full"
  onClick={() => setReference(null)}
>
  {form.sendAnother}
</Button>

        </form>
      )}
    </aside>
  )
}
