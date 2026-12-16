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
        <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-line-strong bg-surface-2 p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/[0.07]">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-brand" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 13h8M8 17h5" strokeLinecap="round" />
            </svg>
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink" title={file.name}>{file.name}</p>
            <p className="mt-0.5 text-[11px] text-faint">{formatBytes(file.size)} · PDF document</p>
          </div>

          <div className="flex w-full shrink-0 items-center justify-end gap-0.5 sm:w-auto">
            <button
              type="button"
              onClick={openPicker}
              disabled={disabled}
              className="rounded-full px-2.5 py-1.5 text-[11px] font-medium text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={onRemove}
              disabled={disabled}
              aria-label="Remove resume"
              className="rounded-full p-2 text-faint transition-colors hover:bg-danger/[0.08] hover:text-danger"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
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
            'flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-7 text-center transition-colors sm:py-8',
            dragging
              ? 'border-brand/60 bg-brand/[0.06]'
              : error
                ? 'border-danger/40 bg-danger/[0.04] hover:border-danger/60'
                : 'border-line-strong bg-surface-2/70 hover:border-brand/40 hover:bg-surface-2'
          )}
        >
          <span className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-surface text-brand">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 15v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[13px] font-medium text-ink">
            Drop your resume here or <span className="text-brand">browse files</span>
          </span>
          <span className="text-[11px] text-faint">PDF only · up to 3 MB</span>
        </button>
      )}

      {error && (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
