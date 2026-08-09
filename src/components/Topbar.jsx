import { Menu, LogOut } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import NotificationsPanel from './NotificationsPanel'
import RoleBadge from './RoleBadge'
import { logout } from '../store/authSlice'

export default function Topbar({ title, onMenuClick }) {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleLogout() {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center justify-between px-4 sm:px-6
    border-b border-ink-200 dark:border-ink-700/60 bg-paper-50/90 dark:bg-ink-900/90 backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden grid place-items-center w-9 h-9 rounded-lg border border-ink-200 dark:border-ink-700 focus-ring"
        >
          <Menu size={17} className="text-ink-700 dark:text-paper-100/70" />
        </button>
        <h1 className="font-display font-semibold text-lg sm:text-xl text-ink-950 dark:text-paper-100 tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <NotificationsPanel />
        <div className="hidden sm:flex items-center gap-2 pl-2 ml-1 border-l border-ink-200 dark:border-ink-700">
          <span className="grid place-items-center w-8 h-8 rounded-full bg-signal-indigo/15 text-signal-indigo
          font-display text-xs font-bold">
            {user?.avatarSeed}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium text-ink-900 dark:text-paper-100">{user?.name}</p>
            <RoleBadge role={user?.role} />
          </div>
        </div>
        <button
          onClick={handleLogout}
          aria-label="Log out"
          className="grid place-items-center w-9 h-9 rounded-lg border border-ink-200 dark:border-ink-700
          text-ink-700 dark:text-paper-100/70 hover:bg-signal-red/10 hover:text-signal-red hover:border-signal-red/30
          transition-colors focus-ring"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  )
}
