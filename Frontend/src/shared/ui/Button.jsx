import { cn } from '../lib/cn'
import Spinner from './Spinner'

const VARIANTS = {
  primary:
    'bg-brand-gradient text-white shadow-[0_14px_30px_-16px_rgba(214,51,108,0.85)] hover:brightness-[1.07] hover:shadow-[0_18px_38px_-16px_rgba(214,51,108,0.95)]',
  secondary:
    'border border-line-strong bg-surface text-ink shadow-[0_1px_2px_rgba(22,17,15,0.05)] hover:border-brand/35 hover:bg-surface-2',
  outline:
    'border border-line-strong bg-transparent text-muted hover:border-ink/20 hover:bg-surface-2 hover:text-ink',
  ghost: 'bg-transparent text-muted hover:bg-ink/[0.05] hover:text-ink',
  danger:
    'border border-danger/25 bg-danger/[0.08] text-danger hover:border-danger/45 hover:bg-danger/[0.14]',
}

const SIZES = {
  sm: 'h-10 gap-1.5 px-4 text-[13px] sm:h-9',
  md: 'h-11 gap-2 px-5 text-sm sm:h-10',
  lg: 'h-12 gap-2.5 px-7 text-sm',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon: Icon,
  className,
  children,
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200',
        'active:scale-[0.985] disabled:pointer-events-none disabled:opacity-55',
        VARIANTS[variant] ?? VARIANTS.primary,
        SIZES[size] ?? SIZES.md,
        className
      )}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  )
}
