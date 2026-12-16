import Logo from '../ui/Logo'

const FEATURES = [
  {
    title: 'Role-specific questions',
    detail: 'Technical and behavioural questions built from the job description — with the intent behind each one.',
  },
  {
    title: 'Honest skill gap analysis',
    detail: 'See exactly which requirements you are missing and how serious each gap is.',
  },
  {
    title: 'A roadmap you can follow',
    detail: 'A day-by-day preparation plan, plus a resume re-written for the role.',
  },
]

export default function AuthLayout({ children }) {
  return (
    <div className="bg-page-gradient min-h-dvh p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-4 lg:p-5">
      <div className="mx-auto flex min-h-[calc(100dvh-1rem)] max-w-[1440px] overflow-hidden rounded-[22px] bg-canvas shadow-[0_50px_120px_-50px_rgba(28,6,24,0.75)] sm:min-h-[calc(100dvh-2rem)] sm:rounded-[32px] lg:min-h-[calc(100dvh-2.5rem)]">
        {/* ── Brand panel ── */}
        <aside className="relative hidden w-[54%] shrink-0 flex-col justify-between overflow-hidden p-10 lg:flex xl:p-14">
          <div aria-hidden="true" className="bg-aurora absolute inset-0" />

          <div className="relative">
            <Logo size={40} />
          </div>

          <div className="relative max-w-lg py-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur">
              <span className="bg-brand-gradient h-1.5 w-1.5 rounded-full" />
              AI interview studio
            </p>

            <h1 className="mt-6 text-[2.8rem] font-bold leading-[1.05] tracking-tight text-ink xl:text-[3.3rem]">
              Walk into your next interview
              <span className="text-gradient block">already prepared.</span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Paste a job description, upload your resume, and get a complete strategy in under a minute.
            </p>

            <ul className="mt-9 flex flex-col gap-5">
              {FEATURES.map((feature) => (
                <li key={feature.title} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/[0.07]">
                    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-brand-soft" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{feature.title}</p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{feature.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <figure className="rounded-3xl border border-line-strong bg-surface/85 p-5 shadow-[0_20px_50px_-32px_rgba(22,17,15,0.5)] backdrop-blur">
              <div className="mb-2.5 flex items-center gap-1 text-[11px] font-semibold text-ink">
                <span className="text-ember">★★★★★</span>
                <span className="text-faint">5.0 / 5.0</span>
              </div>
              <blockquote className="text-[13px] leading-relaxed text-muted">
                “I used the roadmap for a week and the questions I got in the real interview were almost the same
                ones Vectora predicted.”
              </blockquote>
              <figcaption className="mt-3.5 flex items-center gap-2.5">
                <span className="bg-brand-gradient grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold text-white">
                  A
                </span>
                <span className="text-xs text-faint">Aarav · Frontend Engineer</span>
              </figcaption>
            </figure>
          </div>
        </aside>

        {/* ── Form panel ── */}
        <main className="flex flex-1 items-center justify-center border-line bg-surface px-4 py-10 sm:px-8 sm:py-12 lg:border-l">
          <div className="w-full max-w-[26rem]">
            <div className="mb-8 flex justify-center sm:mb-9 lg:hidden">
              <Logo size={36} />
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
