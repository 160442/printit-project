import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { FormField } from '@/shared/components/form/FormField'
import { PasswordInput } from '@/shared/components/form/PasswordInput'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { Alert } from '@/shared/components/ui/alert'
import { authApi } from '@/features/auth/api/auth.api'
import { useAuthStore } from '@/features/auth/store/auth.store'
import {
  createChangePasswordSchema,
  createUpdateMeSchema,
  type ChangePasswordValues,
  type UpdateMeValues,
} from '@/features/auth/schemas/auth.schema'
import { resetCsrfToken } from '@/shared/lib/axios'
import { getApiErrorCode } from '@/shared/lib/apiError'
import { ROUTES } from '@/shared/lib/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function AccountPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const clearUser = useAuthStore((s) => s.clearUser)

  const [profileMessage, setProfileMessage] = useState<string | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  const profileForm = useForm<UpdateMeValues>({
    resolver: zodResolver(createUpdateMeSchema(t.auth.validation)),
    defaultValues: {
      fullName: user?.fullName ?? '',
      phone: user?.phone ?? '',
    },
  })

  useEffect(() => {
    if (user) {
      profileForm.reset({ fullName: user.fullName, phone: user.phone })
    }
  }, [user, profileForm])

  const passwordForm = useForm<ChangePasswordValues>({
    resolver: zodResolver(createChangePasswordSchema(t.auth.validation)),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  async function onUpdateProfile(values: UpdateMeValues) {
    setProfileMessage(null)
    setProfileError(null)
    try {
      const updated = await authApi.updateMe({
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
      })
      setUser(updated)
      setProfileMessage('تم تحديث معلومات الحساب بنجاح.')
    } catch (error) {
      const code = getApiErrorCode(error)
      if (code === 'PHONE_ALREADY_IN_USE') {
        setProfileError('رقم الهاتف مستخدم مسبقاً لحساب آخر.')
      } else {
        setProfileError('تعذر تحديث معلومات الحساب.')
      }
    }
  }

  async function onChangePassword(values: ChangePasswordValues) {
    setPasswordError(null)
    try {
      await authApi.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      })
      clearUser()
      resetCsrfToken()
      navigate(ROUTES.login, { replace: true })
    } catch (error) {
      const code = getApiErrorCode(error)
      if (code === 'CURRENT_PASSWORD_INCORRECT') {
        setPasswordError('كلمة المرور الحالية غير صحيحة.')
      } else if (code === 'PASSWORD_UNCHANGED') {
        setPasswordError('كلمة المرور الجديدة مطابقة للحالية.')
      } else if (code === 'RATE_LIMIT_EXCEEDED') {
        setPasswordError('محاولات كثيرة. انتظر قليلاً وحاول مجدداً.')
      } else {
        setPasswordError('تعذر تغيير كلمة المرور.')
      }
    }
  }

  if (!user) return null

  return (
    <Container className="py-10 sm:py-16">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold sm:text-3xl">إعدادات الحساب</h1>
          <p className="text-sm text-muted-foreground">
            إدارة معلوماتك الشخصية وتحديث كلمة المرور الخاصة بحسابك.
          </p>
        </div>

        {/* Personal Information */}
        <AuthCard
          title="المعلومات الشخصية"
          description="يمكنك تعديل الاسم الكامل ورقم الهاتف. البريد الإلكتروني للعرض فقط."
        >
          <form onSubmit={profileForm.handleSubmit(onUpdateProfile)} className="space-y-4">
            {profileMessage && <Alert variant="success">{profileMessage}</Alert>}
            {profileError && <Alert variant="error">{profileError}</Alert>}

            <FormField
              label={t.auth.fields.name}
              htmlFor="account-fullName"
              error={profileForm.formState.errors.fullName?.message}
            >
              <Input
                id="account-fullName"
                type="text"
                {...profileForm.register('fullName')}
              />
            </FormField>

            <FormField
              label={t.auth.fields.phone}
              htmlFor="account-phone"
              error={profileForm.formState.errors.phone?.message}
            >
              <Input
                id="account-phone"
                type="tel"
                dir="ltr"
                {...profileForm.register('phone')}
              />
            </FormField>

            <FormField label={t.auth.fields.email} htmlFor="account-email">
              <Input
                id="account-email"
                type="email"
                dir="ltr"
                value={user.email}
                disabled
                readOnly
                className="bg-muted text-muted-foreground"
              />
            </FormField>

            <Button
              type="submit"
              size="lg"
              effect="default"
              className="w-full"
              disabled={profileForm.formState.isSubmitting}
            >
              {profileForm.formState.isSubmitting ? 'جاري الحفظ...' : 'حفظ التغييرات'}
            </Button>
          </form>
        </AuthCard>

        {/* Change Password */}
        <AuthCard
          title="تغيير كلمة المرور"
          description="بعد تغيير كلمة المرور سيتم تسجيل خروجك من جميع الجلسات وإعادة توجيهك لتسجيل الدخول."
        >
          <form onSubmit={passwordForm.handleSubmit(onChangePassword)} className="space-y-4">
            {passwordError && <Alert variant="error">{passwordError}</Alert>}

            <FormField
              label="كلمة المرور الحالية"
              htmlFor="account-currentPassword"
              error={passwordForm.formState.errors.currentPassword?.message}
            >
              <PasswordInput
                id="account-currentPassword"
                autoComplete="current-password"
                placeholder="••••••••"
                {...passwordForm.register('currentPassword')}
              />
            </FormField>

            <FormField
              label="كلمة المرور الجديدة"
              htmlFor="account-newPassword"
              error={passwordForm.formState.errors.newPassword?.message}
            >
              <PasswordInput
                id="account-newPassword"
                autoComplete="new-password"
                placeholder="••••••••"
                {...passwordForm.register('newPassword')}
              />
            </FormField>

            <FormField
              label="تأكيد كلمة المرور الجديدة"
              htmlFor="account-confirmPassword"
              error={passwordForm.formState.errors.confirmPassword?.message}
            >
              <PasswordInput
                id="account-confirmPassword"
                autoComplete="new-password"
                placeholder="••••••••"
                {...passwordForm.register('confirmPassword')}
              />
            </FormField>

            <Button
              type="submit"
              size="lg"
              effect="default"
              className="w-full"
              disabled={passwordForm.formState.isSubmitting}
            >
              {passwordForm.formState.isSubmitting ? 'جاري التحديث...' : 'تغيير كلمة المرور'}
            </Button>
          </form>
        </AuthCard>
      </div>
    </Container>
  )
}
