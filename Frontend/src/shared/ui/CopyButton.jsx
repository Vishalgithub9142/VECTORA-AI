import { cn } from '../lib/cn'
import { useToast } from './Toast'
import { useEffect, useRef, useState } from 'react'

// navigator.clipboard needs a secure context (and permission); fall back to the
// legacy selection trick so copying still works in embedded/HTTP previews.
async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // fall through
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-1000px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const succeeded = document.execCommand('copy')
    textarea.remove()
    return succeeded
  } catch {
    return false
  }
}

export default function CopyButton({ value, label = 'Copy', className }) {
  const toast = useToast()
  const [copied, setCopied] = useState(false)
  const timer = useRef()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const handleCopy = async () => {
    const succeeded = await copyText(String(value ?? ''))

    if (!succeeded) {
      toast.error('Copying to the clipboard was blocked by your browser')
      return
    }

    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : label}
      className={cn(
        'inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-brand/40 hover:text-brand sm:px-2.5 sm:py-1',
        copied && 'border-success/40 bg-success/[0.08] text-success hover:border-success/40 hover:text-success',
        className
      )}
    >
      {copied ? (
        <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="7" y="7" width="9" height="10" rx="2" />
          <path d="M13 4.5A1.5 1.5 0 0 0 11.5 3H5a2 2 0 0 0-2 2v8.5A1.5 1.5 0 0 0 4.5 15" strokeLinecap="round" />
        </svg>
      )}
      {copied ? 'Copied' : label}
    </button>
  )
}
