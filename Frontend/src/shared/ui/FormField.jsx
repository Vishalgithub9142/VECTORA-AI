import { useId, useState } from 'react'
import { cn } from '../lib/cn'

const controlClass = (hasError) =>
  cn(
    'w-full rounded-2xl border border-line-strong bg-surface-3/50 px-3.5 py-3 text-base text-ink outline-none transition-colors',
    'sm:py-2.5 sm:text-sm',
    'placeholder:text-faint/90 hover:border-[#dcc3b5]',
    'focus:border-brand/50 focus:bg-surface focus:ring-4 focus:ring-brand/10',
    hasError && 'border-danger/50 hover:border-danger/60 focus:border-danger/60 focus:ring-danger/10'
  )

function FieldShell({ id, label, hint, error, action, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        {label ? (
          <label htmlFor={id} className="text-[13px] font-medium text-ink/85">
            {label}
          </label>
        ) : (
          <span />
        )}
        {action}
      </div>

      {children}

      <div className="flex items-center justify-between gap-3">
        <p
          id={`${id}-message`}
          className={cn('text-xs leading-relaxed', error ? 'text-danger' : 'text-faint')}
          role={error ? 'alert' : undefined}
        >
          {error || hint}
        </p>
      </div>
    </div>
  )
}

export function TextField({ id, label, hint, error, className, ...props }) {
  const autoId = useId()
  const fieldId = id || autoId

  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error}>
      <input
        id={fieldId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={`${fieldId}-message`}
        className={cn(controlClass(Boolean(error)), className)}
        {...props}
      />
    </FieldShell>
  )
}

export function PasswordField({ id, label, hint, error, className, ...props }) {
  const autoId = useId()
  const fieldId = id || autoId
  const [visible, setVisible] = useState(false)

  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={`${fieldId}-message`}
          className={cn(controlClass(Boolean(error)), 'pr-11', className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-faint transition-colors hover:bg-ink/[0.05] hover:text-ink sm:right-1.5 sm:h-8 sm:w-8"
        >
          {visible ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2" strokeLinecap="round" />
              <path d="M9.9 5.2A9.8 9.8 0 0 1 12 5c5 0 9 4.5 9 7 0 .9-.6 2-1.6 3M6.3 6.8C3.9 8.4 3 10.4 3 12c0 2.5 4 7 9 7 1.3 0 2.5-.3 3.6-.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M3 12s3.6-7 9-7 9 7 9 7-3.6 7-9 7-9-7-9-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
    </FieldShell>
  )
}

export function TextAreaField({
  id,
  label,
  hint,
  error,
  className,
  counter,
  maxLength,
  value,
  ...props
}) {
  const autoId = useId()
  const fieldId = id || autoId

  return (
    <FieldShell
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      action={
        counter && Number.isFinite(maxLength) ? (
          <span
            className={cn(
              'text-[11px] font-medium tabular-nums',
              String(value ?? '').length > maxLength * 0.9 ? 'text-warning' : 'text-faint'
            )}
          >
            {String(value ?? '').length.toLocaleString()} / {maxLength.toLocaleString()}
          </span>
        ) : null
      }
    >
      <textarea
        id={fieldId}
        value={value}
        maxLength={maxLength}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={`${fieldId}-message`}
        className={cn(controlClass(Boolean(error)), 'resize-y leading-relaxed', className)}
        {...props}
      />
    </FieldShell>
  )
}
