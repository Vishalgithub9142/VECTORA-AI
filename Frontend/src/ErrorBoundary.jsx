import React from 'react';
import Logo from './shared/ui/Logo';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="bg-aurora grid min-h-screen place-items-center px-5 py-12">
          <div className="w-full max-w-md text-center">
            <div className="mb-8 flex justify-center">
              <Logo size={40} />
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft">Something broke</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">Unexpected error</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              An unexpected error interrupted this page. Reloading usually fixes it — your data is safe.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
              <button
                type="button"
                id="error-boundary-reload"
                onClick={() => window.location.reload()}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-linear-to-r from-brand to-brand-strong px-5 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(224,64,123,0.9)] transition-all hover:brightness-110 active:scale-[0.985]"
              >
                Reload page
              </button>
              <a
                href="/home"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-line-strong px-5 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-ink"
              >
                Back to dashboard
              </a>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
