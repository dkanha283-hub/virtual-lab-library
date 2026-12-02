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
  ShieldCheck,
  Sparkles,
  Play,
  Cpu,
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
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { HeroEngineering3D } from '../components/visuals/HeroEngineering3D'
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
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-12 relative z-10">
      {/* 1. FUTURISTIC 3D ENGINEERING HERO SECTION */}
      <section className="relative overflow-hidden rounded-[20px] bg-[#060C1D] border border-cyan-400/20 shadow-[0_24px_60px_-20px_rgba(2,6,23,0.75)] text-white">
        {/* Internal Hero Glow & Circuit Mesh */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(37,99,235,0.34), transparent 52%), radial-gradient(circle at 82% 55%, rgba(6,182,212,0.28), transparent 48%), radial-gradient(circle at 60% 95%, rgba(124,58,237,0.24), transparent 50%)',
          }}
        />
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 1000 500"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path d="M0 90 H210 L260 140 H520 L570 90 H1000" stroke="#38BDF8" strokeWidth="1" />
          <path d="M0 390 H290 L340 340 H690 L740 390 H1000" stroke="#22D3EE" strokeWidth="1" />
          <path
            d="M0 90 H210 L260 140 H520 L570 90 H1000"
            stroke="#38BDF8"
            strokeWidth="2"
            className="vll-pulse-line"
          />
          <path
            d="M1000 390 H740 L690 340 H340 L290 390 H0"
            stroke="#2DD4BF"
            strokeWidth="2"
            className="vll-pulse-line-slow"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-9 lg:p-10">
          {/* Left Copy, Actions & Search */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/12 border border-cyan-400/30 text-cyan-200 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Next-Generation Virtual Engineering University</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-white">
                Explore Engineering{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                  Beyond the Classroom.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Discover interactive virtual laboratories, realistic 3D simulations, practical experiments, and engineering learning resources in one intelligent platform.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link to="/laboratories">
                <Button variant="primary" size="md">
                  Explore Laboratories <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="#featured-virtual-labs">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-[10px] bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-100 border border-cyan-400/35 text-xs sm:text-sm font-medium transition-all cursor-pointer"
                >
                  <Box className="w-4 h-4 text-cyan-300" />
                  Discover Virtual Labs
                </button>
              </a>
              <Link to="/experiments">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-[10px] bg-white/8 hover:bg-white/15 text-slate-100 border border-white/15 text-xs sm:text-sm font-medium transition-all cursor-pointer"
                >
                  Explore Experiments
                </button>
              </Link>
              {isStaff && (
                <Link to="/create">
                  <Button variant="secondary" size="md">
                    <Plus className="w-4 h-4" /> Create
                  </Button>
                </Link>
              )}
            </div>

            {/* Futuristic Glass Search Bar */}
            <div className="pt-1 max-w-xl">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-cyan-300 absolute left-4 pointer-events-none" />
                <input
                  id="global-hero-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search laboratories, experiments (EXP-01), apparatus, or manuals..."
                  aria-label="Search laboratories, experiments, and resources"
                  className="w-full h-11 pl-11 pr-20 rounded-[11px] bg-slate-950/75 hover:bg-slate-950/90 focus:bg-slate-950 text-white placeholder:text-slate-400 text-sm border border-cyan-400/30 focus:border-cyan-300 focus:outline-none focus:ring-3 focus:ring-cyan-400/25 transition-all"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 p-1.5 rounded-[8px] text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-white/10 border border-white/15 text-cyan-200 text-[10px] font-mono absolute right-3.5 pointer-events-none">
                    ⌘K
                  </kbd>
                )}
              </div>
            </div>
          </div>

          {/* Right Live Three.js 3D Electric Machine Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full rounded-[16px] bg-slate-950/45 border border-cyan-400/20 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/70 border border-cyan-400/30 text-[10px] font-mono text-cyan-200">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                3D MACHINE ENGINE • LIVE
              </div>
              <HeroEngineering3D />
              <div className="px-4 py-2.5 border-t border-cyan-400/15 bg-slate-950/60 flex items-center justify-between text-[11px] font-mono text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyan-300" />
                  Stator • Flux • Rotor
                </span>
                <span className="text-cyan-300">WebGL 60 FPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Live Platform Statistics Bar (Real Database Values) */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 border-t border-cyan-400/15 bg-slate-950/55 divide-x divide-y sm:divide-y-0 divide-cyan-400/15">
          <div className="px-5 py-3.5">
            <div className="text-2xl font-semibold text-white">
              <AnimatedCounter value={visibleDepartments.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Departments</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-2xl font-semibold text-white">
              <AnimatedCounter value={visibleLabs.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Laboratories</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-2xl font-semibold text-white">
              <AnimatedCounter value={visibleExperiments.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">Experiments</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-2xl font-semibold text-cyan-300">
              <AnimatedCounter value={featuredVirtualLabs.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">3D &amp; Simulations</div>
          </div>
        </div>
      </section>

      {/* LIVE SEARCH RESULTS */}
      {searchResults && (
        <section className="bg-white/92 dark:bg-[#0D1526]/90 backdrop-blur-md border border-blue-500/40 dark:border-cyan-400/40 rounded-[16px] p-5 sm:p-6 space-y-6 shadow-[var(--shadow-glow)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-cyan-400/15">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Search Results for &ldquo;{query}&rdquo;
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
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
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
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
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Laboratories ({searchResults.matchingLabs.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.matchingLabs.map((lab) => <LabCard key={lab.id} lab={lab} />)}
                  </div>
                </div>
              )}
              {searchResults.matchingResources.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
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
            title="Instructor & Admin Command Center"
            subtitle="Real-time metrics synced directly from your database"
            action={
              <div className="flex items-center gap-2">
                <Link to="/contributions"><Button variant="outline" size="sm">My Contributions</Button></Link>
                <Link to="/admin">
                  <Button variant="outline" size="sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-300" /> Admin Panel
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
            subtitle="Jump right back into your active laboratories and experiments"
            action={
              <div className="flex items-center gap-3 text-xs font-medium">
                <Link to="/bookmarks" className="text-slate-500 hover:text-blue-600 dark:hover:text-cyan-300 inline-flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5" /> Saved ({bookmarkedExperimentIds.length})
                </Link>
                <Link to="/recent" className="text-blue-600 dark:text-cyan-300 inline-flex items-center gap-1 hover:underline">
                  History <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {recentExperiments.slice(0, 2).map((exp) => (
              <Link key={exp.id} to={`/experiment/${exp.slug}`} className="group block">
                <Card className="p-4 flex items-center justify-between border-l-4 border-l-blue-500 hover:-translate-y-0.5 hover:border-blue-400/60 dark:hover:border-cyan-400/50">
                  <div className="min-w-0 pr-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge mono tone="blue">{exp.code}</Badge>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{exp.experimentNumber}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 truncate transition-colors">
                      {exp.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-blue-500 dark:text-cyan-300 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </Card>
              </Link>
            ))}
            {recentLabs.slice(0, 2).map((lab) => (
              <Link key={lab.id} to={`/laboratory/${lab.slug}`} className="group block">
                <Card className="p-4 flex items-center justify-between border-l-4 border-l-teal-500 hover:-translate-y-0.5 hover:border-teal-400/60 dark:hover:border-cyan-400/50">
                  <div className="min-w-0 pr-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge mono tone="teal">{lab.code}</Badge>
                      <span className="text-xs text-slate-500 dark:text-slate-400">Semester {lab.semester}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-cyan-300 truncate transition-colors">
                      {lab.name}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-teal-500 dark:text-cyan-300 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 2. ENGINEERING DEPARTMENTS */}
      <section className="space-y-4">
        <SectionHeader
          title="Engineering Departments"
          subtitle="Filter laboratories by branch or open a dedicated department portal"
          action={
            <Link to="/departments" className="text-xs font-medium text-blue-600 dark:text-cyan-300 hover:underline inline-flex items-center gap-1">
              View All ({visibleDepartments.length}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedDeptFilter('all')}
            className={cn(
              'px-3.5 py-1.5 rounded-[9px] text-xs font-medium border shrink-0 transition-all cursor-pointer',
              selectedDeptFilter === 'all'
                ? 'bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white border-transparent shadow-xs'
                : 'bg-white/80 dark:bg-[#0D1526]/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-cyan-400/20'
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
                'px-3.5 py-1.5 rounded-[9px] text-xs font-medium border shrink-0 transition-all cursor-pointer',
                selectedDeptFilter === dept.id
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-white/80 dark:bg-[#0D1526]/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-cyan-400/20'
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
                <Card className="overflow-hidden h-full flex flex-col justify-between hover:-translate-y-1 hover:border-blue-500/60 dark:hover:border-cyan-400/50 hover:shadow-[var(--shadow-glow)]">
                  <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500" />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-[11px] bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/30 flex items-center justify-center text-blue-600 dark:text-cyan-300">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <Badge mono tone="blue">{dept.code}</Badge>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                        {dept.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">{dept.description}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-200/70 dark:border-cyan-400/15 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-white">{labCount}</strong> Labs •{' '}
                        <strong className="font-semibold text-slate-900 dark:text-white">{expCount}</strong> Experiments
                      </span>
                      <span className="font-medium text-blue-600 dark:text-cyan-300 inline-flex items-center gap-1">
                        Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 3. FEATURED LABORATORIES */}
      <section className="space-y-4">
        <SectionHeader
          title="Featured Laboratories"
          subtitle="Accredited curricular laboratories equipped with virtual benches and instruments"
          action={
            <Link to="/laboratories" className="text-xs font-medium text-blue-600 dark:text-cyan-300 hover:underline inline-flex items-center gap-1">
              All Laboratories <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        {featuredLabs.length === 0 ? (
          <EmptyState
            icon={<FlaskConical className="w-5 h-5" />}
            title="No laboratories in this department filter"
            description="Reset the filter to browse all available laboratories."
            action={<Button variant="outline" size="sm" onClick={() => setSelectedDeptFilter('all')}>Show All Departments</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredLabs.slice(0, 6).map((lab) => <LabCard key={lab.id} lab={lab} />)}
          </div>
        )}
      </section>

      {/* 4. INTERACTIVE 3D VIRTUAL LAB SHOWCASE */}
      <section id="featured-virtual-labs" className="space-y-4 scroll-mt-20">
        <SectionHeader
          title="Interactive 3D Virtual Lab Showcase"
          subtitle="Launch browser-based 3D apparatus assemblies and real-time circuit/machine simulators"
          action={
            <Link to="/experiments" className="text-xs font-medium text-blue-600 dark:text-cyan-300 hover:underline inline-flex items-center gap-1">
              All Experiments <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        {featuredVirtualLabs.length === 0 ? (
          <EmptyState
            icon={<Box className="w-5 h-5" />}
            title="No interactive virtual labs in this filter"
            description="Attach an HTML 3D model or virtual simulation to an experiment to showcase it here."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredVirtualLabs.slice(0, 6).map((exp) => {
              const lab = laboratories.find((l) => l.id === exp.labId)
              return (
                <Link key={exp.id} to={`/experiment/${exp.slug}`} className="group block">
                  <Card className="overflow-hidden h-full flex flex-col justify-between hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[var(--shadow-glow)]">
                    <div className="h-32 relative overflow-hidden bg-gradient-to-br from-[#070E24] via-[#0F1E3D] to-[#0D3B46] p-4 flex flex-col justify-between text-white">
                      <svg
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                        viewBox="0 0 320 120"
                        fill="none"
                      >
                        <path d="M0 30 H90 L115 55 H225 L250 30 H320" stroke="#22D3EE" strokeWidth="1.2" />
                        <path d="M0 95 Q 40 70, 80 95 T 160 95 T 240 95 T 320 95" stroke="#60A5FA" strokeWidth="1.2" />
                      </svg>
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-white/12 border border-white/15 font-mono text-[11px]">{exp.code}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300">
                          <Play className="w-3.5 h-3.5 fill-current" /> Live Runtime
                        </span>
                      </div>
                      <div className="relative z-10 flex items-center gap-2 text-[11px]">
                        {(exp.has3dModel || exp.customModelHtml) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-400/20 border border-cyan-400/30 text-cyan-200">
                            <Box className="w-3 h-3" /> 3D Model
                          </span>
                        )}
                        {(exp.hasSimulation || exp.customSimulationHtml) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-400/20 border border-blue-400/30 text-blue-200">
                            <Sliders className="w-3 h-3" /> Simulation
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors line-clamp-2">
                          {exp.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">{exp.summary}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-200/70 dark:border-cyan-400/15 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate pr-2">{lab?.name || exp.experimentNumber}</span>
                        <span className="font-medium text-teal-600 dark:text-cyan-300 inline-flex items-center gap-1 shrink-0">
                          Launch <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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

      {/* 5. POPULAR & RECENTLY ADDED EXPERIMENTS */}
      <section className="space-y-4">
        <SectionHeader
          title="Popular & Recently Added Experiments"
          subtitle="Structured procedures with LaTeX equations, observations, and viva questions"
          action={
            <div className="inline-flex items-center p-0.5 rounded-[10px] border border-slate-200 dark:border-cyan-400/20 bg-slate-100/80 dark:bg-[#0D1526]">
              <button
                type="button"
                onClick={() => setExpTab('popular')}
                className={cn(
                  'px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer',
                  expTab === 'popular' ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500 dark:text-slate-400'
                )}
              >
                Popular
              </button>
              <button
                type="button"
                onClick={() => setExpTab('recent')}
                className={cn(
                  'px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer',
                  expTab === 'recent' ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500 dark:text-slate-400'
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

      {/* 6. LEARNING RESOURCES */}
      <section className="space-y-4">
        <SectionHeader
          title="Learning Resources & Lab Manuals"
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
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-white/80 dark:bg-[#0D1526]/80 text-slate-500 dark:text-slate-300 border-slate-200 dark:border-cyan-400/20'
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
            description="Uploaded PDFs, PPT decks, Word manuals, and circuit diagrams attached to experiments appear here automatically."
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
      <Card className="overflow-hidden h-full flex flex-col justify-between hover:-translate-y-1 hover:border-teal-500/60 dark:hover:border-cyan-400/50 hover:shadow-[var(--shadow-glow)]">
        <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600" />
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Badge mono tone="teal">{lab.code}</Badge>
                {dept && <Badge tone="slate">{dept.shortName}</Badge>}
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Semester {lab.semester}</span>
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-cyan-300 transition-colors">
              {lab.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">{lab.description}</p>
            {lab.equipmentHighlights?.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {lab.equipmentHighlights.slice(0, 4).map((eq: string) => (
                  <span key={eq} className="px-2 py-0.5 rounded-[6px] bg-slate-100/90 dark:bg-cyan-500/10 border border-slate-200/70 dark:border-cyan-400/15 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {eq}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="pt-4 mt-4 border-t border-slate-200/70 dark:border-cyan-400/15 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              <strong className="font-semibold text-slate-900 dark:text-white">{expCount}</strong> Experiments{lab.roomNumber ? ` • ${lab.roomNumber}` : ''}
            </span>
            <span className="font-medium text-teal-600 dark:text-cyan-300 inline-flex items-center gap-1">
              Open Lab <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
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
    <Card className="p-5 hover:-translate-y-0.5 hover:border-blue-500/60 dark:hover:border-cyan-400/50 hover:shadow-[var(--shadow-glow)] flex flex-col justify-between">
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
                ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-300'
                : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-cyan-400/20 text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Bookmark className={cn('w-4 h-4', isBookmarked && 'fill-current')} />
          </button>
        </div>
        <Link to={`/experiment/${exp.slug}`} className="block mt-3 group">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 leading-snug transition-colors">
            {exp.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">{exp.summary}</p>
        </Link>
      </div>
      <Link
        to={`/experiment/${exp.slug}`}
        className="mt-4 pt-3 border-t border-slate-200/70 dark:border-cyan-400/15 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 group"
      >
        <div className="flex items-center gap-3">
          {(exp.has3dModel || exp.customModelHtml) && (
            <span className="inline-flex items-center gap-1 font-medium text-teal-600 dark:text-cyan-300">
              <Box className="w-3.5 h-3.5" /> 3D
            </span>
          )}
          {(exp.hasSimulation || exp.customSimulationHtml) && (
            <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400">
              <Sliders className="w-3.5 h-3.5" /> Sim
            </span>
          )}
          {exp.estimatedMinutes && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {exp.estimatedMinutes}m
            </span>
          )}
        </div>
        <span className="font-medium text-blue-600 dark:text-cyan-300 inline-flex items-center gap-1">
          {showViews && exp.viewsCount ? `${exp.viewsCount} views • Open` : 'Open Lab'}{' '}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </Link>
    </Card>
  )
}
