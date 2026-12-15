import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { cn } from '../lib/cn'

const ToastContext = createContext(null)

const TONE = {
  success: { bar: 'bg-success', icon: '✓', role: 'status' },
  error: { bar: 'bg-danger', icon: '!', role: 'alert' },
  info: { bar: 'bg-accent', icon: 'i', role: 'status' },
}

let counter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const push = useCallback(
    (message, tone = 'info') => {
      if (!message) return
      counter += 1
      const id = counter
      setToasts((current) => [...current.slice(-2), { id, message, tone }])
      window.setTimeout(() => dismiss(id), 5200)
    },
    [dismiss]
  )

  const api = useMemo(
    () => ({
      toast: push,
      success: (message) => push(message, 'success'),
      error: (message) => push(message, 'error'),
      info: (message) => push(message, 'info'),
    }),
    [push]
  )

  return (
    <ToastContext.Provider value={api}>
      {children}

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-6 sm:items-end">
        {toasts.map((toast) => {
          const tone = TONE[toast.tone] ?? TONE.info
          return (
            <div
              key={toast.id}
              role={tone.role}
              aria-live="polite"
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-xl border border-line-strong bg-surface-2/95 p-3.5 shadow-2xl shadow-black/50 backdrop-blur animate-fade-up"
            >
              <span className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold text-canvas', tone.bar)}>
                {tone.icon}
              </span>
              <p className="flex-1 text-[13px] leading-relaxed text-ink">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-0.5 text-faint transition-colors hover:text-ink"
              >
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
