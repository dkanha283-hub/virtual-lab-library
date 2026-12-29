import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, Box, Clock, Sliders } from 'lucide-react'
import { useLabStore } from '../../context/LabStoreContext'
import { Badge, Card } from '../ui/DesignSystem'
import { cn } from '../../lib/utils'

export function LabCard({ lab }: { lab: any }) {
  const { departments, experiments } = useLabStore()
  const dept = departments.find((d) => d.id === lab.departmentId)
  const expCount = experiments.filter((e) => e.labId === lab.id).length

  return (
    <Link to={`/laboratory/${lab.slug}`} className="group block h-full">
      <Card className="h-full p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)]">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Badge mono tone="teal">{lab.code}</Badge>
              {dept && <Badge tone="slate">{dept.shortName}</Badge>}
            </div>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              Semester {lab.semester}
            </span>
          </div>

          <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
            {lab.name}
          </h3>

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
            {lab.description}
          </p>

          {lab.equipmentHighlights?.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-1.5">
              {lab.equipmentHighlights.slice(0, 4).map((eq: string) => (
                <span
                  key={eq}
                  className="px-2 py-0.5 rounded-md bg-[var(--bg-muted)] border border-[var(--border-default)] text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {eq}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 mt-4 border-t border-[var(--border-default)] flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="truncate">
            <strong className="font-semibold text-[var(--text-primary)]">{expCount}</strong>{' '}
            {expCount === 1 ? 'Experiment' : 'Experiments'}
            {lab.roomNumber ? ` • ${lab.roomNumber}` : ''}
          </span>
          <span className="font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1 shrink-0">
            Open Lab
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
    <Card className="h-full p-5 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)] flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge mono tone="teal">{exp.code}</Badge>
            <Badge mono tone="slate">{exp.experimentNumber}</Badge>
            <Badge tone={exp.difficulty === 'Advanced' ? 'amber' : 'sky'}>{exp.difficulty}</Badge>
            {exp.status === 'draft' && <Badge tone="amber">Draft</Badge>}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onToggleBookmark()
            }}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark experiment'}
            aria-pressed={isBookmarked}
            className={cn(
              'p-2 rounded-[9px] border transition-colors cursor-pointer shrink-0',
              isBookmarked
                ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-300'
                : 'bg-[var(--bg-muted)] border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            )}
          >
            <Bookmark className={cn('w-4 h-4', isBookmarked && 'fill-current')} />
          </button>
        </div>

        <Link to={`/experiment/${exp.slug}`} className="block mt-3 group">
          <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] leading-snug transition-colors">
            {exp.title}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-1.5 leading-relaxed">
            {exp.summary}
          </p>
        </Link>
      </div>

      <Link
        to={`/experiment/${exp.slug}`}
        className="mt-4 pt-3 border-t border-[var(--border-default)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] group"
      >
        <div className="flex items-center gap-3">
          {(exp.has3dModel || exp.customModelHtml) && (
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
              <Box className="w-3.5 h-3.5" /> 3D
            </span>
          )}
          {(exp.hasSimulation || exp.customSimulationHtml) && (
            <span className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-300">
              <Sliders className="w-3.5 h-3.5" /> Sim
            </span>
          )}
          {exp.estimatedMinutes && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {exp.estimatedMinutes}m
            </span>
          )}
        </div>
        <span className="font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1">
          {showViews && exp.viewsCount ? `${exp.viewsCount} views • Open` : 'Open Lab'}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </Link>
    </Card>
  )
}
