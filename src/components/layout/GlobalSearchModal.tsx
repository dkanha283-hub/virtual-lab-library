import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  X,
  Building2,
  FlaskConical,
  BookOpen,
  History,
  Bookmark,
  Home,
  ArrowRight,
  CornerDownLeft,
} from 'lucide-react'
import { useLabStore } from '../../context/LabStoreContext'
import { cn } from '../../lib/utils'

interface SearchItem {
  id: string
  category: 'Quick Navigation' | 'Departments' | 'Laboratories' | 'Experiments'
  title: string
  subtitle: string
  code?: string
  to: string
  icon: typeof BookOpen
}

interface GlobalSearchModalProps {
  open: boolean
  onClose: () => void
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const { departments, laboratories, experiments, role } = useLabStore()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const isStaff = role === 'admin' || role === 'instructor'

  const visibleDepartments = useMemo(
    () => departments.filter((d) => d.published || isStaff),
    [departments, isStaff]
  )
  const visibleLabs = useMemo(
    () => laboratories.filter((l) => l.published || isStaff),
    [laboratories, isStaff]
  )
  const visibleExperiments = useMemo(
    () => experiments.filter((e) => (e.published && e.status === 'published') || isStaff),
    [experiments, isStaff]
  )

  const results = useMemo<SearchItem[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return [
        { id: 'nav-home', category: 'Quick Navigation', title: 'Home', subtitle: 'Overview & featured virtual labs', to: '/', icon: Home },
        { id: 'nav-depts', category: 'Quick Navigation', title: 'All Departments', subtitle: `${visibleDepartments.length} engineering branches`, to: '/departments', icon: Building2 },
        { id: 'nav-labs', category: 'Quick Navigation', title: 'Laboratories', subtitle: `${visibleLabs.length} curricular laboratories`, to: '/laboratories', icon: FlaskConical },
        { id: 'nav-exps', category: 'Quick Navigation', title: 'All Experiments', subtitle: `${visibleExperiments.length} interactive experiments`, to: '/experiments', icon: BookOpen },
        { id: 'nav-recent', category: 'Quick Navigation', title: 'Recently Visited', subtitle: 'Pick up where you left off', to: '/recent', icon: History },
        { id: 'nav-bookmarks', category: 'Quick Navigation', title: 'Saved / Bookmarks', subtitle: 'Your bookmarked experiments', to: '/bookmarks', icon: Bookmark },
      ]
    }

    const items: SearchItem[] = []

    visibleExperiments
      .filter(
        (exp) =>
          exp.title.toLowerCase().includes(q) ||
          exp.code.toLowerCase().includes(q) ||
          exp.experimentNumber.toLowerCase().includes(q) ||
          (exp.summary || '').toLowerCase().includes(q) ||
          (exp.topics || []).some((t) => t.toLowerCase().includes(q)) ||
          (exp.apparatus || []).some(
            (ap: any) =>
              (typeof ap === 'string' ? ap : `${ap.name || ''} ${ap.specification || ''}`)
                .toLowerCase()
                .includes(q)
          )
      )
      .slice(0, 8)
      .forEach((exp) => {
        items.push({
          id: `exp-${exp.id}`,
          category: 'Experiments',
          title: exp.title,
          subtitle: `${exp.experimentNumber} • Semester ${exp.semester || '—'}`,
          code: exp.code,
          to: `/experiment/${exp.slug}`,
          icon: BookOpen,
        })
      })

    visibleLabs
      .filter(
        (lab) =>
          lab.name.toLowerCase().includes(q) ||
          lab.code.toLowerCase().includes(q) ||
          (lab.description || '').toLowerCase().includes(q)
      )
      .slice(0, 5)
      .forEach((lab) => {
        items.push({
          id: `lab-${lab.id}`,
          category: 'Laboratories',
          title: lab.name,
          subtitle: `Semester ${lab.semester}${lab.roomNumber ? ` • ${lab.roomNumber}` : ''}`,
          code: lab.code,
          to: `/laboratory/${lab.slug}`,
          icon: FlaskConical,
        })
      })

    visibleDepartments
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.shortName.toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .forEach((d) => {
        items.push({
          id: `dept-${d.id}`,
          category: 'Departments',
          title: d.name,
          subtitle: d.shortName,
          code: d.code,
          to: `/department/${d.slug}`,
          icon: Building2,
        })
      })

    return items
  }, [query, visibleDepartments, visibleLabs, visibleExperiments])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  if (!open) return null

  const go = (item: SearchItem) => {
    navigate(item.to)
    onClose()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault()
      go(results[activeIndex])
    }
  }

  const grouped: Record<string, SearchItem[]> = {}
  results.forEach((item) => {
    if (!grouped[item.category]) grouped[item.category] = []
    grouped[item.category].push(item)
  })

  let flatCursor = -1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[10vh] px-4 pb-6 bg-slate-950/55 backdrop-blur-xs vll-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-[16px] shadow-2xl overflow-hidden flex flex-col max-h-[76vh] vll-scale-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-default)]">
          <Search className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search departments, labs, experiments (e.g., EXP-01, Thevenin, Motor)..."
            aria-label="Search departments, laboratories, and experiments"
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="px-2 py-1 rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] text-[10px] font-mono font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="overflow-y-auto p-2.5 space-y-3">
          {results.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-1.5">
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                No matches for &ldquo;{query}&rdquo;
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Try searching by experiment code, course code, apparatus name, or department.
              </p>
            </div>
          ) : (
            Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="space-y-1">
                <div className="px-3 pt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {category}
                </div>
                {items.map((item) => {
                  flatCursor += 1
                  const idx = flatCursor
                  const Icon = item.icon
                  const isSelected = idx === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => go(item)}
                      className={cn(
                        'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[10px] text-left transition-colors cursor-pointer',
                        isSelected
                          ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'hover:bg-[var(--bg-muted)] text-[var(--text-primary)]'
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border',
                            isSelected
                              ? 'bg-[var(--bg-surface)] border-[var(--accent-border)] text-[var(--accent-primary)]'
                              : 'bg-[var(--bg-muted)] border-[var(--border-default)] text-[var(--text-muted)]'
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            {item.code && (
                              <span className="text-[10px] font-mono font-bold text-[var(--accent-primary)] shrink-0">
                                {item.code}
                              </span>
                            )}
                            <span className="text-xs sm:text-sm font-semibold truncate">
                              {item.title}
                            </span>
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={cn(
                          'w-3.5 h-3.5 shrink-0 transition-transform',
                          isSelected
                            ? 'text-[var(--accent-primary)] translate-x-0.5'
                            : 'text-[var(--text-muted)] opacity-50'
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--border-default)] bg-[var(--bg-muted)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-default)] font-mono text-[10px]">↑↓</kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-default)] font-mono text-[10px]"><CornerDownLeft className="w-2.5 h-2.5" /></kbd>
              Open
            </span>
          </div>
          <span>{results.length} result{results.length === 1 ? '' : 's'}</span>
        </div>
      </div>
    </div>
  )
}
