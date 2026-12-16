import { cn } from '../../../shared/lib/cn'
import CopyButton from '../../../shared/ui/CopyButton'

export default function QuestionCard({ domId, index, question, intention, answer, open, onToggle }) {
  return (
    <article
      className={cn(
        'overflow-hidden rounded-2xl border transition-colors duration-200',
        open
          ? 'border-brand/25 bg-surface-2'
          : 'border-line-strong/70 bg-surface-2/60 hover:border-line-strong'
      )}
    >
      <h3>
        <button
          type="button"
          id={`${domId}-trigger`}
          aria-expanded={open}
          aria-controls={`${domId}-panel`}
          onClick={onToggle}
          className="flex w-full items-start gap-3 px-4 py-3.5 text-left"
        >
          <span className="mt-0.5 shrink-0 rounded-full border border-brand/20 bg-brand/[0.08] px-2 py-0.5 text-[10px] font-bold text-brand-soft">
            Q{index + 1}
          </span>
          <span className="flex-1 text-[13px] font-medium leading-relaxed break-words text-ink">{question}</span>
          <svg
            viewBox="0 0 20 20"
            className={cn('mt-0.5 h-4 w-4 shrink-0 text-faint transition-transform duration-200', open && 'rotate-180')}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>

      {open && (
        <div
          id={`${domId}-panel`}
          role="region"
          aria-labelledby={`${domId}-trigger`}
          className="animate-fade-up flex flex-col gap-3 px-4 pb-4"
        >
          <div className="rounded-xl border border-warning/20 bg-warning/[0.06] p-3">
            <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-warning">
              <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="10" cy="10" r="7.5" />
                <path d="M10 6.2v4.6M10 13.6v.2" strokeLinecap="round" />
              </svg>
              Why they ask it
            </p>
            <p className="text-[12.5px] leading-relaxed text-muted">{intention}</p>
          </div>

          <div className="rounded-xl border border-success/20 bg-success/[0.05] p-3">
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-success">
                <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Model answer
              </p>
              <CopyButton value={answer} />
            </div>
            <p className="whitespace-pre-line text-[12.5px] leading-relaxed break-words text-muted">{answer}</p>
          </div>
        </div>
      )}
    </article>
  )
}
