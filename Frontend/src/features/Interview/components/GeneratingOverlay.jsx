import { useEffect, useState } from 'react'
import Spinner from '../../../shared/ui/Spinner'
import { cn } from '../../../shared/lib/cn'

const STEPS = [
  { title: 'Reading your resume', detail: 'Extracting skills, roles and experience' },
  { title: 'Matching against the role', detail: 'Comparing requirements with your profile' },
  { title: 'Drafting the questions', detail: 'Technical and behavioural, with model answers' },
  { title: 'Building your roadmap', detail: 'Sequencing what to study, day by day' },
]

export default function GeneratingOverlay() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, STEPS.length - 1))
    }, 5200)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-canvas/85 px-3 py-4 backdrop-blur-md sm:px-4">
      <div
        role="status"
        aria-live="polite"
        className="animate-fade-up max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-3xl border border-line-strong bg-surface p-5 shadow-[0_40px_100px_-30px_rgba(22,17,15,0.45)] sm:p-7"
      >
        <div className="flex items-center gap-3.5">
          <span className="bg-brand-gradient relative grid h-11 w-11 place-items-center rounded-2xl">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
              <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Z" />
              <path d="M18.5 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" opacity=".75" />
            </svg>
            <span className="absolute inset-0 animate-ping rounded-2xl bg-brand/20" />
          </span>
          <div>
            <h2 className="text-[15px] font-semibold text-ink">Building your interview strategy</h2>
            <p className="mt-0.5 text-xs text-muted">This usually takes 20–40 seconds.</p>
          </div>
        </div>

        <ol className="mt-6 flex flex-col gap-3.5">
          {STEPS.map((item, index) => {
            const done = index < step
            const active = index === step

            return (
              <li key={item.title} className="flex items-start gap-3">
                <span
                  className={cn(
                    'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[10px] font-bold transition-colors',
                    done && 'border-success/40 bg-success/[0.08] text-success',
                    active && 'border-brand/40 bg-brand/[0.08] text-brand-soft',
                    !done && !active && 'border-line-strong bg-surface-3 text-faint'
                  )}
                >
                  {done ? (
                    <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6">
                      <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : active ? (
                    <Spinner size="xs" />
                  ) : (
                    index + 1
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn('text-[13px] font-medium transition-colors', done || active ? 'text-ink' : 'text-faint')}>
                    {item.title}
                  </p>
                  <p className="text-[11px] leading-relaxed text-faint">{item.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="progress-track mt-6 h-1.5" />
        <p className="mt-3 text-center text-[11px] text-faint">Please keep this tab open.</p>
      </div>
    </div>
  )
}
