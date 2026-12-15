import { useRef, useState } from 'react'
import { cn } from '../../../shared/lib/cn'
import { formatBytes } from '../../../shared/lib/format'

export default function ResumeDropzone({ file, onSelect, onRemove, error, disabled }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const openPicker = () => {
    if (!disabled) inputRef.current?.click()
  }

  const handleFiles = (fileList) => {
    const picked = fileList?.[0]
    if (picked) onSelect(picked)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setDragging(false)
    if (disabled) return
    handleFiles(event.dataTransfer.files)
  }

  return (
    <div>
      <input
        ref={inputRef}
        id="resume"
        name="resume"
        type="file"
        accept="application/pdf,.pdf"
        className="sr-only"
        disabled={disabled}
        onChange={(event) => {
          const picked = event.target.files?.[0]
          event.target.value = ''
          if (picked) onSelect(picked)
        }}
      />

      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-line-strong bg-surface-3/50 p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand/30 bg-brand/10">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-brand" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 13h8M8 17h5" strokeLinecap="round" />
            </svg>
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink">{file.name}</p>
            <p className="mt-0.5 text-[11px] text-faint">{formatBytes(file.size)} · PDF document</p>
          </div>

          <button
            type="button"
            onClick={openPicker}
            disabled={disabled}
            className="rounded-lg px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:bg-white/5 hover:text-ink"
          >
            Replace
          </button>
          <button
            type="button"
            onClick={onRemove}
            disabled={disabled}
            aria-label="Remove resume"
            className="rounded-lg p-1.5 text-faint transition-colors hover:bg-danger/10 hover:text-red-400"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={openPicker}
          onDragOver={(event) => {
            event.preventDefault()
            if (!disabled) setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          disabled={disabled}
          className={cn(
            'flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-8 text-center transition-colors',
            dragging
              ? 'border-brand/70 bg-brand/10'
              : error
                ? 'border-danger/50 bg-danger/5 hover:border-danger/70'
                : 'border-line-strong bg-surface-3/40 hover:border-brand/45 hover:bg-surface-3/70'
          )}
        >
          <span className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-surface-3 text-brand">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 15v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[13px] font-medium text-ink">
            Drop your resume here or <span className="text-brand-soft">browse files</span>
          </span>
          <span className="text-[11px] text-faint">PDF only · up to 3 MB</span>
        </button>
      )}

      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
