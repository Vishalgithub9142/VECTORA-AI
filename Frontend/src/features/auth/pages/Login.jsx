import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../../../shared/layout/AuthLayout'
import Button from '../../../shared/ui/Button'
import { PasswordField, TextField } from '../../../shared/ui/FormField'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const Login = () => {
  const { loading, user, handleLogin } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user) {
    return <Navigate to="/home" replace />
  }

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setFieldErrors((current) => ({ ...current, [field]: undefined }))
    setFormError('')
  }

  const validate = () => {
    const errors = {}
    if (!form.email.trim()) errors.email = 'Email is required'
    else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Enter a valid email address'
    if (!form.password) errors.password = 'Password is required'
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const result = await handleLogin({ email: form.email.trim(), password: form.password })
    setSubmitting(false)

    if (result.success) {
      navigate('/home', { replace: true })
    } else {
      setFormError(result.message || 'Unable to sign in. Please try again.')
    }
  }

  return (
    <AuthLayout>
      <div className="animate-fade-up">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-soft">Welcome back</p>
        <h2 className="mt-2.5 text-[26px] font-bold leading-tight tracking-tight text-ink">
          Sign in to your workspace
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Continue where you left off and build your next interview strategy.
        </p>

        {formError && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-2xl border border-danger/25 bg-danger/[0.06] px-3.5 py-3 text-[13px] text-danger"
          >
            <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 6.5v4.5M10 13.6v.4" strokeLinecap="round" />
            </svg>
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          <TextField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="you@company.com"
            value={form.email}
            onChange={update('email')}
            error={fieldErrors.email}
          />

          <PasswordField
            id="password"
            label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={form.password}
            onChange={update('password')}
            error={fieldErrors.password}
          />

          <Button type="submit" size="lg" loading={submitting} className="mt-1.5 w-full">
            {submitting ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <p className="mt-6 text-center text-[13px] text-muted">
          New to Vectora AI?{' '}
          <Link to="/register" className="font-semibold text-brand transition-colors hover:text-brand-strong">
            Create an account
          </Link>
        </p>

        <div className="mt-10 flex items-center gap-3">
          <span className="h-px flex-1 bg-line-strong" />
          <span className="text-[11px] uppercase tracking-[0.18em] text-faint">Secure session</span>
          <span className="h-px flex-1 bg-line-strong" />
        </div>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-faint">
          Your resume and reports stay private to your account.
        </p>
      </div>
    </AuthLayout>
  )
}

export default Login
