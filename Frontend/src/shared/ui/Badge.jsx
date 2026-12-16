import { cn } from '../lib/cn'

const TONES = {
  brand: 'border-brand/20 bg-brand/[0.07] text-brand-soft',
  success: 'border-success/20 bg-success/[0.08] text-success',
  warning: 'border-warning/20 bg-warning/[0.09] text-warning',
  danger: 'border-danger/20 bg-danger/[0.07] text-danger',
  accent: 'border-accent/20 bg-accent/[0.07] text-accent',
  neutral: 'border-line-strong bg-surface-2 text-muted',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide',
        TONES[tone] ?? TONES.neutral,
        className
      )}
    >
      {children}
    </span>
  )
}
