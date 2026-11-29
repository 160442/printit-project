import { useState, type FormEvent } from 'react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { useCountdown } from '@/shared/hooks/useCountdown'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { env } from '@/shared/lib/env'
import { MOCK_OTP_CODE } from '../api/auth.mock'
import { useVerifyEmail } from '../hooks/useVerifyEmail'
import { OtpInput } from './OtpInput'

const OTP_LENGTH = 6
const RESEND_SECONDS = 60
const emptyDigits = () => Array<string>(OTP_LENGTH).fill('')

interface OtpVerificationFormProps {
  email: string
  /** Called once the email is verified. */
  onVerified: () => void
  onBack: () => void
}

/** Step shown after registration (or an unverified login) to confirm the email. */
export function OtpVerificationForm({ email, onVerified, onBack }: OtpVerificationFormProps) {
  const { t } = useTranslation()
  const { isLoading, error, clearError, verify, resend } = useVerifyEmail(email)
  const [digits, setDigits] = useState(emptyDigits)
  const [localError, setLocalError] = useState<string | null>(null)
  const [wasResent, setWasResent] = useState(false)
  const { remaining, restart } = useCountdown(RESEND_SECONDS)

  const visibleError = error ?? localError

  const changeDigits = (next: string[]) => {
    setDigits(next)
    setLocalError(null)
    setWasResent(false)
    clearError()
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const code = digits.join('')
    if (code.length !== OTP_LENGTH) {
      setLocalError(t.auth.validation.otpRequired)
      return
    }
    if (await verify(code)) onVerified()
  }

  const handleResend = async () => {
    if (await resend()) {
      restart()
      setDigits(emptyDigits())
      setWasResent(true)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-muted text-highlight">
          <ShieldCheck className="size-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-bold">{t.auth.otp.title}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.auth.otp.subtitle}{' '}
            <span dir="ltr" className="inline-block break-all font-semibold text-highlight">
              {email}
            </span>
          </p>
        </div>
      </div>

      {env.useMockApi && (
        <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted px-3.5 py-2.5 text-xs">
          <span className="text-muted-foreground">
            {t.auth.otp.demoLabel}{' '}
            <span dir="ltr" className="font-bold tracking-widest text-highlight">
              {MOCK_OTP_CODE}
            </span>
          </span>
          <button
            type="button"
            onClick={() => changeDigits(MOCK_OTP_CODE.split(''))}
            className="cursor-pointer font-bold text-highlight hover:underline"
          >
            {t.auth.otp.demoFill}
          </button>
        </div>
      )}

      {visibleError && <Alert variant="error">{visibleError}</Alert>}
      {wasResent && !visibleError && <Alert variant="success">{t.auth.otp.resent}</Alert>}

      <OtpInput value={digits} onChange={changeDigits} label={t.auth.otp.digitLabel} />

      <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? t.auth.otp.verifying : t.auth.otp.verify}
      </Button>

      <div className="flex items-center justify-between gap-3 text-xs font-semibold">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-muted-foreground hover:text-highlight"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" />
          {t.auth.otp.editDetails}
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={remaining > 0}
          className="cursor-pointer text-highlight tabular-nums hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
        >
          {remaining > 0
            ? `${t.auth.otp.resendIn} ${remaining}${t.auth.otp.seconds}`
            : t.auth.otp.resend}
        </button>
      </div>
    </form>
  )
}
