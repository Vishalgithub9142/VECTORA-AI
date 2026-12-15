import { cn } from '../lib/cn'

const TONES = {
  brand: 'border-brand/35 bg-brand/12 text-brand-soft',
  success: 'border-success/30 bg-success/10 text-green-400',
  warning: 'border-warning/30 bg-warning/10 text-amber-400',
  danger: 'border-danger/30 bg-danger/10 text-red-400',
  accent: 'border-accent/30 bg-accent/10 text-violet-300',
  neutral: 'border-line-strong bg-white/5 text-muted',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide',
        TONES[tone] ?? TONES.neutral,
        className
      )}
    >
      {children}
    </span>
  )
}
