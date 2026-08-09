export default function StatCard({ label, value, delta, deltaPositive = true, icon: Icon, accent = 'indigo' }) {
  const accents = {
    indigo: 'bg-signal-indigo/12 text-signal-indigo',
    amber: 'bg-signal-amber/12 text-signal-amber',
    green: 'bg-signal-green/12 text-signal-green',
    red: 'bg-signal-red/12 text-signal-red',
  }

  return (
    <div className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900
    p-5 shadow-sm hover:shadow-panel transition-shadow">
      <div className="flex items-start justify-between">
        <p className="text-xs font-mono uppercase tracking-wide text-ink-500 dark:text-paper-100/45">{label}</p>
        {Icon && (
          <span className={`grid place-items-center w-8 h-8 rounded-lg ${accents[accent]}`}>
            <Icon size={15} strokeWidth={2.2} />
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-ink-950 dark:text-paper-100 tracking-tight">
        {value}
      </p>
      {delta && (
        <p className={`mt-1.5 text-xs font-medium ${deltaPositive ? 'text-signal-green' : 'text-signal-red'}`}>
          {deltaPositive ? '▲' : '▼'} {delta}
        </p>
      )}
    </div>
  )
}
