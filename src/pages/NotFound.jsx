import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-paper-50 dark:bg-ink-950 px-6">
      <div className="text-center">
        <p className="font-mono text-signal-indigo text-sm mb-2">404</p>
        <h1 className="font-display text-2xl font-semibold text-ink-950 dark:text-paper-100">Page not found</h1>
        <p className="text-sm text-ink-500 dark:text-paper-100/45 mt-2">
          That route doesn't exist in this workspace.
        </p>
        <Link
          to="/dashboard"
          className="inline-block mt-5 px-4 py-2 rounded-lg bg-signal-indigo text-white text-sm font-medium hover:bg-signal-indigo/90"
        >
          Back to overview
        </Link>
      </div>
    </div>
  )
}
