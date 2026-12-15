export default function RoadmapDay({ day, focus, tasks = [], last = false }) {
  return (
    <div className="relative flex gap-4 pb-5 last:pb-0">
      {!last && <span aria-hidden="true" className="absolute left-[15px] top-9 bottom-1 w-px bg-line-strong" />}

      <span className="relative z-10 mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand/25 bg-brand/[0.08] text-[11px] font-bold text-brand-soft">
        {day}
      </span>

      <div className="flex-1 rounded-2xl border border-line-strong/70 bg-surface-2 p-4">
        <h3 className="text-[13px] font-semibold text-ink">{focus}</h3>

        <ul className="mt-3 flex flex-col gap-2">
          {tasks.map((task, index) => (
            <li key={`${day}-${index}`} className="flex items-start gap-2.5">
              <span className="mt-[5px] grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-line-strong bg-surface">
                <span className="h-1 w-1 rounded-full bg-brand/70" />
              </span>
              <p className="text-[12.5px] leading-relaxed text-muted">{task}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
