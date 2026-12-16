import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { useInterview } from '../hooks/useInterview.js'
import { useAuth } from '../../auth/hooks/useAuth.js'
import AppShell from '../../../shared/layout/AppShell.jsx'
import Badge from '../../../shared/ui/Badge.jsx'
import Button from '../../../shared/ui/Button.jsx'
import EmptyState from '../../../shared/ui/EmptyState.jsx'
import Skeleton from '../../../shared/ui/Skeleton.jsx'
import { TextAreaField } from '../../../shared/ui/FormField.jsx'
import { formatBytes } from '../../../shared/lib/format.js'
import ResumeDropzone from '../components/ResumeDropzone.jsx'
import ReportCard from '../components/ReportCard.jsx'
import GeneratingOverlay from '../components/GeneratingOverlay.jsx'

const MAX_JOB_DESCRIPTION = 20000
const MAX_SELF_DESCRIPTION = 10000
const MAX_RESUME_BYTES = 3 * 1024 * 1024

const SparkIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Z" />
    <path d="M18.5 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" opacity=".7" />
  </svg>
)

const FormStep = ({ number, title, badge, description, children }) => (
  <section className="flex flex-col gap-3">
    <div className="flex items-start gap-2.5 sm:gap-3">
      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand/20 bg-brand/[0.07] text-[11px] font-bold text-brand-soft">
        {number}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="text-sm font-semibold text-ink">{title}</h3>
          {badge}
        </div>
        {description ? <p className="mt-0.5 text-xs leading-relaxed text-faint">{description}</p> : null}
      </div>
    </div>
    {children}
  </section>
)

const DELIVERABLES = [
  { title: 'Match score', detail: 'A 0–100 read on how well you fit the role' },
  { title: 'Question bank', detail: 'Technical and behavioural, with model answers' },
  { title: 'Skill gap report', detail: 'Every missing requirement, ranked by severity' },
  { title: 'Prep roadmap', detail: 'A day-by-day plan you can actually follow' },
  { title: 'Tailored resume', detail: 'A PDF re-written for this specific role' },
]

const TIPS = [
  'Paste the whole posting — responsibilities and requirements carry the most signal.',
  'Keep your resume to one or two pages so the AI can read every line.',
  'Add a short self-description for context your resume leaves out.',
]

const Home = () => {
  const { user } = useAuth()
  const { loading, generating, reports, error, generateReport, getReports } = useInterview()
  const navigate = useNavigate()
  const formRef = useRef(null)

  const [jobDescription, setJobDescription] = useState('')
  const [selfDescription, setSelfDescription] = useState('')
  const [resumeFile, setResumeFile] = useState(null)
  const [errors, setErrors] = useState({})

  const clearError = (field) => setErrors((current) => ({ ...current, [field]: undefined }))

  const handleSelectFile = (file) => {
    if (!file) return
    const looksLikePdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)

    if (!looksLikePdf) {
      setErrors((current) => ({ ...current, resume: 'Only PDF files are accepted.' }))
      return
    }
    if (file.size > MAX_RESUME_BYTES) {
      setErrors((current) => ({
        ...current,
        resume: `That file is ${formatBytes(file.size)} — the maximum size is 3 MB.`,
      }))
      return
    }

    setResumeFile(file)
    clearError('resume')
  }

  const validate = () => {
    const next = {}
    const trimmed = jobDescription.trim()

    if (!trimmed) next.jobDescription = 'Paste the job description you are targeting.'
    else if (trimmed.length < 40) next.jobDescription = 'Add a little more detail — at least 40 characters.'
    if (!resumeFile) next.resume = 'Upload your resume as a PDF to continue.'

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (generating) return

    if (!validate()) {
      formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
      return
    }

    const created = await generateReport({
      jobDescription: jobDescription.trim(),
      selfDescription: selfDescription.trim(),
      resumeFile,
    })

    if (created?._id) {
      navigate(`/interview/${created._id}`)
    }
  }

  const firstName = user?.username?.split(/[\s._-]/)[0] || 'there'
  const showListSkeleton = loading && reports.length === 0

  return (
    <AppShell>
      {generating && <GeneratingOverlay />}

      <header className="animate-fade-up">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft">
              <span className="bg-brand-gradient h-1.5 w-1.5 rounded-full" />
              Interview studio
            </p>
            <h1 className="mt-3 text-[26px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[38px]">
              Hi {firstName}, let&apos;s build your <span className="text-gradient">next strategy</span>
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:mt-3">
              Give the AI a job description and your resume. You&apos;ll get questions, a skill-gap report and a
              preparation plan tailored to the role.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-[11px] text-muted shadow-[0_1px_2px_rgba(22,17,15,0.04)] sm:px-3.5 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_0_3px_rgba(21,128,61,0.12)]" />
            AI engine ready · ~30s per plan
          </div>
        </div>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* ── New strategy form ── */}
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="card animate-fade-up overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/[0.07] text-brand-soft">
                <SparkIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-ink">New strategy</h2>
                <p className="text-[11px] text-faint">Three quick inputs — that&apos;s all it takes.</p>
              </div>
            </div>
            <Badge tone="brand" className="max-sm:hidden">
              Free
            </Badge>
          </div>

          <div className="flex flex-col gap-6 p-4 sm:gap-7 sm:p-6">
            <FormStep
              number="1"
              title="The role you're targeting"
              badge={<Badge tone="brand">Required</Badge>}
              description="Paste the full posting. The more detail, the sharper the questions."
            >
              <TextAreaField
                id="jobDescription"
                label="Job description"
                placeholder="Senior Frontend Engineer at Acme — 5+ years with React, TypeScript and large-scale design systems…"
                value={jobDescription}
                onChange={(event) => {
                  setJobDescription(event.target.value)
                  clearError('jobDescription')
                }}
                error={errors.jobDescription}
                maxLength={MAX_JOB_DESCRIPTION}
                counter
                rows={7}
                className="max-sm:h-44"
                disabled={generating}
              />
            </FormStep>

            <div className="hairline h-px" />

            <FormStep
              number="2"
              title="Your resume"
              badge={<Badge tone="brand">Required</Badge>}
              description="We read the PDF text to understand your experience — files are never shared."
            >
              <ResumeDropzone
                file={resumeFile}
                onSelect={handleSelectFile}
                onRemove={() => setResumeFile(null)}
                error={errors.resume}
                disabled={generating}
              />
            </FormStep>

            <div className="hairline h-px" />

            <FormStep
              number="3"
              title="Anything else we should know"
              badge={<Badge>Optional</Badge>}
              description="Career goals, projects you're proud of, or areas you want to improve."
            >
              <TextAreaField
                id="selfDescription"
                label="Self description"
                placeholder="I've spent four years building React dashboards. I want to move toward platform and design-system work…"
                value={selfDescription}
                onChange={(event) => setSelfDescription(event.target.value)}
                maxLength={MAX_SELF_DESCRIPTION}
                counter
                rows={4}
                disabled={generating}
              />
            </FormStep>
          </div>

          <div className="flex flex-col gap-3 border-t border-line bg-surface-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-[11px] leading-relaxed text-faint">
              Your resume is used only to generate this report and stays tied to your account.
            </p>
            <Button type="submit" loading={generating} icon={SparkIcon} className="w-full sm:w-auto">
              {generating ? 'Generating…' : 'Generate strategy'}
            </Button>
          </div>
        </form>

        {/* ── Sidebar ── */}
        <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="card p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-ink">What you&apos;ll get</h2>
            <ul className="mt-4 flex flex-col gap-3.5">
              {DELIVERABLES.map((item) => (
                <li key={item.title} className="flex gap-2.5">
                  <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand/[0.12] text-brand">
                    <svg viewBox="0 0 20 20" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-ink">{item.title}</p>
                    <p className="text-[11px] leading-relaxed text-faint">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-brand/15 bg-linear-to-br from-accent/[0.07] via-brand/[0.05] to-ember/[0.06] p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-ember" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M9.5 18h5M12 3v1.5M18.4 5.6l-1 1M21 12h-1.5M4.6 5.6l1 1M3 12h1.5" strokeLinecap="round" />
                <path d="M12 8a4 4 0 0 0-2.3 7.3c.4.3.6.7.6 1.2v.5h3.4v-.5c0-.5.2-.9.6-1.2A4 4 0 0 0 12 8Z" />
              </svg>
              Tips for a stronger plan
            </h2>
            <ul className="mt-3.5 flex flex-col gap-2.5">
              {TIPS.map((tip) => (
                <li key={tip} className="flex gap-2 text-[12px] leading-relaxed text-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ── Recent plans ── */}
      <section className="mt-10 sm:mt-12">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-x-3 gap-y-2 sm:items-center">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold tracking-tight text-ink">Recent plans</h2>
            {!loading && reports.length > 0 && <Badge>{reports.length}</Badge>}
          </div>
          {!loading && reports.length > 0 && (
            <button
              type="button"
              onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              className="-mr-2 rounded-full px-2 py-1.5 text-[11px] font-medium text-faint transition-colors hover:text-ink sm:text-xs"
            >
              Create a new plan ↑
            </button>
          )}
        </div>

        {error && !loading ? (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-danger/25 bg-danger/[0.05] px-4 py-3 text-[13px] text-danger"
          >
            <span>{error}</span>
            <Button variant="secondary" size="sm" onClick={getReports}>
              Try again
            </Button>
          </div>
        ) : showListSkeleton ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2.5">
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <Skeleton className="h-[54px] w-[54px] rounded-full" />
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : reports.length === 0 ? (
          <EmptyState
            icon={<SparkIcon className="h-5 w-5" />}
            title="No strategies yet"
            description="Your generated interview plans will live here. Fill in the form above to create your first one."
            action={
              <Button
                variant="secondary"
                size="sm"
                className="mt-1"
                onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              >
                Start with a job description
              </Button>
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <ReportCard
                key={report._id}
                report={report}
                onOpen={() => navigate(`/interview/${report._id}`)}
              />
            ))}
          </div>
        )}
      </section>
    </AppShell>
  )
}

export default Home
