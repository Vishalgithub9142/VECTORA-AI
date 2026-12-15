import { useEffect, useState } from 'react'

const PALETTE = {
  strong: '#15803d',
  moderate: '#b45309',
  weak: '#be123c',
}

/**
 * Circular match-score indicator. Animates from 0 on mount.
 */
export default function ScoreRing({ score = 0, size = 76, stroke, caption, className }) {
  const [progress, setProgress] = useState(0)
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0))

  useEffect(() => {
    const frame = requestAnimationFrame(() => setProgress(safeScore))
    return () => cancelAnimationFrame(frame)
  }, [safeScore])

  const strokeWidth = stroke ?? Math.max(4, Math.round(size / 14))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const color = safeScore >= 75 ? PALETTE.strong : safeScore >= 50 ? PALETTE.moderate : PALETTE.weak

  return (
    <div className={className}>
      <div className="relative grid place-items-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f4e3da" strokeWidth={strokeWidth} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (progress / 100) * circumference}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-bold tabular-nums" style={{ color, fontSize: size / 4.2 }}>
            {safeScore}
            <span style={{ fontSize: size / 8 }}>%</span>
          </span>
        </div>
      </div>
      {caption && <p className="mt-1 text-center text-[11px] font-medium text-faint">{caption}</p>}
    </div>
  )
}
