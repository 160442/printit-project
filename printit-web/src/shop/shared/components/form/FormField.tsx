import type { InputHTMLAttributes, ReactNode } from 'react'
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form'
import { Input } from '@/shop/shared/components/ui/input'
import { Label } from '@/shop/shared/components/ui/label'
import { Select } from '@/shop/shared/components/ui/select'
import { Textarea } from '@/shop/shared/components/ui/textarea'
import { cn } from '@/shop/shared/lib/utils'

type FieldKind = 'input' | 'textarea' | 'select'

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  label: string
  kind?: FieldKind
  type?: string
  placeholder?: string
  hint?: string
  required?: boolean
  disabled?: boolean
  options?: Array<{ value: string; label: string }>
  className?: string
  suffix?: ReactNode
  /** Optional input mask, e.g. groups of 4 digits for a card number. */
  format?: (value: string) => string
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'id'>
}

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  kind = 'input',
  type = 'text',
  placeholder,
  hint,
  required,
  disabled,
  options = [],
  className,
  suffix,
  format,
  inputProps,
}: FormFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn('space-y-1.5', className)}>
          <Label htmlFor={String(name)}>
            {label}
            {required && <span className="text-red-500"> *</span>}
          </Label>

          <div className="relative">
            {kind === 'textarea' ? (
              <Textarea
                id={String(name)}
                placeholder={placeholder}
                disabled={disabled}
                aria-invalid={!!fieldState.error}
                {...field}
                value={(field.value as string) ?? ''}
              />
            ) : kind === 'select' ? (
              <Select
                id={String(name)}
                disabled={disabled}
                aria-invalid={!!fieldState.error}
                {...field}
              >
                <option value="">اختر…</option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            ) : (
              <Input
                id={String(name)}
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                aria-invalid={!!fieldState.error}
                {...field}
                {...inputProps}
                onChange={(event) => field.onChange(format ? format(event.target.value) : event)}
                value={(field.value as string) ?? ''}
                className={cn(suffix && 'ps-10', inputProps?.className)}
              />
            )}
            {suffix && <div className="absolute inset-y-0 start-3 flex items-center text-muted-foreground">{suffix}</div>}
          </div>

          {fieldState.error ? (
            <p className="text-xs text-red-600" role="alert">
              {fieldState.error.message}
            </p>
          ) : hint ? (
            <p className="text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
      )}
    />
  )
}
