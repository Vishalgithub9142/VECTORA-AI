import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../../features/auth/hooks/useAuth'
import Logo from '../ui/Logo'
import { cn } from '../lib/cn'

function DashboardIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </svg>
  )
}

function ChevronIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m6 8 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SignOutIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" strokeLinecap="round" />
      <path d="M10 8l-4 4 4 4M6 12h9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AppShell({ children }) {
  const { user, handleLogout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    const onPointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const onSignOut = async () => {
    setSigningOut(true)
    await handleLogout()
    setSigningOut(false)
    navigate('/login', { replace: true })
  }

  const onDashboard = location.pathname === '/home'
  const initial = (user?.username || '?').charAt(0).toUpperCase()

  return (
    <div className="bg-page-gradient flex h-dvh flex-col p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-3">
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[22px] bg-canvas shadow-[0_40px_100px_-45px_rgba(28,6,24,0.65)] sm:rounded-[30px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-aurora" />

        <header className="relative z-40 shrink-0 border-b border-line/70 bg-canvas/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-3 sm:h-[68px] sm:gap-4 sm:px-6">
            <Link to="/home" aria-label="Vectora AI home" className="rounded-xl transition-opacity hover:opacity-75">
              <Logo />
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <Link
                to="/home"
                className={cn(
                  'hidden items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors sm:inline-flex',
                  onDashboard ? 'bg-ink/[0.06] text-ink' : 'text-muted hover:bg-ink/[0.04] hover:text-ink'
                )}
              >
                <DashboardIcon className="h-4 w-4" />
                Dashboard
              </Link>

              <span className="hidden h-6 w-px bg-line-strong sm:block" />

              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2.5 rounded-full border border-line-strong bg-surface py-1 pl-1 pr-2 shadow-[0_1px_2px_rgba(22,17,15,0.04)] transition-colors hover:border-brand/35 sm:py-1.5 sm:pl-1.5 sm:pr-2.5"
                >
                  <span className="bg-brand-gradient grid h-8 w-8 place-items-center rounded-full text-[13px] font-bold text-white">
                    {initial}
                  </span>
                  <span className="hidden max-w-[11rem] text-left sm:block">
                    <span className="block truncate text-[13px] font-semibold leading-4 text-ink">
                      {user?.username || 'Account'}
                    </span>
                    <span className="block truncate text-[11px] leading-4 text-faint">{user?.email}</span>
                  </span>
                  <ChevronIcon className={cn('h-4 w-4 text-faint transition-transform', menuOpen && 'rotate-180')} />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="animate-fade-up absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-line-strong bg-surface p-1.5 shadow-[0_24px_60px_-24px_rgba(22,17,15,0.45)]"
                  >
                    <div className="border-b border-line px-3 py-2.5 sm:hidden">
                      <p className="truncate text-sm font-semibold text-ink">{user?.username}</p>
                      <p className="truncate text-xs text-faint">{user?.email}</p>
                    </div>

                    <Link
                      to="/home"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
                    >
                      <DashboardIcon className="h-4 w-4" />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={onSignOut}
                      disabled={signingOut}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted transition-colors hover:bg-danger/[0.08] hover:text-danger disabled:opacity-60"
                    >
                      <SignOutIcon className="h-4 w-4" />
                      {signingOut ? 'Signing out…' : 'Sign out'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
          <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 pb-14 pt-7 sm:px-6 sm:pb-16 sm:pt-10">{children}</main>

          <footer className="border-t border-line/70">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-faint sm:flex-row sm:px-6 sm:text-left">
              <p>© {new Date().getFullYear()} Vectora AI — interview preparation, reimagined.</p>
              <div className="flex items-center gap-5">
                <a href="#" className="transition-colors hover:text-ink">Privacy</a>
                <a href="#" className="transition-colors hover:text-ink">Terms</a>
                <a href="#" className="transition-colors hover:text-ink">Help</a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}
