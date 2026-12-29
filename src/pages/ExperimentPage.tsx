import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  HelpCircle,
  AlertTriangle,
  FileText,
  Calculator,
  Compass,
  Bookmark,
  Box,
  Sliders,
  Layers,
  Edit3,
  Clock,
  Lock,
} from 'lucide-react'
import { DiagramZoom } from '../components/ui/DiagramZoom'
import { MathText } from '../components/MathText'
import { fetchHtmlFromGitHub } from '../lib/githubStorage'
import {
  getSavedStudentSession,
  isStudentAccessActive,
  StudentAccount,
} from '../lib/studentAuth'
import { useLabStore } from '../context/LabStoreContext'
import { SandboxedHtmlLabViewer } from '../components/viewer3d/SandboxedHtmlLabViewer'
import { Universal3DLabViewer } from '../components/viewer3d/Universal3DLabViewer'
import { UniversalLabSimulator } from '../components/viewer3d/UniversalLabSimulator'
import {
  Card,
  Badge,
  Breadcrumbs,
  Button,
  EmptyState,
  LoadingSkeleton,
} from '../components/ui/DesignSystem'
import { cn } from '../lib/utils'

type LearningTab = 'all' | 'theory' | '3d_schematic' | 'simulation' | 'viva_downloads'

export function ExperimentPage() {
  const { expSlug } = useParams()
  const [studentSession] = useState<StudentAccount | null>(() => getSavedStudentSession())

  const [activeTab, setActiveTab] = useState<LearningTab>('all')
  const [downloadNotice, setDownloadNotice] = useState<string>('')

  const {
    experiments,
    laboratories,
    departments,
    recordExperimentVisit,
    bookmarkedExperimentIds,
    toggleBookmarkExperiment,
    isAdminAuthenticated,
    role,
  } = useLabStore()

  const [drive3dHtml, setDrive3dHtml] = useState<string>('')
  const [driveSimHtml, setDriveSimHtml] = useState<string>('')
  const [loadingDriveAssets, setLoadingDriveAssets] = useState<boolean>(false)
  const [driveLoadingMsg, setDriveLoadingMsg] = useState<string>('')

  const exp = experiments.find((e) => e.slug === expSlug)
  const lab = laboratories.find((l) => l.id === exp?.labId)
  const dept = departments.find((d) => d.id === exp?.departmentId)

  const studentAccess = isStudentAccessActive(studentSession)
  const hasAccess = isAdminAuthenticated || studentAccess.active

  useEffect(() => {
    let cancelled = false
    if (!exp || !hasAccess) return

    const modelPath =
      typeof exp.customModelHtml === 'string' && exp.customModelHtml.includes('/virtual-labs/')
        ? exp.customModelHtml
        : ''
    const simPath =
      typeof exp.customSimulationHtml === 'string' &&
      exp.customSimulationHtml.includes('/virtual-labs/')
        ? exp.customSimulationHtml
        : ''

    setDrive3dHtml('')
    setDriveSimHtml('')
    if (!modelPath && !simPath) return

    setLoadingDriveAssets(true)
    setDriveLoadingMsg('Loading interactive lab asset from GitHub repository…')

    Promise.all([
      modelPath ? fetchHtmlFromGitHub(modelPath) : Promise.resolve(null),
      simPath ? fetchHtmlFromGitHub(simPath) : Promise.resolve(null),
    ])
      .then(([html3d, htmlSim]) => {
        if (cancelled) return
        if (html3d) setDrive3dHtml(html3d)
        if (htmlSim) setDriveSimHtml(htmlSim)
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingDriveAssets(false)
          setDriveLoadingMsg('')
        }
      })

    return () => {
      cancelled = true
    }
  }, [exp, hasAccess])

  // Record visit only when the user can actually open the experiment
  useEffect(() => {
    if (exp?.id && hasAccess) {
      recordExperimentVisit(exp.id)
    }
  }, [exp?.id, hasAccess, recordExperimentVisit])

  if (!exp) {
    return (
      <div className="vll-page-enter max-w-3xl mx-auto px-4 py-14">
        <EmptyState
          icon={<BookOpen className="w-6 h-6" />}
          title="Experiment not found"
          description="The experiment link you opened doesn't exist or may have been moved."
          action={
            <Link to="/experiments">
              <Button variant="primary" size="sm">
                <ArrowLeft className="w-4 h-4" /> Browse All Experiments
              </Button>
            </Link>
          }
        />
      </div>
    )
  }

  const isBookmarked = bookmarkedExperimentIds.includes(exp.id)

  const handleDownload = (title: string, url: string) => {
    if (url && url.startsWith('blob:')) {
      const a = document.createElement('a')
      a.href = url
      a.download = title
      a.click()
      setDownloadNotice(`Downloaded "${title}"!`)
      return
    }

    const content = `VIRTUAL LAB LIBRARY — OFFICIAL ENGINEERING LAB MANUAL
====================================================================
Experiment Number : ${exp.experimentNumber} (${exp.code})
Experiment Title  : ${exp.title}
Department        : ${dept?.name || 'Engineering'}
Laboratory        : ${lab?.name || 'Laboratory'}
====================================================================

1. AIM:
${exp.aim || ''}

2. LEARNING OBJECTIVES:
${(exp.objectives || []).map((o, i) => `   ${i + 1}. ${o}`).join('\n')}

3. ENGINEERING THEORY:
${exp.theory || ''}

4. PROCEDURE:
${(exp.procedure || []).map((p, i) => `   ${i + 1}. ${p}`).join('\n')}

5. SAMPLE CALCULATIONS:
${exp.sampleCalculations || ''}

6. SAFETY PRECAUTIONS:
${(exp.precautions || []).map((p, i) => `   ${i + 1}. ${p}`).join('\n')}
`
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const objUrl = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = objUrl
    a.download = `${exp.code}-${title.replace(/[^a-zA-Z0-9]/g, '_')}.txt`
    a.click()
    URL.revokeObjectURL(objUrl)
    setDownloadNotice(`Downloaded "${title}" successfully!`)
  }

  if (!hasAccess) {
    return (
      <div className="vll-page-enter max-w-xl mx-auto px-4 py-14">
        <Card className="p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-[14px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <Badge tone="amber">Student Login Required</Badge>
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {exp.title}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {studentAccess.reason === 'pending'
                ? 'Your student account is currently pending Admin approval. Please check back once approved.'
                : studentAccess.reason === 'expired'
                ? 'Your approved student access period has expired. Please contact the Admin to renew.'
                : studentAccess.reason === 'declined'
                ? 'Your student access request was declined by the Admin.'
                : 'Public visitors can browse lab and experiment titles. Please log in or register as a student to open this experiment.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to={`/student-login?redirect=/experiment/${exp.slug}`}>
              <Button variant="primary">
                {studentSession ? 'Check Student Status' : 'Student Login / Register'}
              </Button>
            </Link>
            <Link to="/experiments">
              <Button variant="outline">Back to Experiments</Button>
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  const showTheory = activeTab === 'all' || activeTab === 'theory'
  const show3dSchematic = activeTab === 'all' || activeTab === '3d_schematic'
  const showSimulation = activeTab === 'all' || activeTab === 'simulation'
  const showVivaDownloads = activeTab === 'all' || activeTab === 'viva_downloads'

  const tabs: { id: LearningTab; label: string; icon: typeof Layers }[] = [
    { id: 'all', label: 'All', icon: Layers },
    { id: 'theory', label: 'Theory', icon: BookOpen },
    { id: '3d_schematic', label: '3D & Circuit', icon: Box },
    { id: 'simulation', label: 'Simulator', icon: Sliders },
    {
      id: 'viva_downloads',
      label: `Viva & Files (${(exp.downloads || []).length})`,
      icon: Download,
    },
  ]

  return (
    <div className="vll-page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            ...(dept ? [{ label: dept.shortName, to: `/department/${dept.slug}` }] : []),
            ...(lab ? [{ label: lab.name, to: `/laboratory/${lab.slug}` }] : []),
            { label: exp.code },
          ]}
        />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleBookmarkExperiment(exp.id)}
            aria-pressed={isBookmarked}
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border text-xs font-semibold transition-colors cursor-pointer',
              isBookmarked
                ? 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-300'
                : 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            <Bookmark className={cn('w-3.5 h-3.5', isBookmarked && 'fill-current')} />
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>

          {(role === 'instructor' || role === 'admin') && (
            <Link to={`/edit/${exp.slug}`}>
              <Button variant="outline" size="sm">
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Experiment Header Card */}
      <Card className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge mono tone="teal">{exp.experimentNumber}</Badge>
            <Badge mono tone="sky">{exp.code}</Badge>
            <Badge tone="slate">Semester {exp.semester}</Badge>
            <Badge tone={exp.difficulty === 'Advanced' ? 'amber' : 'emerald'}>
              {exp.difficulty}
            </Badge>
            {exp.status === 'draft' && <Badge tone="amber">Draft Mode</Badge>}
          </div>
          <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Est. {exp.estimatedMinutes} mins
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
          {exp.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          <MathText text={exp.summary || ''} />
        </p>
      </Card>

      {/* Sticky Compact Mode Bar */}
      <div className="sticky top-16 z-30 bg-[var(--bg-main)]/92 backdrop-blur-md py-2 -mx-1 px-1">
        <div
          role="tablist"
          aria-label="Experiment sections"
          className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-[12px] p-1 flex items-center gap-1 overflow-x-auto no-scrollbar shadow-2xs"
        >
          {tabs.map((t) => {
            const Icon = t.icon
            const active = activeTab === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={cn(
                  'px-3.5 py-2 rounded-[9px] text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors',
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* SECTION GROUP 1: AIM, OUTCOMES, APPARATUS, THEORY & EQUATIONS */}
      {showTheory && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[var(--accent-primary)]" />
                Aim &amp; Experimental Objectives
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-primary)] font-medium leading-relaxed bg-[var(--accent-soft)] p-3.5 rounded-[12px] border border-[var(--accent-border)]">
                <MathText text={exp.aim || ''} />
              </p>
              <ul className="space-y-2 pt-1">
                {(exp.objectives || []).map((obj, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                Course Learning Outcomes (COs)
              </h2>
              <ul className="space-y-2.5">
                {(exp.learningOutcomes || []).map((co, i) => (
                  <li
                    key={i}
                    className="p-3.5 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    {co}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="p-6 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[var(--accent-primary)]" />
              Apparatus &amp; Instrument Specifications
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-default)] text-[var(--text-muted)] bg-[var(--bg-muted)]">
                    <th className="py-2.5 px-3 rounded-tl-lg font-semibold">Sl. No.</th>
                    <th className="py-2.5 px-3 font-semibold">Equipment / Instrument Name</th>
                    <th className="py-2.5 px-3 font-semibold">Engineering Specification &amp; Range</th>
                    <th className="py-2.5 px-3 rounded-tr-lg text-right font-semibold">Qty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-default)]">
                  {(exp.apparatus || []).map((item: any, i: number) => (
                    <tr key={i} className="hover:bg-[var(--bg-muted)]/60 transition-colors">
                      <td className="px-3 py-2.5 text-xs font-semibold text-[var(--text-muted)]">
                        {i + 1}
                      </td>
                      <td className="px-3 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                        <MathText
                          text={typeof item === 'string' ? item : item.name || item.title || ''}
                        />
                      </td>
                      <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">
                        <MathText
                          text={
                            typeof item === 'string'
                              ? 'Standard Lab Grade'
                              : item.specification || item.spec || item.range || 'Standard'
                          }
                        />
                      </td>
                      <td className="px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] text-right">
                        {typeof item === 'string' ? '1' : item.quantity ?? item.qty ?? '1'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-7 p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Engineering Theory
              </h2>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] whitespace-pre-line leading-relaxed bg-[var(--bg-muted)] p-4 rounded-[12px] border border-[var(--border-default)]">
                <MathText text={exp.theory || ''} />
              </div>
            </Card>

            <Card className="lg:col-span-5 p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[var(--accent-primary)]" />
                Mathematical Equations
              </h2>
              <div className="space-y-3">
                {(exp.equations || []).map((eq: any, i: number) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                        {typeof eq === 'string'
                          ? `Equation ${i + 1}`
                          : eq.label || eq.name || `Equation ${i + 1}`}
                      </span>
                    </div>
                    <MathText
                      block
                      text={
                        typeof eq === 'string'
                          ? eq
                          : eq.formula || eq.latex || eq.equation || ''
                      }
                      className="text-sm sm:text-base text-[var(--text-primary)]"
                    />
                    {typeof eq === 'object' && (eq?.variables || eq?.description) && (
                      <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                        <MathText text={eq.variables || eq.description} />
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* SECTION GROUP 2: CIRCUIT SCHEMATIC & INTERACTIVE 3D MODEL */}
      {show3dSchematic && (
        <div className="space-y-6">
          {exp.circuitDiagramImageUrl && (
            <Card className="p-6 space-y-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Circuit / Workbench Schematic Diagram
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {exp.circuitDiagramDescription}
                </p>
              </div>
              <div className="bg-white border border-[var(--border-default)] rounded-[12px] p-4 flex flex-col items-center">
                <DiagramZoom
                  src={exp.circuitDiagramImageUrl}
                  alt={`${exp.title} — Circuit Diagram`}
                />
              </div>
            </Card>
          )}

          {driveLoadingMsg && (
            <div className="px-4 py-3 rounded-[12px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-semibold text-[var(--accent-soft-text)]">
              {driveLoadingMsg}
            </div>
          )}

          {exp.has3dModel && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Interactive 3D Engineering Assembly Viewer
                </h2>
                {exp.customGlbUrl && <Badge mono tone="teal">Custom GLB: {exp.customGlbUrl}</Badge>}
              </div>
              {exp.model3dSource === 'custom_html' &&
              (drive3dHtml ||
                (exp.customModelHtml && !exp.customModelHtml.includes('/virtual-labs/'))) ? (
                <SandboxedHtmlLabViewer
                  htmlCode={drive3dHtml || exp.customModelHtml || ''}
                  title={exp.title}
                  kind="3D Model"
                />
              ) : loadingDriveAssets && exp.model3dSource === 'custom_html' ? (
                <Card className="p-8 space-y-3">
                  <LoadingSkeleton lines={4} />
                  <p className="text-xs text-[var(--text-muted)] text-center">
                    Loading 3D model from repository…
                  </p>
                </Card>
              ) : (
                <Universal3DLabViewer
                  preset={exp.model3dPreset || 'rlc-workbench'}
                  title={exp.title}
                  code={exp.code}
                />
              )}
            </div>
          )}
        </div>
      )}

      {/* SECTION GROUP 3: VIRTUAL SIMULATION, PROCEDURE, OBSERVATIONS & CALCULATIONS */}
      {showSimulation && (
        <div className="space-y-6">
          {exp.hasSimulation && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Virtual Laboratory Simulator, Real-Time Graphs &amp; Observation Table
              </h2>
              {exp.simulationSource === 'custom_html' &&
              (driveSimHtml ||
                (exp.customSimulationHtml &&
                  !exp.customSimulationHtml.includes('/virtual-labs/'))) ? (
                <SandboxedHtmlLabViewer
                  htmlCode={driveSimHtml || exp.customSimulationHtml || ''}
                  title={`${exp.title} — Virtual Lab`}
                  kind="Virtual Lab Simulation"
                />
              ) : loadingDriveAssets && exp.simulationSource === 'custom_html' ? (
                <Card className="p-8 space-y-3">
                  <LoadingSkeleton lines={4} />
                  <p className="text-xs text-[var(--text-muted)] text-center">
                    Loading simulator from repository…
                  </p>
                </Card>
              ) : (
                <UniversalLabSimulator
                  preset={exp.simulationPreset || 'series-rlc-resonance'}
                  title={exp.title}
                  code={exp.code}
                />
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Step-by-Step Experimental Procedure
              </h2>
              <ol className="space-y-2.5">
                {(exp.procedure || []).map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] text-xs sm:text-sm text-[var(--text-secondary)]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold text-xs flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Calculations &amp; Engineering Results
              </h2>
              <div className="font-mono text-xs text-[var(--text-primary)] bg-[var(--bg-muted)] p-4 rounded-[12px] border border-[var(--border-default)] whitespace-pre-line leading-relaxed">
                {exp.sampleCalculations}
              </div>
              <div className="p-4 rounded-[12px] bg-[var(--accent-soft)] border border-[var(--accent-border)] space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-soft-text)]">
                  Experimental Conclusion
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-primary)] whitespace-pre-line leading-relaxed">
                  {exp.resultsTemplate}
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* SECTION GROUP 4: PRECAUTIONS, VIVA QUESTIONS, REFERENCES & DOWNLOADS */}
      {showVivaDownloads && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Safety &amp; Laboratory Precautions
              </h2>
              <ul className="space-y-2">
                {(exp.precautions || []).map((p, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-[12px] bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-400/25 text-xs sm:text-sm text-[var(--text-primary)]"
                  >
                    • {p}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[var(--accent-primary)]" />
                Viva-Voce Questions &amp; Answers
              </h2>
              <div className="space-y-3">
                {(exp.vivaQuestions || []).map((vq, i) => (
                  <div
                    key={vq.id}
                    className="p-3.5 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] space-y-1"
                  >
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      Q{i + 1}. {vq.question}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {vq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <FileText className="w-5 h-5 text-[var(--text-muted)]" />
                Standard References
              </h2>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)] list-disc list-inside">
                {(exp.references || []).map((ref, i) => (
                  <li key={i} className="leading-relaxed">
                    {ref}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="lg:col-span-7 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Download className="w-5 h-5 text-[var(--accent-primary)]" />
                  Downloadable Manuals &amp; Assets
                </h2>
                <Badge tone="teal">Role: {role}</Badge>
              </div>

              {downloadNotice && (
                <div className="p-3 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs text-[var(--accent-soft-text)] font-semibold">
                  {downloadNotice}
                </div>
              )}

              <div className="space-y-2.5">
                {(exp.downloads || []).map((dl) => (
                  <div
                    key={dl.id}
                    className="p-3.5 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] flex flex-wrap items-center gap-2">
                        <span>{dl.title}</span>
                        <Badge mono tone="slate">
                          {dl.fileType} • {dl.fileSize}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                        {dl.requiresAuth
                          ? 'Protected resource (unlocked for registered users)'
                          : 'Publicly accessible handout'}
                      </p>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleDownload(dl.title, dl.url)}
                      className="shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
