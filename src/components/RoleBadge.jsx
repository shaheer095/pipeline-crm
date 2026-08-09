export default function RoleBadge({ role }) {
  const styles =
    role === 'Admin'
      ? 'bg-signal-indigo/15 text-signal-indigo border-signal-indigo/30'
      : 'bg-signal-amber/15 text-signal-amber border-signal-amber/30'

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-mono font-medium ${styles}`}>
      {role}
    </span>
  )
}
