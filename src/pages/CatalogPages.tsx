import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  FlaskConical,
  BookOpen,
  History,
  Bookmark,
  Plus,
  Search,
  ArrowRight,
  Trash2,
  Edit3,
} from 'lucide-react'
import { useLabStore } from '../context/LabStoreContext'
import {
  Card,
  Badge,
  PageHeader,
  EmptyState,
  Button,
  inputClassName,
} from '../components/ui/DesignSystem'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { LabCard, ExperimentCard } from '../components/cards/LabCards'

/* 1. All Departments Directory */
export function AllDepartmentsPage() {
  const { departments, laboratories, experiments, role } = useLabStore()
  const [filter, setFilter] = useState('')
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

  const list = visibleDepartments.filter(
    (d) =>
      d.name.toLowerCase().includes(filter.toLowerCase()) ||
      d.shortName.toLowerCase().includes(filter.toLowerCase()) ||
      d.code.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Departments' }]}
        title="All Engineering Departments"
        description="Complete academic catalog of engineering disciplines supported in Virtual Lab Library"
      />

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter departments by name or code..."
          aria-label="Filter departments"
          className={`${inputClassName} pl-10`}
        />
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={<Search className="w-5 h-5" />}
          title="No matching departments"
          description="Try clearing your search term to see all engineering departments."
          action={
            <Button variant="outline" size="sm" onClick={() => setFilter('')}>
              Clear Filter
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((dept) => {
            const labCount = visibleLabs.filter((l) => l.departmentId === dept.id).length
            const expCount = visibleExperiments.filter((e) => e.departmentId === dept.id).length
            return (
              <Link key={dept.id} to={`/department/${dept.slug}`} className="group block h-full">
                <Card className="p-5 h-full flex flex-col justify-between hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)]">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <Badge mono tone="teal">{dept.code}</Badge>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {labCount} Labs
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {dept.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[var(--border-default)] flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">{expCount} Experiments</span>
                    <span className="font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1">
                      Open Department{' '}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* 2. All Laboratories Directory */
export function AllLaboratoriesPage() {
  const { laboratories, departments, role } = useLabStore()
  const [deptId, setDeptId] = useState('all')
  const [search, setSearch] = useState('')
  const isStaff = role === 'admin' || role === 'instructor'

  const visibleDepartments = useMemo(
    () => departments.filter((d) => d.published || isStaff),
    [departments, isStaff]
  )
  const visibleLabs = useMemo(
    () => laboratories.filter((l) => l.published || isStaff),
    [laboratories, isStaff]
  )

  const filtered = visibleLabs.filter((lab) => {
    const matchesDept = deptId === 'all' || lab.departmentId === deptId
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      lab.name.toLowerCase().includes(q) ||
      lab.code.toLowerCase().includes(q) ||
      (lab.description || '').toLowerCase().includes(q)
    return matchesDept && matchesSearch
  })

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Laboratories' }]}
        title="Engineering Laboratories Directory"
        description={`Browse ${filtered.length} physical and virtual laboratories across semesters`}
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search laboratory name or course code (e.g., EEPC-2201)..."
            aria-label="Search laboratories"
            className={`${inputClassName} pl-10`}
          />
        </div>
        <select
          value={deptId}
          onChange={(e) => setDeptId(e.target.value)}
          aria-label="Filter laboratories by department"
          className={`${inputClassName} sm:w-64`}
        >
          <option value="all">All Departments</option>
          {visibleDepartments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FlaskConical className="w-5 h-5" />}
          title="No matching laboratories"
          description="Try clearing the department filter or search query."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setDeptId('all')
                setSearch('')
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
        </div>
      )}
    </div>
  )
}

/* 3. All Experiments Directory */
export function AllExperimentsPage() {
  const { experiments, departments, bookmarkedExperimentIds, toggleBookmarkExperiment, role } =
    useLabStore()
  const [deptId, setDeptId] = useState('all')
  const [search, setSearch] = useState('')
  const [limit, setLimit] = useState(24)
  const isStaff = role === 'admin' || role === 'instructor'

  const visibleDepartments = useMemo(
    () => departments.filter((d) => d.published || isStaff),
    [departments, isStaff]
  )
  const visibleExperiments = useMemo(
    () => experiments.filter((e) => (e.published && e.status === 'published') || isStaff),
    [experiments, isStaff]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return visibleExperiments.filter((exp) => {
      const matchesDept = deptId === 'all' || exp.departmentId === deptId
      const matchesSearch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.code.toLowerCase().includes(q) ||
        exp.experimentNumber.toLowerCase().includes(q) ||
        (exp.summary || '').toLowerCase().includes(q)
      return matchesDept && matchesSearch
    })
  }, [visibleExperiments, deptId, search])

  const shown = filtered.slice(0, limit)

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Experiments' }]}
        title="All Laboratory Experiments"
        description={`Showing ${shown.length} of ${filtered.length} interactive 3D and simulated experiments`}
        actions={
          isStaff ? (
            <Link to="/create">
              <Button variant="primary" size="sm">
                <Plus className="w-4 h-4" /> Create New Experiment
              </Button>
            </Link>
          ) : undefined
        }
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setLimit(24)
            }}
            placeholder="Search by experiment title, number (EXP-01), or code..."
            aria-label="Search experiments"
            className={`${inputClassName} pl-10`}
          />
        </div>
        <select
          value={deptId}
          onChange={(e) => {
            setDeptId(e.target.value)
            setLimit(24)
          }}
          aria-label="Filter experiments by department"
          className={`${inputClassName} sm:w-64`}
        >
          <option value="all">All Departments</option>
          {visibleDepartments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="w-5 h-5" />}
          title="No experiments match your filter"
          description="Try clearing your search query or selecting a different department."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setDeptId('all')
                setSearch('')
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {shown.map((exp) => (
              <ExperimentCard
                key={exp.id}
                exp={exp}
                isBookmarked={bookmarkedExperimentIds.includes(exp.id)}
                onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
              />
            ))}
          </div>

          {filtered.length > shown.length && (
            <div className="flex justify-center pt-2">
              <Button variant="outline" size="md" onClick={() => setLimit((l) => l + 24)}>
                Load More Experiments ({filtered.length - shown.length} remaining)
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* 4. Recently Visited Page */
export function RecentlyVisitedPage() {
  const {
    laboratories,
    experiments,
    recentLabIds,
    recentExperimentIds,
    bookmarkedExperimentIds,
    toggleBookmarkExperiment,
  } = useLabStore()

  const recentLabs = recentLabIds
    .map((id) => laboratories.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))

  const recentExps = recentExperimentIds
    .map((id) => experiments.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Recently Visited' }]}
        title="Recently Visited Laboratories & Experiments"
        description="Automatically tracked from your active learning sessions"
      />

      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Recently Visited Experiments ({recentExps.length})
        </h2>
        {recentExps.length === 0 ? (
          <EmptyState
            icon={<History className="w-5 h-5" />}
            title="No recently visited experiments"
            description="Open any experiment to automatically add it to your quick-access history."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentExps.map((exp) => (
              <ExperimentCard
                key={exp.id}
                exp={exp}
                isBookmarked={bookmarkedExperimentIds.includes(exp.id)}
                onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
              />
            ))}
          </div>
        )}
      </div>

      {recentLabs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Recently Visited Laboratories ({recentLabs.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentLabs.map((lab) => (
              <LabCard key={lab.id} lab={lab} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* 5. Favorites / Bookmarks Page */
export function BookmarksPage() {
  const { experiments, bookmarkedExperimentIds, toggleBookmarkExperiment } = useLabStore()
  const bookmarked = experiments.filter((e) => bookmarkedExperimentIds.includes(e.id))

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Bookmarks' }]}
        title="Favorites & Bookmarked Experiments"
        description="Saved experiments for quick exam revision and laboratory preparation"
      />

      {bookmarked.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="w-5 h-5" />}
          title="No bookmarked experiments yet"
          description="Tap the bookmark icon on any experiment card to save it here for instant access."
          action={
            <Link to="/experiments">
              <Button variant="primary" size="sm">
                Browse All Experiments
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarked.map((exp) => (
            <ExperimentCard
              key={exp.id}
              exp={exp}
              isBookmarked={true}
              onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/* 6. My Contributions Page (Instructor / Admin) */
export function MyContributionsPage() {
  const { experiments, laboratories, departments, deleteExperiment } = useLabStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'modified' | 'created' | 'expNo'>('modified')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [pendingDelete, setPendingDelete] = useState<{ id: string; title: string } | null>(null)

  const deptMap = useMemo<Record<string, string>>(
    () => Object.fromEntries(departments.map((d: any) => [d.id, d.name || d.shortName || d.id])),
    [departments]
  )
  const labMap = useMemo<Record<string, string>>(
    () => Object.fromEntries(laboratories.map((l: any) => [l.id, l.name || l.shortName || l.id])),
    [laboratories]
  )

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = (experiments || []).filter((exp: any) => {
      if (!q) return true
      const branchName = String(deptMap[exp.departmentId] || exp.departmentId || '').toLowerCase()
      const labName = String(labMap[exp.labId] || exp.labId || '').toLowerCase()
      return (
        String(exp.title || '').toLowerCase().includes(q) ||
        String(exp.code || '').toLowerCase().includes(q) ||
        String(exp.slug || '').toLowerCase().includes(q) ||
        branchName.includes(q) ||
        labName.includes(q)
      )
    })

    const parseExpNo = (e: any) => {
      const m = String(e.code || e.title || '').match(/(\d+)/)
      return m ? parseInt(m[1], 10) : Number.MAX_SAFE_INTEGER
    }

    return [...list].sort((a: any, b: any) => {
      let cmp = 0
      if (sortBy === 'created') {
        cmp = new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
      } else if (sortBy === 'modified') {
        cmp =
          new Date(a.updatedAt || a.createdAt || 0).getTime() -
          new Date(b.updatedAt || b.createdAt || 0).getTime()
      } else {
        cmp = parseExpNo(a) - parseExpNo(b)
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [experiments, searchQuery, sortBy, sortDir, deptMap, labMap])

  const groupedByBranchAndLab = useMemo(() => {
    const groups: Record<
      string,
      { branchLabel: string; labs: Record<string, { labLabel: string; items: any[] }> }
    > = {}

    for (const exp of filteredAndSorted) {
      const branchKey = exp.departmentId || 'general-branch'
      const branchLabel = deptMap[branchKey] || 'General Branch'
      const labKey = exp.labId || 'general-lab'
      const labLabel = labMap[labKey] || 'General Laboratory'

      if (!groups[branchKey]) {
        groups[branchKey] = { branchLabel, labs: {} }
      }
      if (!groups[branchKey].labs[labKey]) {
        groups[branchKey].labs[labKey] = { labLabel, items: [] }
      }
      groups[branchKey].labs[labKey].items.push(exp)
    }

    return Object.entries(groups).map(([branchKey, g]) => ({
      branchKey,
      branchLabel: g.branchLabel,
      labs: Object.entries(g.labs).map(([labKey, l]) => ({
        labKey,
        labLabel: l.labLabel,
        items: l.items,
      })),
    }))
  }, [filteredAndSorted, deptMap, labMap])

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'My Contributions' }]}
        title="My Contributions & Drafts"
        description="Experiments organized by branch and laboratory with instant search and sorting."
        actions={
          <Link to="/create">
            <Button variant="primary" size="sm">
              <Plus className="w-4 h-4" /> New Experiment
            </Button>
          </Link>
        }
      />

      <Card className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between p-4">
        <div className="relative flex-1 md:max-w-md">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by experiment title, exp code, branch, or lab..."
            aria-label="Search contributions"
            className={`${inputClassName} pl-10`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="contrib-sort" className="text-xs font-semibold text-[var(--text-muted)]">
            Sort by:
          </label>
          <select
            id="contrib-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'modified' | 'created' | 'expNo')}
            className={`${inputClassName} w-auto`}
          >
            <option value="modified">Date Modified</option>
            <option value="created">Date Created</option>
            <option value="expNo">Experiment No.</option>
          </select>

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
          >
            {sortDir === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </Button>
        </div>
      </Card>

      {groupedByBranchAndLab.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="w-5 h-5" />}
          title="No matching experiments found"
          description="Try clearing your search query or create a new experiment."
        />
      ) : (
        <div className="space-y-6">
          {groupedByBranchAndLab.map((branchGroup) => (
            <Card key={branchGroup.branchKey} className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-2.5">
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {branchGroup.branchLabel}
                </h2>
                <Badge tone="teal">
                  {branchGroup.labs.reduce((acc: number, l) => acc + l.items.length, 0)} experiments
                </Badge>
              </div>

              <div className="space-y-4">
                {branchGroup.labs.map((labGroup) => (
                  <div
                    key={labGroup.labKey}
                    className="rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-muted)] p-3.5 sm:p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        {labGroup.labLabel}
                      </h3>
                      <span className="text-xs text-[var(--text-muted)]">
                        {labGroup.items.length} item{labGroup.items.length === 1 ? '' : 's'}
                      </span>
                    </div>

                    <div className="divide-y divide-[var(--border-default)]">
                      {labGroup.items.map((exp: any) => (
                        <div
                          key={exp.id}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              {exp.code && <Badge mono tone="slate">{exp.code}</Badge>}
                              {exp.status === 'draft' && <Badge tone="amber">Draft</Badge>}
                              <Link
                                to={`/experiment/${exp.slug}`}
                                className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                              >
                                {exp.title}
                              </Link>
                            </div>
                            <div className="text-xs text-[var(--text-muted)] flex flex-wrap gap-3">
                              <span>
                                Created:{' '}
                                {exp.createdAt ? new Date(exp.createdAt).toLocaleDateString() : '—'}
                              </span>
                              <span>
                                Modified:{' '}
                                {exp.updatedAt ? new Date(exp.updatedAt).toLocaleDateString() : '—'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <Link to={`/edit/${exp.slug}`}>
                              <Button variant="outline" size="sm">
                                <Edit3 className="w-3.5 h-3.5" /> Edit
                              </Button>
                            </Link>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setPendingDelete({ id: exp.id, title: exp.title })}
                              className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Experiment?"
        message={
          pendingDelete
            ? `Permanently delete "${pendingDelete.title}" and its linked GitHub lab files? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete Experiment"
        variant="danger"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            deleteExperiment(pendingDelete.id)
          }
          setPendingDelete(null)
        }}
      />
    </div>
  )
}
