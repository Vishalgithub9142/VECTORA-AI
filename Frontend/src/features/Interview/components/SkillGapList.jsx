const SEVERITY = {
  high: {
    label: 'High',
    row: 'border-danger/25 bg-danger/[0.07]',
    dot: 'bg-danger',
    text: 'text-red-400',
  },
  medium: {
    label: 'Medium',
    row: 'border-warning/25 bg-warning/[0.06]',
    dot: 'bg-warning',
    text: 'text-amber-400',
  },
  low: {
    label: 'Low',
    row: 'border-success/25 bg-success/[0.06]',
    dot: 'bg-success',
    text: 'text-green-400',
  },
}

const ORDER = { high: 0, medium: 1, low: 2 }

export default function SkillGapList({ gaps = [] }) {
  const sorted = [...gaps].sort((a, b) => (ORDER[a.severity] ?? 3) - (ORDER[b.severity] ?? 3))

  if (sorted.length === 0) {
    return (
      <div className="rounded-xl border border-success/25 bg-success/[0.06] p-3.5">
        <p className="text-[12.5px] font-medium text-green-400">No skill gaps detected</p>
        <p className="mt-1 text-[11px] leading-relaxed text-faint">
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
            className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${style.row}`}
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
