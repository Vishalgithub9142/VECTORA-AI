import { useCallback, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useInterview } from '../hooks/useInterview.js'
import AppShell from '../../../shared/layout/AppShell.jsx'
import Badge from '../../../shared/ui/Badge.jsx'
import Button from '../../../shared/ui/Button.jsx'
import EmptyState from '../../../shared/ui/EmptyState.jsx'
import ScoreRing from '../../../shared/ui/ScoreRing.jsx'
import Skeleton from '../../../shared/ui/Skeleton.jsx'
import QuestionCard from '../components/QuestionCard.jsx'
import RoadmapDay from '../components/RoadmapDay.jsx'
import SkillGapList from '../components/SkillGapList.jsx'
import { cn } from '../../../shared/lib/cn'
import { formatDate, formatRelativeDate } from '../../../shared/lib/format.js'

const BrainIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <path d="M9.5 3.5a3 3 0 0 0-3 3v.6A3 3 0 0 0 5 10a3 3 0 0 0 1.2 2.4A3 3 0 0 0 5.5 14a3 3 0 0 0 1.6 2.7A3 3 0 0 0 9.5 20.5c1 0 2-.5 2.5-1.3V4.8c-.5-.8-1.5-1.3-2.5-1.3Z" strokeLinejoin="round" />
    <path d="M14.5 3.5a3 3 0 0 1 3 3v.6A3 3 0 0 1 19 10a3 3 0 0 1-1.2 2.4A3 3 0 0 1 18.5 14a3 3 0 0 1-1.6 2.7 3 3 0 0 1-2.4 3.8c-1 0-2-.5-2.5-1.3V4.8c.5-.8 1.5-1.3 2.5-1.3Z" strokeLinejoin="round" />
  </svg>
)

const PersonIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <path d="M17 20h4v-1.5a3 3 0 0 0-2.2-2.9M13 20H3v-1.5a3 3 0 0 1 2.2-2.9M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 4.2a4 4 0 0 1 0 7.6M21 20v-1.5a3 3 0 0 0-2-2.8M8 4.2a4 4 0 0 0 0 7.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const RouteIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <circle cx="6" cy="18" r="2.5" />
    <circle cx="18" cy="6" r="2.5" />
    <path d="M8.5 18H15a3.5 3.5 0 0 0 0-7h-6a3.5 3.5 0 0 1 0-7h1" strokeLinecap="round" strokeDasharray="3 3" />
  </svg>
)

const DownloadIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const TABS = [
  { id: 'technical', label: 'Technical', icon: BrainIcon, key: 'technicalQuestion' },
  { id: 'behavioural', label: 'Behavioural', icon: PersonIcon, key: 'behaviouralQuestion' },
  { id: 'roadmap', label: 'Roadmap', icon: RouteIcon, key: 'preparationPlan' },
]

function verdictFor(score) {
  if (score >= 75) return { label: 'Strong match', tone: 'success' }
  if (score >= 50) return { label: 'Moderate match', tone: 'warning' }
  return { label: 'Needs work', tone: 'danger' }
}

const InterviewSkeleton = () => (
  <div>
    <Skeleton className="h-3 w-24" />
    <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <Skeleton className="h-[52px] w-[52px] rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-56 sm:w-80" />
          <Skeleton className="h-3 w-40" />
        </div>
      </div>
      <Skeleton className="h-10 w-full rounded-xl sm:w-40" />
    </div>

    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="card overflow-hidden">
        <div className="flex gap-2 border-b border-line px-3 py-2.5">
          <Skeleton className="h-9 w-20 sm:w-28" />
          <Skeleton className="h-9 w-20 sm:w-28" />
          <Skeleton className="h-9 w-16 sm:w-24" />
        </div>
        <div className="space-y-3 p-4">
          {[0, 1, 2, 3].map((item) => (
            <Skeleton key={item} className="h-14 w-full" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  </div>
)

const Interview = () => {
  const { report, loading, error, downloading, getResumePdf, getReportById } = useInterview()
  const { interviewId } = useParams()
  const [activeTab, setActiveTab] = useState('technical')
  const [openQuestions, setOpenQuestions] = useState(() => new Set())

  const technical = report?.technicalQuestion ?? []
  const behavioural = report?.behaviouralQuestion ?? []
  const roadmap = report?.preparationPlan ?? []
  const gaps = report?.skillGap ?? []

  const counts = useMemo(
    () => ({ technical: technical.length, behavioural: behavioural.length, roadmap: roadmap.length }),
    [technical.length, behavioural.length, roadmap.length]
  )

  const toggleQuestion = useCallback((key) => {
    setOpenQuestions((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }, [])

  const activeQuestions = activeTab === 'technical' ? technical : activeTab === 'behavioural' ? behavioural : []

  const allOpen = activeQuestions.length > 0 && activeQuestions.every((_, index) => openQuestions.has(`${activeTab}-${index}`))

  const toggleAll = () => {
    const keys = activeQuestions.map((_, index) => `${activeTab}-${index}`)
    setOpenQuestions((current) => {
      const next = new Set(current)
      if (allOpen) keys.forEach((key) => next.delete(key))
      else keys.forEach((key) => next.add(key))
      return next
    })
  }

  const onTabKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const index = TABS.findIndex((tab) => tab.id === activeTab)
    const offset = event.key === 'ArrowRight' ? 1 : TABS.length - 1
    const nextTab = TABS[(index + offset) % TABS.length]
    setActiveTab(nextTab.id)
    document.getElementById(`tab-${nextTab.id}`)?.focus()
  }

  if (loading) {
    return (
      <AppShell>
        <InterviewSkeleton />
      </AppShell>
    )
  }

  if (error || !report) {
    return (
      <AppShell>
        <div className="mx-auto max-w-lg py-16 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-line-strong bg-surface text-brand">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5V13M12 16.5v.3" strokeLinecap="round" />
            </svg>
          </span>
          <h1 className="mt-5 text-xl font-bold text-ink">This plan isn&apos;t available</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {error || 'The report could not be found. It may have been deleted, or it belongs to another account.'}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Button variant="secondary" onClick={() => getReportById(interviewId)}>
              Try again
            </Button>
            <Link
              to="/home"
              className="inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              Back to dashboard
            </Link>
          </div>
        </div>
      </AppShell>
    )
  }

  const score = Math.max(0, Math.min(100, Number(report.matchScore) || 0))
  const verdict = verdictFor(score)
  const countFor = (id) => (id === 'roadmap' ? `${counts.roadmap}d` : counts[id])

  return (
    <AppShell>
      <Link
        to="/home"
        className="-ml-1 inline-flex items-center gap-1.5 rounded-full px-1.5 py-1 text-xs font-medium text-muted transition-colors hover:text-ink"
      >
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M11 5 6 10l5 5M6 10h9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All plans
      </Link>

      <header className="mt-3 flex flex-col gap-4 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
        <div className="min-w-0">
          <div className="flex items-start gap-3 sm:gap-4">
            <ScoreRing score={score} size={52} stroke={5} className="shrink-0" />
            <div className="min-w-0">
              <h1 className="text-[17px] font-bold leading-snug tracking-tight break-words text-ink sm:text-2xl">
                {report.title || 'Interview strategy'}
              </h1>
              <p className="mt-1 text-[11px] leading-relaxed text-muted sm:text-xs" title={formatDate(report.createdAt)}>
                {report.createdAt
                  ? `Generated ${formatRelativeDate(report.createdAt)} · ${formatDate(report.createdAt)}`
                  : 'Generated just now'}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone={verdict.tone}>{verdict.label}</Badge>
            <Badge>{counts.technical} technical</Badge>
            <Badge>{counts.behavioural} behavioural</Badge>
            <Badge>{counts.roadmap}-day plan</Badge>
          </div>
        </div>

        <Button
          onClick={() => getResumePdf(interviewId)}
          loading={downloading}
          icon={DownloadIcon}
          className="w-full shrink-0 sm:w-auto"
        >
          {downloading ? 'Preparing PDF…' : 'Download resume'}
        </Button>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* ── Questions / roadmap ── */}
        <div className="card overflow-hidden">
          <div role="tablist" aria-label="Interview strategy sections" className="scrollbar-none flex gap-1 overflow-x-auto border-b border-line px-1.5 sm:px-2">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id

              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={active}
                  aria-controls={`panel-${id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveTab(id)}
                  onKeyDown={onTabKeyDown}
                  className={cn(
                    'relative flex flex-1 snap-start items-center justify-center gap-2 whitespace-nowrap border-b-2 px-1.5 py-3 text-[13px] font-medium transition-colors sm:flex-none sm:justify-start sm:px-3',
                    active ? 'border-brand text-ink' : 'border-transparent text-muted hover:text-ink'
                  )}
                >
                  <Icon className={cn('hidden h-4 w-4 sm:block', active ? 'text-brand' : 'text-faint')} />
                  {label}
                  <span
                    className={cn(
                      'hidden rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums sm:inline',
                      active ? 'bg-brand/[0.12] text-brand-soft' : 'bg-ink/[0.05] text-faint'
                    )}
                  >
                    {countFor(id)}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            className="p-4 sm:p-5"
          >
            {activeTab !== 'roadmap' ? (
              <>
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <p className="text-[11px] text-faint">
                    {activeQuestions.length} question{activeQuestions.length === 1 ? '' : 's'} · tap to reveal the intent and model answer
                  </p>
                  {activeQuestions.length > 0 && (
                    <button
                      type="button"
                      onClick={toggleAll}
                      className="-my-1 ml-auto shrink-0 rounded-full px-2 py-1 text-[11px] font-medium text-muted underline decoration-line-strong underline-offset-2 transition-colors hover:text-ink hover:decoration-brand/50 sm:no-underline"
                    >
                      {allOpen ? 'Collapse all' : 'Expand all'}
                    </button>
                  )}
                </div>

                {activeQuestions.length === 0 ? (
                  <EmptyState
                    icon={<BrainIcon className="h-5 w-5" />}
                    title="No questions in this section"
                    description="This part of the strategy came back empty. Regenerate the plan with a more detailed job description."
                  />
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {activeQuestions.map((question, index) => {
                      const key = `${activeTab}-${index}`

                      return (
                        <QuestionCard
                          key={key}
                          domId={`${activeTab}-q${index}`}
                          index={index}
                          question={question.question}
                          intention={question.intention}
                          answer={question.answer}
                          open={openQuestions.has(key)}
                          onToggle={() => toggleQuestion(key)}
                        />
                      )
                    })}
                  </div>
                )}
              </>
            ) : roadmap.length === 0 ? (
              <EmptyState
                icon={<RouteIcon className="h-5 w-5" />}
                title="No roadmap yet"
                description="The preparation plan is generated alongside your questions. Try regenerating the report."
              />
            ) : (
              <div>
                {roadmap.map((entry, index) => (
                  <RoadmapDay
                    key={`${entry.day}-${index}`}
                    day={entry.day}
                    focus={entry.focus}
                    tasks={entry.task ?? []}
                    last={index === roadmap.length - 1}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Sidebar ── */}
        <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="card p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink">Skill gaps</h2>
              <span className="rounded-full bg-ink/[0.05] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-faint">
                {gaps.length}
              </span>
            </div>

            <SkillGapList gaps={gaps} />
          </div>

          <div className="rounded-3xl border border-brand/20 bg-linear-to-br from-accent/[0.07] via-brand/[0.06] to-ember/[0.07] p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-ink">Next step</h2>
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
              Generate a resume rewritten for this role — ATS-friendly and ready to send.
            </p>
            <Button
              variant="secondary"
              onClick={() => getResumePdf(interviewId)}
              loading={downloading}
              icon={DownloadIcon}
              className="mt-4 w-full"
            >
              {downloading ? 'Preparing PDF…' : 'Download tailored resume'}
            </Button>
            <p className="mt-2.5 text-center text-[11px] text-faint">Takes about 20–30 seconds.</p>
          </div>
        </aside>
      </div>
    </AppShell>
  )
}

export default Interview
