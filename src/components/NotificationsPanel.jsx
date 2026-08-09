import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Bell, CheckCheck } from 'lucide-react'
import { markAsRead, markAllAsRead } from '../store/notificationsSlice'

export default function NotificationsPanel() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const items = useSelector((state) => state.notifications.items)
  const dispatch = useDispatch()
  const unread = items.filter((n) => !n.read).length

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="relative grid place-items-center w-9 h-9 rounded-lg border border-ink-700/60
        text-ink-700 dark:text-paper-100/70 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors focus-ring"
      >
        <Bell size={16} />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-signal-amber text-[9px] font-mono
          font-bold text-ink-950 grid place-items-center animate-pulseDot">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[85vw] rounded-xl border border-ink-200 dark:border-ink-700
        bg-white dark:bg-ink-800 shadow-panel z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100 dark:border-ink-700">
            <p className="font-display font-semibold text-sm text-ink-900 dark:text-paper-100">Notifications</p>
            <button
              onClick={() => dispatch(markAllAsRead())}
              className="text-[11px] flex items-center gap-1 text-signal-indigo hover:underline focus-ring rounded"
            >
              <CheckCheck size={12} /> Mark all read
            </button>
          </div>
          <ul className="max-h-80 overflow-y-auto divide-y divide-ink-100 dark:divide-ink-700">
            {items.map((n) => (
              <li
                key={n.id}
                onClick={() => dispatch(markAsRead(n.id))}
                className={`px-4 py-3 cursor-pointer transition-colors hover:bg-ink-50 dark:hover:bg-ink-700/50
                ${!n.read ? 'bg-signal-indigo/5' : ''}`}
              >
                <div className="flex items-start gap-2">
                  {!n.read && <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-signal-indigo shrink-0" />}
                  <div className={!n.read ? '' : 'pl-3.5'}>
                    <p className="text-sm font-medium text-ink-900 dark:text-paper-100">{n.title}</p>
                    <p className="text-xs text-ink-500 dark:text-paper-100/50 mt-0.5">{n.body}</p>
                    <p className="text-[10px] font-mono text-ink-500/70 dark:text-paper-100/35 mt-1">{n.time}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
