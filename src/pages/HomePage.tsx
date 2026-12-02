import React, { useState, useMemo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  BookOpen,
  Search,
  Zap,
  Cog,
  Building2,
  Radio,
  Terminal,
  Globe,
  FlaskConical,
  Gauge,
  Activity,
  HeartPulse,
  ArrowRight,
  Clock,
  Bookmark,
  Box,
  Sliders,
  X,
  FolderOpen,
  Plus,
  Layers,
  ShieldCheck,
  Sparkles,
  Play,
} from 'lucide-react'
import { useLabStore } from '../context/LabStoreContext'
import {
  Card,
  Badge,
  SectionHeader,
  EmptyState,
  Button,
  StatCard,
  ResourceCard,
} from '../components/ui/DesignSystem'
import { cn } from '../lib/utils'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Cog,
  Building2,
  Radio,
  Terminal,
  Globe,
  FlaskConical,
  Gauge,
  Activity,
  HeartPulse,
}

interface AggregatedResource {
  id: string
  title: string
  fileType: string
  url: string
  departmentName?: string
  experimentTitle: string
  experimentSlug: string
  date?: string
  size?: string
}

export function HomePage() {
  const {
    departments,
    laboratories,
    experiments,
    recentLabIds,
    recentExperimentIds,
    bookmarkedExperimentIds,
    toggleBookmarkExperiment,
    role,
  } = useLabStore()

  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('all')
  const [resourceFilter, setResourceFilter] = useState<string>('ALL')
  const [expTab, setExpTab] = useState<'popular' | 'recent'>('popular')

  useEffect(() => {
    if (searchParams.get('focusSearch') === '1') {
      document.getElementById('global-hero-search')?.focus()
      const next = new URLSearchParams(searchParams)
      next.delete('focusSearch')
      setSearchParams(next, { replace: true })
    }
  }, [searchParams, setSearchParams])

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
  const draftCount = useMemo(
    () => experiments.filter((e) => e.status === 'draft' || !e.published).length,
    [experiments]
  )

  const studyResources = useMemo<AggregatedResource[]>(() => {
    const items: AggregatedResource[] = []
    visibleExperiments.forEach((exp) => {
      const dept = departments.find((d) => d.id === exp.departmentId)
      const downloads = Array.isArray(exp.downloads) ? exp.downloads : []
      downloads.forEach((dl: any, idx: number) => {
        if (!dl?.url) return
        const extMatch = String(dl.url).match(/\.([a-z0-9]+)(?:\?|$)/i)
        const fileType = (dl.type || dl.format || (extMatch ? extMatch[1] : 'FILE')).toUpperCase()
        items.push({
          id: `${exp.id}-dl-${idx}`,
          title: dl.title || dl.name || `${exp.title} (${fileType})`,
          fileType,
          url: dl.url,
          departmentName: dept?.shortName || dept?.name,
          experimentTitle: exp.title,
          experimentSlug: exp.slug,
          date: exp.createdAt ? new Date(exp.createdAt).toLocaleDateString() : undefined,
          size: dl.size,
        })
      })
      if (exp.circuitDiagramImageUrl?.trim()) {
        items.push({
          id: `${exp.id}-circuit`,
          title: `Circuit Diagram — ${exp.title}`,
          fileType: 'DIAGRAM',
          url: exp.circuitDiagramImageUrl,
          departmentName: dept?.shortName || dept?.name,
          experimentTitle: exp.title,
          experimentSlug: exp.slug,
          date: exp.createdAt ? new Date(exp.createdAt).toLocaleDateString() : undefined,
        })
      }
    })
    return items
  }, [visibleExperiments, departments])

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    return {
      matchingDepartments: visibleDepartments.filter(
        (d) => d.name.toLowerCase().includes(q) || d.shortName.toLowerCase().includes(q) || d.code.toLowerCase().includes(q)
      ),
      matchingLabs: visibleLabs.filter(
        (lab) =>
          lab.name.toLowerCase().includes(q) ||
          lab.code.toLowerCase().includes(q) ||
          lab.description.toLowerCase().includes(q) ||
          (lab.equipmentHighlights || []).some((eq) => eq.toLowerCase().includes(q))
      ),
      matchingExperiments: visibleExperiments.filter(
        (exp) =>
          exp.title.toLowerCase().includes(q) ||
          exp.code.toLowerCase().includes(q) ||
          exp.experimentNumber.toLowerCase().includes(q) ||
          exp.summary.toLowerCase().includes(q) ||
          (exp.topics || []).some((t) => t.toLowerCase().includes(q)) ||
          (exp.apparatus || []).some(
            (ap) => ap.name.toLowerCase().includes(q) || ap.specification.toLowerCase().includes(q)
          )
      ),
      matchingResources: studyResources.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.fileType.toLowerCase().includes(q) ||
          r.experimentTitle.toLowerCase().includes(q)
      ),
    }
  }, [query, visibleDepartments, visibleLabs, visibleExperiments, studyResources])

  const featuredLabs = useMemo(
    () => visibleLabs.filter((l) => (selectedDeptFilter === 'all' ? true : l.departmentId === selectedDeptFilter)),
    [visibleLabs, selectedDeptFilter]
  )
  const recentlyAddedExperiments = useMemo(
    () =>
      [...visibleExperiments]
        .filter((e) => (selectedDeptFilter === 'all' ? true : e.departmentId === selectedDeptFilter))
        .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')),
    [visibleExperiments, selectedDeptFilter]
  )
  const popularExperiments = useMemo(
    () =>
      [...visibleExperiments]
        .filter((e) => (selectedDeptFilter === 'all' ? true : e.departmentId === selectedDeptFilter))
        .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0)),
    [visibleExperiments, selectedDeptFilter]
  )
  const featuredVirtualLabs = useMemo(
    () =>
      visibleExperiments.filter(
        (e) =>
          (selectedDeptFilter === 'all' || e.departmentId === selectedDeptFilter) &&
          (e.has3dModel || e.hasSimulation || Boolean(e.customModelHtml) || Boolean(e.customSimulationHtml))
      ),
    [visibleExperiments, selectedDeptFilter]
  )
  const filteredResources = useMemo(
    () => (resourceFilter === 'ALL' ? studyResources : studyResources.filter((r) => r.fileType.includes(resourceFilter))),
    [studyResources, resourceFilter]
  )

  const recentLabs = recentLabIds
    .map((id) => visibleLabs.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))
  const recentExperiments = recentExperimentIds
    .map((id) => visibleExperiments.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))

  const activeExperimentList = expTab === 'popular' ? popularExperiments : recentlyAddedExperiments

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-11">
      {/* SECTION A — DISTINCT SAAS HERO WITH LIVE PLATFORM METRICS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#0F766E] text-white rounded-[18px] p-6 sm:p-10 shadow-[0_12px_32px_-12px_rgba(23,37,84,0.35)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-blue-100 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              <span>Interactive Engineering Labs &amp; 3D Simulations</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white leading-[1.15]">
                Explore Engineering Beyond the Classroom.
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
                Discover interactive virtual laboratories, practical experiments, 3D simulations and engineering study resources in one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/laboratories">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] bg-white text-[#172554] hover:bg-blue-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  Explore Laboratories <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <a href="#featured-virtual-labs">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] bg-white/10 hover:bg-white/18 text-white border border-white/25 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  <Box className="w-4 h-4 text-teal-300" />
                  Discover Virtual Labs
                </button>
              </a>
              {isStaff && (
                <Link to="/create">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] bg-[#0F766E] hover:bg-[#115E59] text-white border border-teal-400/30 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Create Experiment
                  </button>
                </Link>
              )}
            </div>

            <div className="pt-1 max-w-2xl">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
                <input
                  id="global-hero-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search departments, labs, experiments (EXP-01), apparatus, or manuals..."
                  aria-label="Search laboratories, experiments, and resources"
                  className="w-full h-11 pl-11 pr-20 rounded-[10px] bg-white text-[#172554] placeholder:text-slate-400 text-sm border border-white/30 focus:outline-none focus:ring-3 focus:ring-teal-300/50 transition-all shadow-xs"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 p-1.5 rounded-[8px] text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-mono absolute right-3.5 pointer-events-none">
                    ⌘K
                  </kbd>
                )}
              </div>
            </div>
          </div>

          {/* Right Quick Summary Strip (Real Counts Only) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="rounded-[14px] bg-white/10 border border-white/15 p-4 backdrop-blur-xs">
              <div className="text-2xl font-semibold text-white">{visibleDepartments.length}</div>
              <div className="text-xs text-blue-100/80 mt-0.5">Departments</div>
            </div>
            <div className="rounded-[14px] bg-white/10 border border-white/15 p-4 backdrop-blur-xs">
              <div className="text-2xl font-semibold text-white">{visibleLabs.length}</div>
              <div className="text-xs text-blue-100/80 mt-0.5">Laboratories</div>
            </div>
            <div className="rounded-[14px] bg-white/10 border border-white/15 p-4 backdrop-blur-xs">
              <div className="text-2xl font-semibold text-white">{visibleExperiments.length}</div>
              <div className="text-xs text-blue-100/80 mt-0.5">Experiments</div>
            </div>
            <div className="rounded-[14px] bg-white/10 border border-white/15 p-4 backdrop-blur-xs">
              <div className="text-2xl font-semibold text-teal-200">{featuredVirtualLabs.length}</div>
              <div className="text-xs text-blue-100/80 mt-0.5">3D &amp; Simulations</div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE SEARCH RESULTS */}
      {searchResults && (
        <section className="bg-white dark:bg-[#111827] border-2 border-[#2563EB]/40 rounded-[16px] p-5 sm:p-6 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-[#334155]">
            <div>
              <h2 className="text-base font-semibold text-[#172554] dark:text-[#F8FAFC]">
                Search Results for &ldquo;{query}&rdquo;
              </h2>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                {searchResults.matchingExperiments.length} experiments • {searchResults.matchingLabs.length} labs • {searchResults.matchingDepartments.length} departments • {searchResults.matchingResources.length} resources
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setQuery('')}>Clear Search</Button>
          </div>

          {searchResults.matchingDepartments.length === 0 &&
          searchResults.matchingLabs.length === 0 &&
          searchResults.matchingExperiments.length === 0 &&
          searchResults.matchingResources.length === 0 ? (
            <EmptyState
              icon={<Search className="w-5 h-5" />}
              title="No matching engineering resources"
              description={`No departments, labs, experiments, or files matched "${query}".`}
              action={<Button variant="outline" size="sm" onClick={() => setQuery('')}>Reset Search</Button>}
            />
          ) : (
            <div className="space-y-6">
              {searchResults.matchingExperiments.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Experiments ({searchResults.matchingExperiments.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.matchingExperiments.map((exp) => (
                      <ExperimentCard
                        key={exp.id}
                        exp={exp}
                        isBookmarked={bookmarkedExperimentIds.includes(exp.id)}
                        onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
                      />
                    ))}
                  </div>
                </div>
              )}
              {searchResults.matchingLabs.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Laboratories ({searchResults.matchingLabs.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.matchingLabs.map((lab) => <LabCard key={lab.id} lab={lab} />)}
                  </div>
                </div>
              )}
              {searchResults.matchingResources.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Study Resources ({searchResults.matchingResources.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {searchResults.matchingResources.slice(0, 6).map((res) => (
                      <ResourceCard
                        key={res.id}
                        title={res.title}
                        fileType={res.fileType}
                        department={res.departmentName}
                        experimentTitle={res.experimentTitle}
                        experimentSlug={res.experimentSlug}
                        url={res.url}
                        date={res.date}
                        size={res.size}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* ROLE WORKSPACE OVERVIEW */}
      {isStaff ? (
        <section className="space-y-4">
          <SectionHeader
            title="Instructor & Admin Workspace"
            subtitle="Live platform overview from your database"
            action={
              <div className="flex items-center gap-2">
                <Link to="/contributions"><Button variant="outline" size="sm">My Contributions</Button></Link>
                <Link to="/admin">
                  <Button variant="outline" size="sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" /> Admin Panel
                  </Button>
                </Link>
              </div>
            }
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Departments" value={visibleDepartments.length} sublabel="Active branches" icon={<Building2 className="w-4 h-4" />} tone="blue" />
            <StatCard label="Laboratories" value={visibleLabs.length} sublabel="Configured labs" icon={<FlaskConical className="w-4 h-4" />} tone="teal" />
            <StatCard label="Experiments" value={visibleExperiments.length} sublabel={draftCount > 0 ? `${draftCount} draft(s)` : 'All published'} icon={<BookOpen className="w-4 h-4" />} tone="slate" />
            <StatCard label="Virtual Labs" value={featuredVirtualLabs.length} sublabel={`${studyResources.length} study asset(s)`} icon={<Box className="w-4 h-4" />} tone="amber" />
          </div>
        </section>
      ) : (recentLabs.length > 0 || recentExperiments.length > 0 || bookmarkedExperimentIds.length > 0) ? (
        <section className="space-y-4">
          <SectionHeader
            title="Continue Learning"
            subtitle="Resume recently visited laboratories, experiments, and saved items"
            action={
              <div className="flex items-center gap-3 text-xs font-medium">
                <Link to="/bookmarks" className="text-[#64748B] hover:text-[#2563EB] inline-flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5" /> Saved ({bookmarkedExperimentIds.length})
                </Link>
                <Link to="/recent" className="text-[#2563EB] dark:text-[#60A5FA] inline-flex items-center gap-1 hover:underline">
                  Full History <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {recentExperiments.slice(0, 2).map((exp) => (
              <Link
                key={exp.id}
                to={`/experiment/${exp.slug}`}
                className="flex items-center justify-between p-4 rounded-[14px] bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] border-l-4 border-l-[#2563EB] hover:shadow-sm transition-all"
              >
                <div className="min-w-0 pr-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge mono tone="blue">{exp.code}</Badge>
                    <span className="text-xs text-[#64748B]">{exp.experimentNumber}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#172554] dark:text-[#F8FAFC] truncate">{exp.title}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0" />
              </Link>
            ))}
            {recentLabs.slice(0, 2).map((lab) => (
              <Link
                key={lab.id}
                to={`/laboratory/${lab.slug}`}
                className="flex items-center justify-between p-4 rounded-[14px] bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] border-l-4 border-l-[#0F766E] hover:shadow-sm transition-all"
              >
                <div className="min-w-0 pr-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge mono tone="teal">{lab.code}</Badge>
                    <span className="text-xs text-[#64748B]">Semester {lab.semester}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#172554] dark:text-[#F8FAFC] truncate">{lab.name}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* SECTION B — DEPARTMENT EXPLORER */}
      <section className="space-y-4">
        <SectionHeader
          title="Engineering Departments"
          subtitle="Filter laboratories below by branch or open a department portal"
          action={
            <Link to="/departments" className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1">
              View All ({visibleDepartments.length}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedDeptFilter('all')}
            className={cn(
              'px-3.5 py-1.5 rounded-[8px] text-xs font-medium border shrink-0 transition-colors cursor-pointer',
              selectedDeptFilter === 'all'
                ? 'bg-[#172554] dark:bg-[#2563EB] text-white border-transparent'
                : 'bg-white dark:bg-[#111827] text-[#64748B] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155]'
            )}
          >
            All Departments
          </button>
          {visibleDepartments.map((dept) => (
            <button
              key={dept.id}
              type="button"
              onClick={() => setSelectedDeptFilter(selectedDeptFilter === dept.id ? 'all' : dept.id)}
              className={cn(
                'px-3.5 py-1.5 rounded-[8px] text-xs font-medium border shrink-0 transition-colors cursor-pointer',
                selectedDeptFilter === dept.id
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white dark:bg-[#111827] text-[#64748B] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155]'
              )}
            >
              {dept.shortName}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleDepartments.slice(0, 6).map((dept) => {
            const IconComp = ICON_MAP[dept.iconName] || Zap
            const labCount = visibleLabs.filter((l) => l.departmentId === dept.id).length
            const expCount = visibleExperiments.filter((e) => e.departmentId === dept.id).length
            return (
              <Link key={dept.id} to={`/department/${dept.slug}`} className="group block">
                <Card className="p-5 h-full flex flex-col justify-between hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-[10px] bg-blue-50 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-500/30 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge mono tone="slate">{dept.code}</Badge>
                    </div>
                    <h3 className="text-base font-semibold text-[#172554] dark:text-[#F8FAFC] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8] line-clamp-2 leading-relaxed">{dept.description}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span>
                      <strong className="font-semibold text-[#172554] dark:text-[#F8FAFC]">{labCount}</strong> Labs •{' '}
                      <strong className="font-semibold text-[#172554] dark:text-[#F8FAFC]">{expCount}</strong> Experiments
                    </span>
                    <span className="font-medium text-[#2563EB] dark:text-[#60A5FA] inline-flex items-center gap-1">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* SECTION C — FEATURED LABORATORIES */}
      <section className="space-y-4">
        <SectionHeader
          title="Featured Laboratories"
          subtitle="Structured curricular laboratories equipped with virtual benches and apparatus guides"
          action={
            <Link to="/laboratories" className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1">
              All Laboratories <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        {featuredLabs.length === 0 ? (
          <EmptyState
            icon={<FlaskConical className="w-5 h-5" />}
            title="No laboratories in this department filter"
            description="Reset the department filter to browse all available laboratories."
            action={<Button variant="outline" size="sm" onClick={() => setSelectedDeptFilter('all')}>Show All Departments</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredLabs.slice(0, 6).map((lab) => <LabCard key={lab.id} lab={lab} />)}
          </div>
        )}
      </section>

      {/* SECTION D — EXPERIMENTS */}
      <section className="space-y-4">
        <SectionHeader
          title="Experiments"
          subtitle="Practical engineering procedures with equations, observations, and viva preparation"
          action={
            <div className="inline-flex items-center p-0.5 rounded-[10px] border border-[#E2E8F0] dark:border-[#334155] bg-[#F1F5F9] dark:bg-[#1E293B]">
              <button
                type="button"
                onClick={() => setExpTab('popular')}
                className={cn(
                  'px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer',
                  expTab === 'popular' ? 'bg-white dark:bg-[#111827] text-[#172554] dark:text-[#F8FAFC] shadow-2xs' : 'text-[#64748B] dark:text-[#94A3B8]'
                )}
              >
                Popular
              </button>
              <button
                type="button"
                onClick={() => setExpTab('recent')}
                className={cn(
                  'px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer',
                  expTab === 'recent' ? 'bg-white dark:bg-[#111827] text-[#172554] dark:text-[#F8FAFC] shadow-2xs' : 'text-[#64748B] dark:text-[#94A3B8]'
                )}
              >
                Recently Added
              </button>
            </div>
          }
        />
        {activeExperimentList.length === 0 ? (
          <EmptyState icon={<BookOpen className="w-5 h-5" />} title="No experiments found" description="No experiments match the active department filter." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeExperimentList.slice(0, 6).map((exp) => (
              <ExperimentCard
                key={exp.id}
                exp={exp}
                showViews={expTab === 'popular'}
                isBookmarked={bookmarkedExperimentIds.includes(exp.id)}
                onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* SECTION E — FEATURED VIRTUAL LABS */}
      <section id="featured-virtual-labs" className="space-y-4 scroll-mt-20">
        <SectionHeader
          title="Interactive Virtual Labs & 3D Models"
          subtitle="Browser-based 3D apparatus assemblies and live circuit/machine simulations"
          action={
            <Link to="/experiments" className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1">
              Browse All Experiments <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        {featuredVirtualLabs.length === 0 ? (
          <EmptyState icon={<Box className="w-5 h-5" />} title="No interactive virtual labs in this filter" description="Attach an HTML 3D model or virtual simulation to an experiment to showcase it here." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredVirtualLabs.slice(0, 6).map((exp) => {
              const lab = laboratories.find((l) => l.id === exp.labId)
              return (
                <Link key={exp.id} to={`/experiment/${exp.slug}`} className="group block">
                  <Card className="overflow-hidden h-full flex flex-col justify-between hover:border-[#0F766E] dark:hover:border-[#2DD4BF] hover:shadow-md">
                    <div className="h-28 bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#134E4A] p-4 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-white/15 font-mono text-[11px]">{exp.code}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-300">
                          <Play className="w-3.5 h-3.5 fill-current" /> Interactive Lab
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-200">
                        {(exp.has3dModel || exp.customModelHtml) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-500/20 text-teal-200">
                            <Box className="w-3 h-3" /> 3D Model
                          </span>
                        )}
                        {(exp.hasSimulation || exp.customSimulationHtml) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/20 text-blue-200">
                            <Sliders className="w-3 h-3" /> Simulation
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <h3 className="text-sm sm:text-base font-semibold text-[#172554] dark:text-[#F8FAFC] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors line-clamp-2">
                          {exp.title}
                        </h3>
                        <p className="text-xs text-[#64748B] dark:text-[#94A3B8] line-clamp-2 leading-relaxed">{exp.summary}</p>
                      </div>
                      <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
                        <span className="truncate pr-2">{lab?.name || exp.experimentNumber}</span>
                        <span className="font-medium text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1 shrink-0">
                          Launch <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* SECTION F — STUDY RESOURCES */}
      <section className="space-y-4">
        <SectionHeader
          title="Study Resources & Lab Manuals"
          subtitle="Downloadable manuals, PPTs, circuit diagrams, and reference sheets linked to experiments"
          action={
            studyResources.length > 0 ? (
              <div className="flex items-center gap-1.5 flex-wrap">
                {['ALL', 'PDF', 'PPT', 'DOC', 'DIAGRAM'].map((ft) => (
                  <button
                    key={ft}
                    type="button"
                    onClick={() => setResourceFilter(ft)}
                    className={cn(
                      'px-2.5 py-1 rounded-[8px] text-xs font-medium border transition-colors cursor-pointer',
                      resourceFilter === ft
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-white dark:bg-[#111827] text-[#64748B] border-[#E2E8F0] dark:border-[#334155]'
                    )}
                  >
                    {ft === 'ALL' ? 'All' : ft}
                  </button>
                ))}
              </div>
            ) : undefined
          }
        />
        {filteredResources.length === 0 ? (
          <EmptyState
            icon={<FolderOpen className="w-5 h-5" />}
            title="No study resources in this filter"
            description="Uploaded PDFs, PPT decks, Word manuals, and circuit diagrams attached to experiments will appear here automatically."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.slice(0, 6).map((res) => (
              <ResourceCard
                key={res.id}
                title={res.title}
                fileType={res.fileType}
                department={res.departmentName}
                experimentTitle={res.experimentTitle}
                experimentSlug={res.experimentSlug}
                url={res.url}
                date={res.date}
                size={res.size}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export function LabCard({ lab }: { lab: any }) {
  const { departments, experiments } = useLabStore()
  const dept = departments.find((d) => d.id === lab.departmentId)
  const expCount = experiments.filter((e) => e.labId === lab.id).length

  return (
    <Link to={`/laboratory/${lab.slug}`} className="group block">
      <Card className="p-5 h-full flex flex-col justify-between hover:border-[#0F766E] dark:hover:border-[#2DD4BF] hover:shadow-md border-t-4 border-t-[#0F766E]">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Badge mono tone="teal">{lab.code}</Badge>
              {dept && <Badge tone="slate">{dept.shortName}</Badge>}
            </div>
            <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">Semester {lab.semester}</span>
          </div>
          <h3 className="text-base font-semibold text-[#172554] dark:text-[#F8FAFC] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
            {lab.name}
          </h3>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed line-clamp-2">{lab.description}</p>
          {lab.equipmentHighlights?.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-1.5">
              {lab.equipmentHighlights.slice(0, 4).map((eq: string) => (
                <span key={eq} className="px-2 py-0.5 rounded-[6px] bg-slate-100 dark:bg-[#1E293B] text-[11px] font-medium text-[#475569] dark:text-[#CBD5E1]">
                  {eq}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>
            <strong className="font-semibold text-[#172554] dark:text-[#F8FAFC]">{expCount}</strong> Experiments{lab.roomNumber ? ` • ${lab.roomNumber}` : ''}
          </span>
          <span className="font-medium text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1">
            Open Lab <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Card>
    </Link>
  )
}

export function ExperimentCard({
  exp,
  isBookmarked,
  onToggleBookmark,
  showViews,
}: {
  exp: any
  isBookmarked: boolean
  onToggleBookmark: () => void
  showViews?: boolean
}) {
  return (
    <Card className="p-5 hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:shadow-md flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge mono tone="blue">{exp.code}</Badge>
            <Badge mono tone="slate">{exp.experimentNumber}</Badge>
            <Badge tone={exp.difficulty === 'Advanced' ? 'amber' : 'teal'}>{exp.difficulty}</Badge>
            {exp.status === 'draft' && <Badge tone="amber">Draft</Badge>}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onToggleBookmark()
            }}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark experiment'}
            className={cn(
              'p-2 rounded-[8px] border transition-colors cursor-pointer shrink-0',
              isBookmarked
                ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-300'
                : 'bg-[#F8FAFC] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-[#334155] text-[#94A3B8] hover:text-[#172554] dark:hover:text-[#F8FAFC]'
            )}
          >
            <Bookmark className={cn('w-4 h-4', isBookmarked && 'fill-current')} />
          </button>
        </div>
        <Link to={`/experiment/${exp.slug}`} className="block mt-3 group">
          <h3 className="text-base font-semibold text-[#172554] dark:text-[#F8FAFC] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] leading-snug transition-colors">
            {exp.title}
          </h3>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] line-clamp-2 mt-1.5 leading-relaxed">{exp.summary}</p>
        </Link>
      </div>
      <Link
        to={`/experiment/${exp.slug}`}
        className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#334155] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]"
      >
        <div className="flex items-center gap-3">
          {(exp.has3dModel || exp.customModelHtml) && (
            <span className="inline-flex items-center gap-1 font-medium text-[#0F766E] dark:text-[#2DD4BF]">
              <Box className="w-3.5 h-3.5" /> 3D
            </span>
          )}
          {(exp.hasSimulation || exp.customSimulationHtml) && (
            <span className="inline-flex items-center gap-1 font-medium text-[#2563EB] dark:text-[#60A5FA]">
              <Sliders className="w-3.5 h-3.5" /> Sim
            </span>
          )}
          {exp.estimatedMinutes && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {exp.estimatedMinutes}m
            </span>
          )}
        </div>
        <span className="font-medium text-[#2563EB] dark:text-[#60A5FA] inline-flex items-center gap-1">
          {showViews && exp.viewsCount ? `${exp.viewsCount} views • Open` : 'Open Lab'} <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </Link>
    </Card>
  )
}
