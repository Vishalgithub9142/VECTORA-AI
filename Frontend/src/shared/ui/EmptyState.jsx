export default function EmptyState({ icon, title, description, action, className }) {
  return (
    <div
      className={
        'flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong bg-surface-2/40 px-6 py-12 text-center ' +
        (className ?? '')
      }
    >
      {icon ? (
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-surface-3 text-brand">
          {icon}
        </span>
      ) : null}
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      {description ? <p className="max-w-sm text-[13px] leading-relaxed text-faint">{description}</p> : null}
      {action}
    </div>
  )
}
