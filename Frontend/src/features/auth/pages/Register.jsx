import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../../../shared/layout/AuthLayout'
import Button from '../../../shared/ui/Button'
import { PasswordField, TextField } from '../../../shared/ui/FormField'
import { cn } from '../../../shared/lib/cn'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const STRENGTH_LABELS = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']
const STRENGTH_COLORS = ['bg-line-strong', 'bg-danger', 'bg-warning', 'bg-brand', 'bg-success']

function passwordStrength(password) {
  if (password.length < 6) return 0
  let score = 1
  if (password.length >= 10) score += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1
  return Math.min(score, 4)
}

const Register = () => {
  const navigate = useNavigate()
  const { handleRegister, loading, user } = useAuth()

  const [form, setForm] = useState({ username: '', email: '', password: '' })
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

  const strength = passwordStrength(form.password)

  const validate = () => {
    const errors = {}
    const username = form.username.trim()

    if (!username) errors.username = 'Username is required'
    else if (username.length < 3) errors.username = 'Username must be at least 3 characters'
    else if (username.length > 30) errors.username = 'Username must be at most 30 characters'
    else if (!/^[a-zA-Z0-9_.-]+$/.test(username)) errors.username = 'Use letters, numbers, dots, dashes or underscores only'

    if (!form.email.trim()) errors.email = 'Email is required'
    else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Enter a valid email address'

    if (!form.password) errors.password = 'Password is required'
    else if (form.password.length < 6) errors.password = 'Password must be at least 6 characters'

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const result = await handleRegister({
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    })
    setSubmitting(false)

    if (result.success) {
      navigate('/home', { replace: true })
    } else {
      setFormError(result.message || 'Unable to create your account. Please try again.')
    }
  }

  return (
    <AuthLayout>
      <div className="animate-fade-up">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-soft">Get started</p>
        <h2 className="mt-2.5 text-[26px] font-bold leading-tight tracking-tight text-ink">Create your account</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Start with a free strategy for your next role.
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
            id="username"
            label="Username"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="vishal_dev"
            value={form.username}
            onChange={update('username')}
            error={fieldErrors.username}
            hint="3–30 characters. Letters, numbers, dots, dashes and underscores."
          />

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
            autoComplete="new-password"
            placeholder="At least 6 characters"
            value={form.password}
            onChange={update('password')}
            error={fieldErrors.password}
          />

          {form.password && !fieldErrors.password && (
            <div className="-mt-1">
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      'h-1 flex-1 rounded-full transition-colors duration-300',
                      strength >= step ? STRENGTH_COLORS[strength] : 'bg-line'
                    )}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-faint">
                Password strength: <span className="font-medium text-muted">{STRENGTH_LABELS[strength]}</span>
              </p>
            </div>
          )}

          <Button type="submit" size="lg" loading={submitting} className="mt-1.5 w-full">
            {submitting ? 'Creating your account…' : 'Create account'}
          </Button>
        </form>

        <p className="mt-6 text-center text-[13px] text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand transition-colors hover:text-brand-strong">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default Register
