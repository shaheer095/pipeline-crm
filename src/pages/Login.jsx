import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { Radio, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { login } from '../store/authSlice'

const DEMO_ACCOUNTS = [
  { role: 'Admin', email: 'admin@coderoom.dev', password: 'admin123' },
  { role: 'Agent', email: 'agent@coderoom.dev', password: 'agent123' },
]

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, error: authError } = useSelector((state) => state.auth)

  useEffect(() => {
    if (user) navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
  }, [user, navigate, location])

  function validate() {
    const next = {}
    if (!email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.'
    if (!password) next.password = 'Password is required.'
    else if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    const result = await dispatch(login({ email, password }))
    setSubmitting(false)
    if (result.ok) navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
  }

  function fillDemo(account) {
    setEmail(account.email)
    setPassword(account.password)
    setErrors({})
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-paper-50 dark:bg-ink-950">
      {/* Brand panel */}
      <div className="hidden lg:flex flex-col justify-between bg-ink-950 text-paper-100 p-12 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-signal-indigo/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-signal-amber/10 blur-3xl" />

        <div className="relative flex items-center gap-2">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-signal-indigo text-white">
            <Radio size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight">Pipeline</span>
        </div>

        <div className="relative max-w-md">
          <p className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-4">
            Week 1 · Advanced React Milestone
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight">
            Every deal, every stage,
            <br /> tracked in one control room.
          </h1>
          <p className="mt-4 text-paper-100/50 text-sm leading-relaxed">
            A role-aware CRM dashboard built for the Code Room Hub internship — live pipeline
            analytics, dynamic customer records, and notifications that keep the desk moving.
          </p>
        </div>

        <p className="relative text-xs font-mono text-paper-100/30">SaaS CRM Dashboard — Code Room Hub</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-signal-indigo text-white">
              <Radio size={16} strokeWidth={2.5} />
            </span>
            <span className="font-display font-semibold text-lg text-ink-950 dark:text-paper-100">Pipeline</span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-paper-100">Sign in</h2>
          <p className="text-sm text-ink-500 dark:text-paper-100/45 mt-1">
            Welcome back — pick up where the desk left off.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink-700 dark:text-paper-100/60 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-ink-900
                text-ink-900 dark:text-paper-100 focus-ring
                ${errors.email ? 'border-signal-red' : 'border-ink-200 dark:border-ink-700'}`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-signal-red flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-700 dark:text-paper-100/60 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3 py-2.5 pr-10 text-sm rounded-lg border bg-white dark:bg-ink-900
                  text-ink-900 dark:text-paper-100 focus-ring
                  ${errors.password ? 'border-signal-red' : 'border-ink-200 dark:border-ink-700'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 dark:text-paper-100/40"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-signal-red flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.password}
                </p>
              )}
            </div>

            {authError && (
              <div className="text-xs text-signal-red bg-signal-red/10 border border-signal-red/25 rounded-lg px-3 py-2 flex items-center gap-1.5">
                <AlertCircle size={13} /> {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg bg-signal-indigo text-white text-sm font-medium
              hover:bg-signal-indigo/90 transition-colors disabled:opacity-60 focus-ring"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-ink-200 dark:border-ink-700">
            <p className="text-[11px] font-mono uppercase tracking-wide text-ink-500 dark:text-paper-100/35 mb-2">
              Demo accounts
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  onClick={() => fillDemo(acc)}
                  className="text-left px-3 py-2 rounded-lg border border-ink-200 dark:border-ink-700
                  hover:border-signal-indigo/50 hover:bg-signal-indigo/5 transition-colors focus-ring"
                >
                  <p className="text-xs font-medium text-ink-900 dark:text-paper-100">{acc.role}</p>
                  <p className="text-[10px] font-mono text-ink-500 dark:text-paper-100/40">{acc.email}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
