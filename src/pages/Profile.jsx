import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { updateProfile } from '../store/authSlice'
import RoleBadge from '../components/RoleBadge'

export default function Profile() {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()

  const [form, setForm] = useState({ name: user.name, email: user.email, title: user.title })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    else if (form.name.trim().length < 3) next.name = 'Name must be at least 3 characters.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.title.trim()) next.title = 'Job title is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSaved(false)
    if (!validate()) return
    dispatch(updateProfile(form))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  function field(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-6 flex items-center gap-4">
        <span className="grid place-items-center w-14 h-14 rounded-full bg-signal-indigo/15 text-signal-indigo font-display text-lg font-bold">
          {user.avatarSeed}
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-ink-950 dark:text-paper-100">{user.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <RoleBadge role={user.role} />
            <span className="text-xs text-ink-500 dark:text-paper-100/40">{user.email}</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-6 space-y-4">
        <p className="font-display font-semibold text-ink-950 dark:text-paper-100">Profile details</p>

        <div>
          <label className="block text-xs font-medium text-ink-700 dark:text-paper-100/60 mb-1.5">Full name</label>
          <input
            value={form.name}
            onChange={(e) => field('name', e.target.value)}
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-ink-900 text-ink-900 dark:text-paper-100 focus-ring
            ${errors.name ? 'border-signal-red' : 'border-ink-200 dark:border-ink-700'}`}
          />
          {errors.name && <p className="mt-1.5 text-xs text-signal-red flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-ink-700 dark:text-paper-100/60 mb-1.5">Email</label>
          <input
            value={form.email}
            onChange={(e) => field('email', e.target.value)}
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-ink-900 text-ink-900 dark:text-paper-100 focus-ring
            ${errors.email ? 'border-signal-red' : 'border-ink-200 dark:border-ink-700'}`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-signal-red flex items-center gap-1"><AlertCircle size={12} /> {errors.email}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-ink-700 dark:text-paper-100/60 mb-1.5">Job title</label>
          <input
            value={form.title}
            onChange={(e) => field('title', e.target.value)}
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-ink-900 text-ink-900 dark:text-paper-100 focus-ring
            ${errors.title ? 'border-signal-red' : 'border-ink-200 dark:border-ink-700'}`}
          />
          {errors.title && <p className="mt-1.5 text-xs text-signal-red flex items-center gap-1"><AlertCircle size={12} /> {errors.title}</p>}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="px-4 py-2.5 rounded-lg bg-signal-indigo text-white text-sm font-medium hover:bg-signal-indigo/90 transition-colors focus-ring"
          >
            Save changes
          </button>
          {saved && (
            <span className="text-xs text-signal-green flex items-center gap-1">
              <CheckCircle2 size={14} /> Profile updated
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
