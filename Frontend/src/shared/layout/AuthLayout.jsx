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
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden border-r border-line bg-surface lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="bg-aurora absolute inset-0" />
        <div className="bg-grid absolute inset-0" />

        <div className="relative">
          <Logo size={40} />
        </div>

        <div className="relative max-w-md">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            AI INTERVIEW STUDIO
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-white xl:text-[2.75rem]">
            Walk into your next interview <span className="text-gradient">already prepared.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Paste a job description, upload your resume, and get a complete strategy in under a minute.
          </p>

          <ul className="mt-9 flex flex-col gap-5">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="flex gap-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-brand/30 bg-brand/10">
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-brand-soft" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{feature.title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-faint">{feature.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-line-strong bg-surface-2/70 p-5 backdrop-blur">
            <p className="text-[13px] leading-relaxed text-muted">
              “I used the roadmap for a week and the questions I got in the real interview were almost the same
              ones Vectora predicted.”
            </p>
            <div className="mt-3.5 flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-linear-to-br from-brand to-accent text-[11px] font-bold text-white">
                A
              </span>
              <span className="text-xs text-faint">Aarav · Frontend Engineer</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-[26rem]">
          <div className="mb-9 flex justify-center lg:hidden">
            <Logo size={38} />
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
