import { Link } from 'react-router'
import Logo from '../../shared/ui/Logo'

export default function NotFound() {
  return (
    <main className="bg-aurora grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md text-center">
        <div className="mb-8 flex justify-center">
          <Logo size={40} />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft">Error 404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The link may be broken, or the page may have been moved. Your interview plans are safe on the dashboard.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link
            to="/home"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-linear-to-r from-brand to-brand-strong px-5 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(224,64,123,0.9)] transition-all hover:brightness-110"
          >
            Back to dashboard
          </Link>
          <Link
            to="/login"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-line-strong px-5 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-ink"
          >
            Sign in
          </Link>
        </div>
      </div>
    </main>
  )
}
