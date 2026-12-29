import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, FlaskConical, Plus, UserCheck, MapPin } from 'lucide-react'
import { useLabStore } from '../context/LabStoreContext'
import {
  Card,
  Badge,
  Breadcrumbs,
  SectionHeader,
  EmptyState,
  Button,
} from '../components/ui/DesignSystem'
import { ExperimentCard } from '../components/cards/LabCards'

export function LaboratoryPage() {
  const { labSlug } = useParams()
  const {
    laboratories,
    departments,
    experiments,
    recordLabVisit,
    bookmarkedExperimentIds,
    toggleBookmarkExperiment,
    role,
  } = useLabStore()

  const isStaff = role === 'admin' || role === 'instructor'
  const lab = laboratories.find((l) => l.slug === labSlug)
  const dept = departments.find((d) => d.id === lab?.departmentId)
  const labExps = lab
    ? experiments.filter(
        (e) => e.labId === lab.id && ((e.published && e.status === 'published') || isStaff)
      )
    : []

  useEffect(() => {
    if (lab?.id) {
      recordLabVisit(lab.id)
    }
  }, [lab?.id, recordLabVisit])

  if (!lab) {
    return (
      <div className="vll-page-enter max-w-3xl mx-auto px-4 py-14">
        <EmptyState
          icon={<FlaskConical className="w-6 h-6" />}
          title="Laboratory not found"
          description="The laboratory link you opened doesn't exist or may have been removed."
          action={
            <Link to="/laboratories">
              <Button variant="primary" size="sm">
                <ArrowLeft className="w-4 h-4" /> Browse All Laboratories
              </Button>
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            ...(dept ? [{ label: dept.shortName || dept.name, to: `/department/${dept.slug}` }] : []),
            { label: lab.code },
          ]}
        />

        {isStaff && (
          <Link to="/create">
            <Button variant="primary" size="sm">
              <Plus className="w-4 h-4" /> Add Experiment to Lab
            </Button>
          </Link>
        )}
      </div>

      <Card className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge mono tone="teal">{lab.code}</Badge>
          <Badge tone="slate">Semester {lab.semester}</Badge>
          {dept && <Badge tone="sky">{dept.shortName}</Badge>}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
          {lab.name}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {lab.description}
        </p>

        <div className="pt-3 border-t border-[var(--border-default)] flex flex-wrap items-center gap-6 text-xs text-[var(--text-secondary)]">
          <span className="flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-[var(--accent-primary)]" />
            <strong className="text-[var(--text-primary)]">In-Charge:</strong> {lab.incharge}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <strong className="text-[var(--text-primary)]">Location:</strong> {lab.roomNumber}
          </span>
        </div>
      </Card>

      <section className="space-y-4">
        <SectionHeader
          title={`Laboratory Experiments (${labExps.length})`}
          subtitle="Open any experiment to launch its interactive 3D assembly, schematic, and simulator"
        />

        {labExps.length === 0 ? (
          <EmptyState
            icon={<FlaskConical className="w-5 h-5" />}
            title="No experiments added to this laboratory yet"
            description="Check back soon as faculty publish experiments for this laboratory."
            action={
              isStaff ? (
                <Link to="/create">
                  <Button variant="primary" size="sm">
                    <Plus className="w-4 h-4" /> Create First Experiment
                  </Button>
                </Link>
              ) : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {labExps.map((exp) => (
              <ExperimentCard
                key={exp.id}
                exp={exp}
                isBookmarked={bookmarkedExperimentIds.includes(exp.id)}
                onToggleBookmark={() => toggleBookmarkExperiment(exp.id)}
              />
            ))}
          </div>
        )}
      </section>

      <Link
        to={dept ? `/department/${dept.slug}` : '/laboratories'}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {dept ? dept.name : 'All Laboratories'}
      </Link>
    </div>
  )
}
