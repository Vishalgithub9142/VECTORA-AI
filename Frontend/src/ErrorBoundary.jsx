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
        <main className="bg-page-gradient grid min-h-screen place-items-center p-3 sm:p-5">
          <div className="w-full max-w-lg rounded-[26px] bg-canvas px-6 py-12 text-center shadow-[0_50px_120px_-50px_rgba(28,6,24,0.7)] sm:rounded-[32px] sm:px-10 sm:py-14">
            <div className="mb-8 flex justify-center">
              <Logo size={40} />
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft">Something broke</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">Unexpected error</h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
              An unexpected error interrupted this page. Reloading usually fixes it — your data is safe.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
              <button
                type="button"
                id="error-boundary-reload"
                onClick={() => window.location.reload()}
                className="bg-brand-gradient inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold text-white shadow-[0_14px_30px_-16px_rgba(214,51,108,0.85)] transition-all hover:brightness-[1.07] active:scale-[0.985]"
              >
                Reload page
              </button>
              <a
                href="/home"
                className="inline-flex h-11 items-center justify-center rounded-full border border-line-strong bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-brand/35 hover:bg-surface-2"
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
