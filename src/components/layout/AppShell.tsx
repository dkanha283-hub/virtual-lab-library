import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Menu,
  X,
  Home,
  Building2,
  FlaskConical,
  BookOpen,
  History,
  Bookmark,
  FileEdit,
  ShieldCheck,
  Plus,
  Search,
  Lock,
  LogOut,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  GraduationCap,
} from 'lucide-react'
import { EngineeringBackground } from '../visuals/EngineeringBackground'
import { ThemeToggle } from '../ui/ThemeToggle'
import { GlobalSearchModal } from './GlobalSearchModal'
import { useLabStore } from '../../context/LabStoreContext'
import {
  getSavedStudentSession,
  isStudentAccessActive,
  saveStudentSession,
  StudentAccount,
} from '../../lib/studentAuth'
import { cn } from '../../lib/utils'
import { Button, Badge } from '../ui/DesignSystem'

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    isAdminAuthenticated,
    logoutAdmin,
    userEmail,
    laboratories,
    experiments,
    recentLabIds,
    recentExperimentIds,
    bookmarkedExperimentIds,
    cloudSyncStatus,
    cloudSyncMessage,
    syncAllToCloud,
  } = useLabStore()

  const location = useLocation()
  const navigate = useNavigate()

  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('vll-sidebar-collapsed') === 'true'
    } catch {
      return false
    }
  })
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [studentSession, setStudentSession] = useState<StudentAccount | null>(() =>
    getSavedStudentSession()
  )

  useEffect(() => {
    try {
      localStorage.setItem('vll-sidebar-collapsed', String(desktopSidebarCollapsed))
    } catch {}
  }, [desktopSidebarCollapsed])

  // Keep student session badge fresh across route transitions and tabs
  useEffect(() => {
    setStudentSession(getSavedStudentSession())
  }, [location.pathname])

  useEffect(() => {
    const syncStudent = () => setStudentSession(getSavedStudentSession())
    window.addEventListener('storage', syncStudent)
    window.addEventListener('focus', syncStudent)
    return () => {
      window.removeEventListener('storage', syncStudent)
      window.removeEventListener('focus', syncStudent)
    }
  }, [])

  // Global Cmd/Ctrl+K search shortcut & Escape to close mobile drawer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      } else if (e.key === 'Escape' && mobileDrawerOpen) {
        setMobileDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileDrawerOpen])

  const studentStatus = isStudentAccessActive(studentSession)

  const recentLabs = recentLabIds
    .map((id) => laboratories.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))
    .slice(0, 3)

  const recentExps = recentExperimentIds
    .map((id) => experiments.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))
    .slice(0, 3)

  const primaryNav = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/departments', label: 'Departments', icon: Building2 },
    { to: '/laboratories', label: 'Laboratories', icon: FlaskConical },
    { to: '/experiments', label: 'Experiments', icon: BookOpen },
    { to: '/recent', label: 'Recently Visited', icon: History },
    {
      to: '/bookmarks',
      label: 'Bookmarks',
      icon: Bookmark,
      badge: bookmarkedExperimentIds.length,
    },
    ...(isAdminAuthenticated
      ? [
          { to: '/contributions', label: 'My Contributions', icon: FileEdit },
          { to: '/admin', label: 'Admin Panel', icon: ShieldCheck },
        ]
      : []),
  ]

  const renderSidebarContent = (onItemClick?: () => void) => (
    <div className="flex flex-col h-full justify-between py-4 px-3 space-y-5 overflow-y-auto">
      <div className="space-y-6">
        <nav aria-label="Main navigation" className="space-y-0.5">
          <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Explore
          </div>
          {primaryNav.map((item) => {
            const Icon = item.icon
            const active =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onItemClick}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center justify-between px-3 py-2 rounded-[10px] text-[13px] font-medium transition-colors',
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-soft-text)] font-semibold border border-[var(--accent-border)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] border border-transparent'
                )}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon
                    className={cn(
                      'w-4 h-4 shrink-0',
                      active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[var(--bg-muted)] text-[var(--text-secondary)]">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Recent Visited Labs */}
        {recentLabs.length > 0 && (
          <div className="pt-3 border-t border-[var(--border-default)] space-y-1.5">
            <div className="flex items-center justify-between px-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Recent Labs
              </span>
              <Link
                to="/recent"
                onClick={onItemClick}
                className="text-[10px] font-semibold text-[var(--accent-primary)] hover:underline"
              >
                All
              </Link>
            </div>
            <div className="space-y-0.5">
              {recentLabs.map((lab) => (
                <Link
                  key={lab.id}
                  to={`/laboratory/${lab.slug}`}
                  onClick={onItemClick}
                  className="block px-3 py-1.5 rounded-lg hover:bg-[var(--bg-muted)] transition-colors group"
                >
                  <div className="text-[10px] font-mono font-semibold text-[var(--accent-primary)]">
                    {lab.code}
                  </div>
                  <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                    {lab.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Recent Visited Experiments */}
        {recentExps.length > 0 && (
          <div className="pt-3 border-t border-[var(--border-default)] space-y-1.5">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Recent Experiments
            </div>
            <div className="space-y-0.5">
              {recentExps.map((exp) => (
                <Link
                  key={exp.id}
                  to={`/experiment/${exp.slug}`}
                  onClick={onItemClick}
                  className="block px-3 py-1.5 rounded-lg hover:bg-[var(--bg-muted)] transition-colors group"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-[var(--text-muted)]">
                    <span className="text-[var(--accent-primary)]">{exp.code}</span>
                    <span>{exp.experimentNumber}</span>
                  </div>
                  <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                    {exp.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Unified Auth Footer (no duplicate Admin Login links) */}
      <div className="pt-3 border-t border-[var(--border-default)] space-y-2">
        {isAdminAuthenticated ? (
          <div className="bg-[var(--accent-soft)] border border-[var(--accent-border)] rounded-[12px] p-3 space-y-2">
            <Badge tone="teal">
              <ShieldCheck className="w-3 h-3" /> Admin Active
            </Badge>
            <div className="text-[11px] font-medium text-[var(--text-secondary)] truncate">
              {userEmail}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={async () => {
                await logoutAdmin()
                if (onItemClick) onItemClick()
                navigate('/')
              }}
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </Button>
          </div>
        ) : studentSession ? (
          <div className="bg-[var(--bg-muted)] border border-[var(--border-default)] rounded-[12px] p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Badge
                tone={
                  studentStatus.active
                    ? 'emerald'
                    : studentStatus.reason === 'pending'
                    ? 'amber'
                    : 'rose'
                }
              >
                <GraduationCap className="w-3 h-3" />
                {studentStatus.active
                  ? 'Student Active'
                  : studentStatus.reason === 'pending'
                  ? 'Pending'
                  : studentStatus.reason === 'expired'
                  ? 'Expired'
                  : 'Declined'}
              </Badge>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                {studentSession.full_name}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">
                {studentSession.email}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Link to="/student-login" onClick={onItemClick} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  Account
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Sign out student account"
                onClick={() => {
                  saveStudentSession(null)
                  setStudentSession(null)
                  if (onItemClick) onItemClick()
                  navigate('/')
                }}
              >
                <LogOut className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-1.5">
            <Link to="/student-login" onClick={onItemClick} className="block">
              <Button variant="secondary" size="sm" className="w-full">
                <GraduationCap className="w-3.5 h-3.5" />
                Student Portal
              </Button>
            </Link>
            <Link to="/login" onClick={onItemClick} className="block">
              <Button variant="ghost" size="sm" className="w-full text-[var(--text-muted)]">
                <Lock className="w-3.5 h-3.5" />
                Admin Sign In
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] relative">
      <EngineeringBackground />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <header className="sticky top-0 z-40 h-16 bg-[var(--bg-surface-translucent)] backdrop-blur-md border-b border-[var(--border-default)] px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden p-2 rounded-[10px] bg-[var(--bg-muted)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-default)] cursor-pointer transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setDesktopSidebarCollapsed(!desktopSidebarCollapsed)}
            className="hidden lg:inline-flex p-2 rounded-[10px] bg-[var(--bg-muted)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-default)] cursor-pointer transition-colors"
            aria-label={desktopSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={desktopSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {desktopSidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group min-w-0">
            <img
              src="/icons/icon-192.png"
              alt="Virtual Lab Library"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] shadow-xs ring-1 ring-teal-500/20 shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="min-w-0 flex items-baseline gap-2.5">
              <span className="font-bold text-sm sm:text-base tracking-tight text-[var(--text-primary)] truncate">
                Virtual Lab Library
              </span>
              <span className="hidden xl:inline-block text-xs font-medium text-[var(--text-muted)]">
                Engineering Simulation Platform
              </span>
            </div>
          </Link>
        </div>

        {/* Right Header Actions: Search + Create (Staff) + Account + Theme */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open global search"
            className="inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 rounded-[10px] bg-[var(--bg-muted)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-default)] cursor-pointer transition-colors text-xs"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline text-[var(--text-muted)]">Search...</span>
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-default)] text-[10px] font-mono text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          {isAdminAuthenticated ? (
            <>
              <button
                type="button"
                onClick={syncAllToCloud}
                disabled={cloudSyncStatus === 'syncing'}
                className={cn(
                  'inline-flex items-center gap-1.5 h-9 px-3 rounded-[10px] border text-xs font-semibold cursor-pointer transition-colors',
                  cloudSyncStatus === 'offline'
                    ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30'
                    : 'bg-sky-50 hover:bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30'
                )}
                title={cloudSyncMessage || 'Sync all local changes to Supabase Cloud'}
              >
                <RefreshCw
                  className={cn('w-3.5 h-3.5', cloudSyncStatus === 'syncing' && 'animate-spin')}
                />
                <span className="hidden sm:inline">
                  {cloudSyncStatus === 'syncing' ? 'Syncing…' : 'Sync'}
                </span>
              </button>

              <Link to="/create">
                <Button variant="primary" size="sm" className="h-9 rounded-[10px] px-3.5">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Create</span>
                </Button>
              </Link>
            </>
          ) : studentSession ? (
            <Link
              to="/student-login"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-[10px] bg-[var(--bg-muted)] hover:bg-[var(--bg-elevated)] border border-[var(--border-default)] text-xs font-semibold text-[var(--text-primary)] transition-colors"
            >
              <GraduationCap className="w-4 h-4 text-[var(--accent-primary)]" />
              <span className="max-w-[110px] truncate">{studentSession.full_name}</span>
            </Link>
          ) : (
            <Link to="/student-login" className="hidden sm:block">
              <Button variant="primary" size="sm" className="h-9 rounded-[10px] px-3.5">
                <GraduationCap className="w-4 h-4" />
                <span>Student Login</span>
              </Button>
            </Link>
          )}

          <ThemeToggle compact />
        </div>
      </header>

      <div className="flex-1 flex">
        <aside
          className={cn(
            'hidden lg:block bg-[var(--bg-surface-translucent)] backdrop-blur-md border-r border-[var(--border-default)] relative z-10 shrink-0 transition-all duration-200',
            desktopSidebarCollapsed ? 'w-0 overflow-hidden border-r-0' : 'w-60'
          )}
        >
          <div className="sticky top-16 h-[calc(100vh-4rem)]">{renderSidebarContent()}</div>
        </aside>

        {mobileDrawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-50 lg:hidden flex vll-fade-in"
          >
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-[var(--bg-surface)] h-full shadow-2xl border-r border-[var(--border-default)] flex flex-col z-10">
              <div className="h-16 px-4 border-b border-[var(--border-default)] flex items-center justify-between">
                <span className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                  <Menu className="w-4 h-4 text-[var(--accent-primary)]" />
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-[10px] bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                {renderSidebarContent(() => setMobileDrawerOpen(false))}
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 min-w-0 flex flex-col justify-between relative z-10">
          <div className="flex-1">{children}</div>

          <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-default)] mt-14 py-8 px-4 sm:px-8 text-xs text-[var(--text-muted)]">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-bold text-[var(--text-primary)]">Virtual Lab Library</div>
                <p className="text-[11px]">
                  Engineering Education, 3D Apparatus Visualization &amp; Virtual Simulation Platform
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link to="/departments" className="hover:text-[var(--accent-primary)] transition-colors">
                  Departments
                </Link>
                <Link to="/laboratories" className="hover:text-[var(--accent-primary)] transition-colors">
                  Laboratories
                </Link>
                <Link to="/experiments" className="hover:text-[var(--accent-primary)] transition-colors">
                  Experiments
                </Link>
                <Link to="/recent" className="hover:text-[var(--accent-primary)] transition-colors">
                  Recent
                </Link>
                <Link to="/bookmarks" className="hover:text-[var(--accent-primary)] transition-colors">
                  Saved
                </Link>
                <Link
                  to={isAdminAuthenticated ? '/admin' : '/login'}
                  className="text-[var(--accent-primary)] font-semibold inline-flex items-center gap-0.5 hover:underline"
                >
                  {isAdminAuthenticated ? 'Admin Workspace' : 'Admin Sign In'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
