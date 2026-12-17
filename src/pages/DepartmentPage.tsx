import { useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Plus, Building2, GraduationCap } from 'lucide-react'
import { useLabStore } from '../context/LabStoreContext'
import { Card, Badge, SectionHeader, EmptyState, Button } from '../components/ui/DesignSystem'
import { LabCard, ExperimentCard } from './HomePage'
import type { Laboratory, Experiment } from '../types/lab'

const ROMAN_SEM: Record<number, string> = {
  1: 'Semester I',
  2: 'Semester II',
  3: 'Semester III',
  4: 'Semester IV',
  5: 'Semester V',
  6: 'Semester VI',
  7: 'Semester VII',
  8: 'Semester VIII',
}

function getSemLabel(sem: number): string {
  return ROMAN_SEM[sem] || `Semester ${sem}`
}

export function DepartmentPage() {
  const { deptSlug } = useParams()
  const {
    departments,
    laboratories,
    experiments,
    bookmarkedExperimentIds,
    toggleBookmarkExperiment,
    role,
  } = useLabStore()

  const [selectedSem, setSelectedSem] = useState<number | 'all'>('all')

  const dept = departments.find((d) => d.slug === deptSlug) || departments[0]
  const deptLabs = useMemo(
    () =>
      laboratories
        .filter((l) => l.departmentId === dept.id)
        .sort((a, b) => (a.semester || 99) - (b.semester || 99) || a.code.localeCompare(b.code)),
    [laboratories, dept.id]
  )

  const deptExps = useMemo(
    () =>
      experiments
        .filter(
          (e) =>
            e.departmentId === dept.id &&
            ((e.published && e.status === 'published') || role !== 'student')
        )
        .sort((a, b) => (a.semester || 99) - (b.semester || 99) || a.code.localeCompare(b.code)),
    [experiments, dept.id, role]
  )

  const availableSemesters = useMemo(() => {
    const s = new Set<number>()
    deptLabs.forEach((l) => {
      if (l.semester) s.add(l.semester)
    })
    deptExps.forEach((e) => {
      if (e.semester) s.add(e.semester)
    })
    return Array.from(s).sort((a, b) => a - b)
  }, [deptLabs, deptExps])

  const filteredLabs = useMemo(
    () => (selectedSem === 'all' ? deptLabs : deptLabs.filter((l) => l.semester === selectedSem)),
    [deptLabs, selectedSem]
  )

  const filteredExps = useMemo(
    () => (selectedSem === 'all' ? deptExps : deptExps.filter((e) => e.semester === selectedSem)),
    [deptExps, selectedSem]
  )

  const labsBySemester = useMemo(() => {
    const map = new Map<number, Laboratory[]>()
    filteredLabs.forEach((lab) => {
      const sem = lab.semester || 0
      const list = map.get(sem) || []
      list.push(lab)
      map.set(sem, list)
    })
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0])
  }, [filteredLabs])

  const expsBySemester = useMemo(() => {
    const map = new Map<number, Experiment[]>()
    filteredExps.forEach((exp) => {
      const sem = exp.semester || 0
      const list = map.get(sem) || []
      list.push(exp)
      map.set(sem, list)
    })
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0])
  }, [filteredExps])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div className="flex items-center justify-between">
        <Link
          to="/departments"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800"
        >
          <ArrowLeft className="w-4 h-4" />
          All Engineering Departments
        </Link>
        {(role === 'instructor' || role === 'admin') && (
          <Link to="/create">
            <Button variant="primary" size="sm">
              <Plus className="w-4 h-4" /> Add Experiment to {dept.code}
            </Button>
          </Link>
        )}
      </div>

      {/* Department Hero Header */}
      <Card className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge mono tone="teal">Department Code: {dept.code}</Badge>
          <Badge tone="slate">{deptLabs.length} Accredited Laboratories</Badge>
          <Badge tone="sky">{deptExps.length} Experiments</Badge>
          {availableSemesters.length > 0 && (
            <Badge tone="emerald">
              Semesters {availableSemesters[0]}–{availableSemesters[availableSemesters.length - 1]}
            </Badge>
          )}
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {dept.name}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          {dept.description}
        </p>

        {/* Semester-wise Quick Filter Bar */}
        {availableSemesters.length > 1 && (
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSem('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                selectedSem === 'all'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Semesters ({deptLabs.length})
            </button>
            {availableSemesters.map((sem) => {
              const count = deptLabs.filter((l) => l.semester === sem).length
              return (
                <button
                  key={sem}
                  type="button"
                  onClick={() => setSelectedSem(sem)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    selectedSem === sem
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {getSemLabel(sem)} ({count})
                </button>
              )
            })}
          </div>
        )}
      </Card>

      {/* Semester-Wise Grouped Department Laboratories */}
      <section className="space-y-6">
        <SectionHeader
          title={`Laboratories in ${dept.shortName} (${filteredLabs.length})`}
          subtitle="Organized semester-by-semester — select any laboratory to open its syllabus and experiments"
        />

        {labsBySemester.length === 0 ? (
          <EmptyState
            icon={<Building2 className="w-6 h-6" />}
            title={`No laboratories configured for ${dept.name} yet`}
            description="Instructors and Administrators can create a new laboratory right from the Create Experiment Workspace or Admin Panel."
            action={
              <Link to="/create">
                <Button variant="primary" size="sm">
                  <Plus className="w-4 h-4" /> Create Lab &amp; Experiment
                </Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-8">
            {labsBySemester.map(([sem, labs]) => {
              const semExpCount = deptExps.filter((e) => e.semester === sem).length
              return (
                <div key={sem} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal-500/15 text-teal-700">
                        <GraduationCap className="w-4 h-4" />
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                        {sem > 0 ? getSemLabel(sem) : 'General Laboratories'}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge tone="slate">{labs.length} {labs.length === 1 ? 'Lab' : 'Labs'}</Badge>
                      <Badge tone="sky">{semExpCount} {semExpCount === 1 ? 'Experiment' : 'Experiments'}</Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {labs.map((lab) => (
                      <LabCard key={lab.id} lab={lab} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* Semester-Wise Grouped Department Experiments */}
      {expsBySemester.length > 0 && (
        <section className="space-y-6">
          <SectionHeader
            title={`Experiments in ${dept.shortName} (${filteredExps.length})`}
            subtitle="Direct access to interactive 3D models, virtual simulations, and BPUT lab manuals by semester"
          />
          <div className="space-y-8">
            {expsBySemester.map(([sem, exps]) => (
              <div key={sem} className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {sem > 0 ? `${getSemLabel(sem)} Experiments` : 'Other Experiments'}
                  </h3>
                  <Badge tone="teal">{exps.length} Experiments</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exps.map((exp) => (
                    <ExperimentCard
                      key={exp.id}
                      exp={exp}
                      isBookmarked={bookmarkedExperimentIds.includes(exp.id)}
                      onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
