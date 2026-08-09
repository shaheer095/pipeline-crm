import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { LayoutGrid, Users, BarChart3, UserCircle, X, Radio } from 'lucide-react'

const NAV = [
  { to: '/dashboard', label: 'Overview', icon: LayoutGrid, roles: ['Admin', 'Agent'] },
  { to: '/customers', label: 'Customers', icon: Users, roles: ['Admin', 'Agent'] },
  { to: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['Admin'] },
  { to: '/profile', label: 'Profile', icon: UserCircle, roles: ['Admin', 'Agent'] },
]

export default function Sidebar({ open, onClose }) {
  const user = useSelector((state) => state.auth.user)
  const items = NAV.filter((item) => item.roles.includes(user?.role))

  return (
    <>
      {/* Mobile scrim */}
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed z-40 inset-y-0 left-0 w-64 shrink-0 border-r border-ink-700/60
        bg-ink-900 text-paper-100 transform transition-transform duration-200 ease-out
        lg:static lg:translate-x-0 lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-ink-700/60">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-signal-indigo text-white">
              <Radio size={16} strokeWidth={2.5} />
            </span>
            <div>
              <p className="font-display font-semibold leading-none tracking-tight">Pipeline</p>
              <p className="text-[11px] text-paper-100/40 leading-none mt-1">Code Room Hub CRM</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-paper-100/60 focus-ring rounded p-1">
            <X size={18} />
          </button>
        </div>

        <nav className="px-3 py-5 space-y-1">
          <p className="px-3 text-[11px] uppercase tracking-wider text-paper-100/35 font-mono mb-2">
            Workspace
          </p>
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus-ring
                ${
                  isActive
                    ? 'bg-signal-indigo/15 text-white border border-signal-indigo/40'
                    : 'text-paper-100/65 hover:bg-ink-800 hover:text-paper-100 border border-transparent'
                }`
              }
            >
              <Icon size={17} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 inset-x-0 p-4 border-t border-ink-700/60">
          <div className="rounded-lg bg-ink-800/70 px-3 py-3">
            <p className="text-[11px] font-mono text-paper-100/40 uppercase tracking-wide">Signed in as</p>
            <p className="text-sm font-medium mt-0.5">{user?.name}</p>
            <p className="text-xs text-paper-100/45">{user?.role}</p>
          </div>
        </div>
      </aside>
    </>
  )
}
