import Badge from '../../../shared/ui/Badge'
import ScoreRing from '../../../shared/ui/ScoreRing'
import { formatDate, formatRelativeDate } from '../../../shared/lib/format'

const VERDICT = {
  strong: { label: 'Strong match', tone: 'success' },
  moderate: { label: 'Moderate match', tone: 'warning' },
  weak: { label: 'Needs work', tone: 'danger' },
}

function verdictFor(score) {
  if (score >= 75) return VERDICT.strong
  if (score >= 50) return VERDICT.moderate
  return VERDICT.weak
}

export default function ReportCard({ report, onOpen }) {
  const score = Math.max(0, Math.min(100, Number(report.matchScore) || 0))
  const verdict = verdictFor(score)

  return (
    <button
      type="button"
      onClick={onOpen}
      id={`report-card-${report._id}`}
      className="group card flex w-full flex-col gap-4 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-surface-3/50 hover:shadow-[0_18px_40px_-24px_rgba(224,64,123,0.7)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink">
            {report.title || 'Interview strategy'}
          </p>
          <p className="mt-1.5 text-xs text-faint" title={formatDate(report.createdAt)}>
            {report.createdAt ? `Created ${formatRelativeDate(report.createdAt)}` : 'Recently created'}
          </p>
        </div>
        <ScoreRing score={score} size={54} stroke={4} className="shrink-0" />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5">
        <Badge tone={verdict.tone}>{verdict.label}</Badge>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-faint transition-colors group-hover:text-brand-soft">
          View strategy
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 10h11M11 6l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </button>
  )
}
