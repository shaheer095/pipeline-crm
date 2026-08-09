import { Search } from 'lucide-react'
import { STAGES } from '../data/mockData'

export default function SearchFilterBar({ query, onQuery, stage, onStage, sort, onSort }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
      <div className="relative flex-1 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500 dark:text-paper-100/40" />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search by name or company…"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-ink-200 dark:border-ink-700
          bg-white dark:bg-ink-900 text-ink-900 dark:text-paper-100 placeholder:text-ink-500/50
          dark:placeholder:text-paper-100/30 focus-ring"
        />
      </div>

      <div className="flex gap-2">
        <select
          value={stage}
          onChange={(e) => onStage(e.target.value)}
          className="text-sm rounded-lg border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900
          text-ink-900 dark:text-paper-100 px-3 py-2 focus-ring"
        >
          <option value="all">All stages</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          className="text-sm rounded-lg border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900
          text-ink-900 dark:text-paper-100 px-3 py-2 focus-ring"
        >
          <option value="recent">Sort: Most recent</option>
          <option value="value-desc">Sort: Value (high–low)</option>
          <option value="value-asc">Sort: Value (low–high)</option>
          <option value="name">Sort: Name (A–Z)</option>
        </select>
      </div>
    </div>
  )
}
