import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme, ThemeMode } from '../../context/ThemeContext'
import { cn } from '../../lib/utils'

interface ThemeToggleProps {
  compact?: boolean
  className?: string
}

const OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
]

export function ThemeToggle({ compact = false, className }: ThemeToggleProps) {
  const { mode, setMode, cycleMode } = useTheme()

  if (compact) {
    const current = OPTIONS.find((o) => o.value === mode) || OPTIONS[2]
    const Icon = current.icon
    return (
      <button
        type="button"
        onClick={cycleMode}
        title={`Theme: ${current.label} (click to switch)`}
        aria-label={`Switch theme (currently ${current.label})`}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer text-xs font-medium',
          className
        )}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">{current.label}</span>
      </button>
    )
  }

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className={cn(
        'inline-flex items-center p-0.5 rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-elevated)]',
        className
      )}
    >
      {OPTIONS.map((opt) => {
        const Icon = opt.icon
        const active = mode === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setMode(opt.value)}
            aria-pressed={active}
            title={`${opt.label} theme`}
            className={cn(
              'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer',
              active
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
