import { useDispatch, useSelector } from 'react-redux'
import { Moon, Sun } from 'lucide-react'
import { toggleTheme } from '../store/themeSlice'

export default function ThemeToggle() {
  const mode = useSelector((state) => state.theme.mode)
  const dispatch = useDispatch()

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      aria-label="Toggle color theme"
      className="grid place-items-center w-9 h-9 rounded-lg border border-ink-700/60 dark:border-ink-700/60
      text-ink-700 dark:text-paper-100/70 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors focus-ring"
    >
      {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
