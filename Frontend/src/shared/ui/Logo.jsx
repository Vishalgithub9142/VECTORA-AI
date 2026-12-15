import { cn } from '../lib/cn'

/**
 * Vectora AI mark — a spark inside a near-black rounded tile.
 * `showWordmark` adds the tracked-out wordmark for headers.
 */
export default function Logo({ size = 36, showWordmark = true, className }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        className="relative grid shrink-0 place-items-center rounded-[30%] bg-ink shadow-[0_10px_24px_-14px_rgba(22,17,15,0.85)]"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 24 24" width={size * 0.58} height={size * 0.58} fill="none" aria-hidden="true">
          <path
            d="M13.4 2.5 5.2 13.1c-.4.5 0 1.3.7 1.3h4.5l-1.6 6.6c-.15.65.7 1 1.05.45l8.1-10.9c.35-.5-.02-1.15-.63-1.15h-4.3l1.5-6.2c.15-.65-.7-1.03-1.06-.5Z"
            fill="#fff"
            fillOpacity="0.97"
          />
        </svg>
      </span>

      {showWordmark && (
        <span className="text-[15px] font-bold tracking-[0.16em] text-ink">
          VECTORA<span className="text-brand"> AI</span>
        </span>
      )}
    </span>
  )
}
