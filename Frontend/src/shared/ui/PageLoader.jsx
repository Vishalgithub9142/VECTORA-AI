import Logo from './Logo'
import Spinner from './Spinner'

export default function PageLoader({ label = 'Loading…' }) {
  return (
    <main className="grid min-h-screen w-full place-items-center px-6">
      <div className="flex flex-col items-center gap-5">
        <div className="animate-soft-pulse">
          <Logo size={44} showWordmark={false} />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Spinner size="sm" label={label} />
          {label}
        </div>
      </div>
    </main>
  )
}
