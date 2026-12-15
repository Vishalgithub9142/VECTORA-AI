const SEVERITY = {
  high: {
    label: 'High',
    row: 'border-danger/20 bg-danger/[0.05]',
    dot: 'bg-danger',
    text: 'text-danger',
  },
  medium: {
    label: 'Medium',
    row: 'border-warning/20 bg-warning/[0.06]',
    dot: 'bg-warning',
    text: 'text-warning',
  },
  low: {
    label: 'Low',
    row: 'border-success/20 bg-success/[0.05]',
    dot: 'bg-success',
    text: 'text-success',
  },
}

const ORDER = { high: 0, medium: 1, low: 2 }

export default function SkillGapList({ gaps = [] }) {
  const sorted = [...gaps].sort((a, b) => (ORDER[a.severity] ?? 3) - (ORDER[b.severity] ?? 3))

  if (sorted.length === 0) {
    return (
      <div className="rounded-2xl border border-success/20 bg-success/[0.05] p-3.5">
        <p className="text-[12.5px] font-medium text-success">No skill gaps detected</p>
        <p className="mt-1 text-[11px] leading-relaxed text-muted">
          Your profile covers everything the job description asks for.
        </p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {sorted.map((gap) => {
        const style = SEVERITY[gap.severity] ?? SEVERITY.low

        return (
          <li
            key={gap.skill}
            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 ${style.row}`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
              <span className="truncate text-[12.5px] font-medium text-ink">{gap.skill}</span>
            </span>
            <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wide ${style.text}`}>{style.label}</span>
          </li>
        )
      })}
    </ul>
  )
}
