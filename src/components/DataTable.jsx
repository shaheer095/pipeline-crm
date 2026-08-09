import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { STAGE_COLORS } from '../data/mockData'

const PAGE_SIZE = 6

export default function DataTable({ rows }) {
  const [page, setPage] = useState(0)
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const paged = useMemo(
    () => rows.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [rows, page]
  )

  if (page >= pageCount) setPage(0)

  return (
    <div className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 dark:border-ink-700 text-left">
              {['Customer', 'Company', 'Stage', 'Value', 'Owner', 'Last activity'].map((h) => (
                <th key={h} className="px-4 py-3 font-mono text-[11px] uppercase tracking-wide
                text-ink-500 dark:text-paper-100/40 font-medium whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100 dark:divide-ink-700/60">
            {paged.map((row) => (
              <tr key={row.id} className="hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-medium text-ink-900 dark:text-paper-100">{row.name}</p>
                  <p className="text-xs text-ink-500 dark:text-paper-100/40">{row.contact}</p>
                </td>
                <td className="px-4 py-3 text-ink-700 dark:text-paper-100/70 whitespace-nowrap">{row.company}</td>
                <td className="px-4 py-3">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium border"
                    style={{
                      color: STAGE_COLORS[row.stage],
                      borderColor: `${STAGE_COLORS[row.stage]}55`,
                      backgroundColor: `${STAGE_COLORS[row.stage]}15`,
                    }}
                  >
                    {row.stage}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-ink-900 dark:text-paper-100 whitespace-nowrap">
                  ${row.value.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-ink-700 dark:text-paper-100/70 whitespace-nowrap">{row.owner}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-500 dark:text-paper-100/40 whitespace-nowrap">
                  {row.lastActivity}
                </td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-ink-500 dark:text-paper-100/40">
                  No customers match this search. Try a different name or stage.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t border-ink-100 dark:border-ink-700">
        <p className="text-xs text-ink-500 dark:text-paper-100/40">
          Page {pageCount === 0 ? 0 : page + 1} of {pageCount} · {rows.length} results
        </p>
        <div className="flex gap-1.5">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="grid place-items-center w-8 h-8 rounded-lg border border-ink-200 dark:border-ink-700
            disabled:opacity-30 disabled:cursor-not-allowed text-ink-700 dark:text-paper-100/70 focus-ring"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={page >= pageCount - 1}
            className="grid place-items-center w-8 h-8 rounded-lg border border-ink-200 dark:border-ink-700
            disabled:opacity-30 disabled:cursor-not-allowed text-ink-700 dark:text-paper-100/70 focus-ring"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
