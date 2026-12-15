import { cn } from '../lib/cn'
import Spinner from './Spinner'

const VARIANTS = {
  primary:
    'bg-linear-to-r from-brand to-brand-strong text-white shadow-[0_10px_30px_-12px_rgba(224,64,123,0.9)] hover:shadow-[0_14px_38px_-12px_rgba(224,64,123,0.95)] hover:brightness-110',
  secondary:
    'border border-line-strong bg-surface-3 text-ink hover:border-brand/45 hover:bg-[#1f2a3d]',
  outline:
    'border border-line-strong bg-transparent text-muted hover:border-line-strong hover:bg-white/5 hover:text-ink',
  ghost: 'bg-transparent text-muted hover:bg-white/5 hover:text-ink',
  danger:
    'border border-danger/30 bg-danger/10 text-red-300 hover:border-danger/50 hover:bg-danger/20',
}

const SIZES = {
  sm: 'h-9 gap-1.5 px-3.5 text-[13px]',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2.5 px-6 text-sm',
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
        'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200',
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
