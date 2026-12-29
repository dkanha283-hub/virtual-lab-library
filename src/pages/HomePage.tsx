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
  Bookmark,
  Box,
  Sliders,
  X,
  FolderOpen,
  Plus,
  ShieldCheck,
  Play,
  Cpu,
  Filter,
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
import { LabCard, ExperimentCard } from '../components/cards/LabCards'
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

  const activeDeptObj = useMemo(
    () => visibleDepartments.find((d) => d.id === selectedDeptFilter) || null,
    [visibleDepartments, selectedDeptFilter]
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
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.shortName.toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q)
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
          (exp.apparatus || []).some((ap: any) =>
            (typeof ap === 'string' ? ap : `${ap.name || ''} ${ap.specification || ''}`)
              .toLowerCase()
              .includes(q)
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
    () =>
      visibleLabs.filter((l) =>
        selectedDeptFilter === 'all' ? true : l.departmentId === selectedDeptFilter
      ),
    [visibleLabs, selectedDeptFilter]
  )
  const recentlyAddedExperiments = useMemo(
    () =>
      [...visibleExperiments]
        .filter((e) =>
          selectedDeptFilter === 'all' ? true : e.departmentId === selectedDeptFilter
        )
        .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')),
    [visibleExperiments, selectedDeptFilter]
  )
  const popularExperiments = useMemo(
    () =>
      [...visibleExperiments]
        .filter((e) =>
          selectedDeptFilter === 'all' ? true : e.departmentId === selectedDeptFilter
        )
        .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0)),
    [visibleExperiments, selectedDeptFilter]
  )
  const featuredVirtualLabs = useMemo(
    () =>
      visibleExperiments.filter(
        (e) =>
          (selectedDeptFilter === 'all' || e.departmentId === selectedDeptFilter) &&
          (e.has3dModel ||
            e.hasSimulation ||
            Boolean(e.customModelHtml) ||
            Boolean(e.customSimulationHtml))
      ),
    [visibleExperiments, selectedDeptFilter]
  )
  const filteredResources = useMemo(
    () =>
      resourceFilter === 'ALL'
        ? studyResources
        : studyResources.filter((r) => r.fileType.includes(resourceFilter)),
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
      {/* 1. CLEAN ENGINEERING HERO WITH LIVE 3D SHOWCASE */}
      <section className="relative overflow-hidden rounded-[18px] bg-[#0B1628] border border-slate-800/80 shadow-[0_20px_50px_-24px_rgba(2,6,23,0.75)] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 16% 24%, rgba(13,148,136,0.28), transparent 48%), radial-gradient(circle at 86% 62%, rgba(14,165,233,0.18), transparent 46%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-9 lg:p-10">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-300">
              Interactive Engineering Laboratory Platform
            </p>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-white">
                Explore Engineering Beyond the Classroom.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Interactive 3D apparatus assemblies, real-time virtual simulators, structured manuals, and viva resources aligned with BPUT R23 curriculum.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link to="/laboratories">
                <Button
                  size="md"
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold border-transparent"
                >
                  Explore Labs <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a
                href="#featured-virtual-labs"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-[10px] bg-white/10 hover:bg-white/15 text-white border border-white/15 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Box className="w-4 h-4 text-teal-300" />
                3D Virtual Labs
              </a>
              <Link
                to="/experiments"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-[10px] text-slate-300 hover:text-white hover:bg-white/8 text-xs sm:text-sm font-medium transition-colors"
              >
                Experiments
              </Link>
              {isStaff && (
                <Link
                  to="/create"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-[10px] bg-teal-500/15 hover:bg-teal-500/25 text-teal-200 border border-teal-400/30 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Plus className="w-4 h-4" /> Create
                </Link>
              )}
            </div>

            {/* Quick inline catalog filter search */}
            <div className="pt-1 max-w-xl">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
                <input
                  id="global-hero-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search labs, experiments (EXP-01), or apparatus…"
                  aria-label="Search laboratories, experiments, and resources"
                  className="w-full h-11 pl-11 pr-16 rounded-[10px] bg-slate-950/75 hover:bg-slate-950/90 focus:bg-slate-950 text-white placeholder:text-slate-400 text-sm border border-slate-700/80 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/25 transition-all"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-white/10 border border-white/10 text-slate-300 text-[10px] font-mono absolute right-3.5 pointer-events-none">
                    ⌘K
                  </kbd>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full rounded-[14px] bg-slate-950/50 border border-slate-800 overflow-hidden relative">
              <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-700/80 text-[10px] font-mono text-teal-300">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                3D MACHINE PREVIEW
              </div>
              <HeroEngineering3D />
              <div className="px-4 py-2.5 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-teal-400" />
                  Stator • Flux • Rotor
                </span>
                <span className="text-teal-300">Interactive WebGL</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 border-t border-slate-800 bg-slate-950/45 divide-x divide-y sm:divide-y-0 divide-slate-800">
          <div className="px-5 py-3.5">
            <div className="text-2xl font-bold text-white">
              <AnimatedCounter value={visibleDepartments.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
              Departments
            </div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-2xl font-bold text-white">
              <AnimatedCounter value={visibleLabs.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
              Laboratories
            </div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-2xl font-bold text-white">
              <AnimatedCounter value={visibleExperiments.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
              Experiments
            </div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-2xl font-bold text-teal-300">
              <AnimatedCounter value={featuredVirtualLabs.length} />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
              3D &amp; Simulations
            </div>
          </div>
        </div>
      </section>

      {/* LIVE SEARCH RESULTS */}
      {searchResults && (
        <section className="bg-[var(--bg-surface)] border border-[var(--accent-border)] rounded-[14px] p-5 sm:p-6 space-y-6 shadow-[var(--shadow-card-hover)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-default)]">
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Search Results for &ldquo;{query}&rdquo;
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {searchResults.matchingExperiments.length} experiments •{' '}
                {searchResults.matchingLabs.length} labs •{' '}
                {searchResults.matchingDepartments.length} departments •{' '}
                {searchResults.matchingResources.length} resources
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setQuery('')}>
              Clear Search
            </Button>
          </div>

          {searchResults.matchingDepartments.length === 0 &&
          searchResults.matchingLabs.length === 0 &&
          searchResults.matchingExperiments.length === 0 &&
          searchResults.matchingResources.length === 0 ? (
            <EmptyState
              icon={<Search className="w-5 h-5" />}
              title="No matching engineering resources"
              description={`No departments, labs, experiments, or files matched "${query}".`}
              action={
                <Button variant="outline" size="sm" onClick={() => setQuery('')}>
                  Reset Search
                </Button>
              }
            />
          ) : (
            <div className="space-y-6">
              {searchResults.matchingExperiments.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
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
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Laboratories ({searchResults.matchingLabs.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.matchingLabs.map((lab) => (
                      <LabCard key={lab.id} lab={lab} />
                    ))}
                  </div>
                </div>
              )}
              {searchResults.matchingResources.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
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
            subtitle="Real-time catalog metrics from your database"
            action={
              <div className="flex items-center gap-2">
                <Link to="/contributions">
                  <Button variant="outline" size="sm">
                    My Contributions
                  </Button>
                </Link>
                <Link to="/admin">
                  <Button variant="outline" size="sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" /> Admin Panel
                  </Button>
                </Link>
              </div>
            }
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Departments"
              value={visibleDepartments.length}
              sublabel="Active branches"
              icon={<Building2 className="w-4 h-4" />}
              tone="teal"
            />
            <StatCard
              label="Laboratories"
              value={visibleLabs.length}
              sublabel="Configured labs"
              icon={<FlaskConical className="w-4 h-4" />}
              tone="teal"
            />
            <StatCard
              label="Experiments"
              value={visibleExperiments.length}
              sublabel={draftCount > 0 ? `${draftCount} draft(s)` : 'All published'}
              icon={<BookOpen className="w-4 h-4" />}
              tone="slate"
            />
            <StatCard
              label="Virtual Labs"
              value={featuredVirtualLabs.length}
              sublabel={`${studyResources.length} study asset(s)`}
              icon={<Box className="w-4 h-4" />}
              tone="amber"
            />
          </div>
        </section>
      ) : recentLabs.length > 0 ||
        recentExperiments.length > 0 ||
        bookmarkedExperimentIds.length > 0 ? (
        <section className="space-y-4">
          <SectionHeader
            title="Continue Learning"
            subtitle="Jump back into your active laboratories and experiments"
            action={
              <div className="flex items-center gap-3 text-xs font-semibold">
                <Link
                  to="/bookmarks"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1"
                >
                  <Bookmark className="w-3.5 h-3.5" /> Saved ({bookmarkedExperimentIds.length})
                </Link>
                <Link
                  to="/recent"
                  className="text-[var(--accent-primary)] inline-flex items-center gap-1 hover:underline"
                >
                  History <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {recentExperiments.slice(0, 2).map((exp) => (
              <Link key={exp.id} to={`/experiment/${exp.slug}`} className="group block">
                <Card className="p-4 flex items-center justify-between hover:border-[var(--accent-border)] hover:-translate-y-0.5">
                  <div className="min-w-0 pr-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge mono tone="teal">{exp.code}</Badge>
                      <span className="text-xs text-[var(--text-muted)]">
                        {exp.experimentNumber}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                      {exp.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </Card>
              </Link>
            ))}
            {recentLabs.slice(0, 2).map((lab) => (
              <Link key={lab.id} to={`/laboratory/${lab.slug}`} className="group block">
                <Card className="p-4 flex items-center justify-between hover:border-[var(--accent-border)] hover:-translate-y-0.5">
                  <div className="min-w-0 pr-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge mono tone="sky">{lab.code}</Badge>
                      <span className="text-xs text-[var(--text-muted)]">
                        Semester {lab.semester}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                      {lab.name}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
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
          subtitle="Open a dedicated department portal organized semester-by-semester"
          action={
            <Link
              to="/departments"
              className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
            >
              View All ({visibleDepartments.length}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleDepartments.slice(0, 6).map((dept) => {
            const IconComp = ICON_MAP[dept.iconName] || Zap
            const labCount = visibleLabs.filter((l) => l.departmentId === dept.id).length
            const expCount = visibleExperiments.filter((e) => e.departmentId === dept.id).length
            return (
              <Link key={dept.id} to={`/department/${dept.slug}`} className="group block h-full">
                <Card className="p-5 h-full flex flex-col justify-between hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)]">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-primary)]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge mono tone="teal">{dept.code}</Badge>
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[var(--border-default)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>
                      <strong className="font-semibold text-[var(--text-primary)]">{labCount}</strong>{' '}
                      {labCount === 1 ? 'Lab' : 'Labs'} •{' '}
                      <strong className="font-semibold text-[var(--text-primary)]">{expCount}</strong>{' '}
                      {expCount === 1 ? 'Experiment' : 'Experiments'}
                    </span>
                    <span className="font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1">
                      Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* CLEAR BRANCH FILTER BAR (explicitly placed directly above the sections it filters) */}
      <div className="space-y-10 pt-2 border-t border-[var(--border-default)]">
        <div className="space-y-3 pt-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
            <Filter className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
            <span>Filter labs &amp; experiments below by branch:</span>
            {activeDeptObj && (
              <button
                type="button"
                onClick={() => setSelectedDeptFilter('all')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-soft-text)] border border-[var(--accent-border)] text-[11px] font-semibold cursor-pointer hover:opacity-90"
              >
                {activeDeptObj.shortName} <X className="w-3 h-3" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedDeptFilter('all')}
              className={cn(
                'px-3 py-1.5 rounded-[9px] text-xs font-semibold border shrink-0 transition-colors cursor-pointer',
                selectedDeptFilter === 'all'
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-transparent'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:bg-[var(--bg-muted)]'
              )}
            >
              All
            </button>
            {visibleDepartments.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() =>
                  setSelectedDeptFilter(selectedDeptFilter === dept.id ? 'all' : dept.id)
                }
                className={cn(
                  'px-3 py-1.5 rounded-[9px] text-xs font-semibold border shrink-0 transition-colors cursor-pointer',
                  selectedDeptFilter === dept.id
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-transparent'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:bg-[var(--bg-muted)]'
                )}
              >
                {dept.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* 3. FEATURED LABORATORIES */}
        <section className="space-y-4">
          <SectionHeader
            title="Featured Laboratories"
            subtitle={
              activeDeptObj
                ? `Showing laboratories in ${activeDeptObj.name}`
                : 'Accredited curricular laboratories equipped with virtual benches and instruments'
            }
            action={
              <Link
                to="/laboratories"
                className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
              >
                All Laboratories <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
          {featuredLabs.length === 0 ? (
            <EmptyState
              icon={<FlaskConical className="w-5 h-5" />}
              title="No laboratories in this department filter"
              description="Reset the filter to browse all available laboratories."
              action={
                <Button variant="outline" size="sm" onClick={() => setSelectedDeptFilter('all')}>
                  Show All Departments
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredLabs.slice(0, 6).map((lab) => (
                <LabCard key={lab.id} lab={lab} />
              ))}
            </div>
          )}
        </section>

        {/* 4. INTERACTIVE 3D VIRTUAL LAB SHOWCASE */}
        <section id="featured-virtual-labs" className="space-y-4 scroll-mt-20">
          <SectionHeader
            title="Interactive 3D Virtual Lab Showcase"
            subtitle={
              activeDeptObj
                ? `Interactive 3D models & simulators in ${activeDeptObj.name}`
                : 'Launch browser-based 3D apparatus assemblies and real-time circuit/machine simulators'
            }
            action={
              <Link
                to="/experiments"
                className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
              >
                All Experiments <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
          {featuredVirtualLabs.length === 0 ? (
            <EmptyState
              icon={<Box className="w-5 h-5" />}
              title="No interactive virtual labs in this filter"
              description="Choose another department filter or reset to view all virtual labs."
              action={
                <Button variant="outline" size="sm" onClick={() => setSelectedDeptFilter('all')}>
                  Reset Filter
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredVirtualLabs.slice(0, 6).map((exp) => {
                const lab = laboratories.find((l) => l.id === exp.labId)
                return (
                  <Link key={exp.id} to={`/experiment/${exp.slug}`} className="group block h-full">
                    <Card className="overflow-hidden h-full flex flex-col justify-between hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)]">
                      <div className="h-28 relative overflow-hidden bg-gradient-to-br from-[#0B1628] via-[#0F2438] to-[#0D3B46] p-4 flex flex-col justify-between text-white">
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-white/10 border border-white/15 font-mono text-[11px]">
                            {exp.code}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300">
                            <Play className="w-3 h-3 fill-current" /> Live
                          </span>
                        </div>
                        <div className="relative z-10 flex items-center gap-1.5 text-[11px]">
                          {(exp.has3dModel || exp.customModelHtml) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-400/20 border border-teal-400/30 text-teal-100 font-medium">
                              <Box className="w-3 h-3" /> 3D Model
                            </span>
                          )}
                          {(exp.hasSimulation || exp.customSimulationHtml) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-400/20 border border-sky-400/30 text-sky-100 font-medium">
                              <Sliders className="w-3 h-3" /> Simulator
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 leading-snug">
                            {exp.title}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                            {exp.summary}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                          <span className="truncate pr-2">{lab?.name || exp.experimentNumber}</span>
                          <span className="font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1 shrink-0">
                            Launch{' '}
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
              <div className="inline-flex items-center p-0.5 rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-muted)]">
                <button
                  type="button"
                  onClick={() => setExpTab('popular')}
                  className={cn(
                    'px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer',
                    expTab === 'popular'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                >
                  Popular
                </button>
                <button
                  type="button"
                  onClick={() => setExpTab('recent')}
                  className={cn(
                    'px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer',
                    expTab === 'recent'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                >
                  Recently Added
                </button>
              </div>
            }
          />
          {activeExperimentList.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="w-5 h-5" />}
              title="No experiments found"
              description="No experiments match the active department filter."
              action={
                <Button variant="outline" size="sm" onClick={() => setSelectedDeptFilter('all')}>
                  Show All Departments
                </Button>
              }
            />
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
      </div>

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
                      'px-2.5 py-1 rounded-[8px] text-xs font-semibold border transition-colors cursor-pointer',
                      resourceFilter === ft
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-transparent'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:bg-[var(--bg-muted)]'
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
