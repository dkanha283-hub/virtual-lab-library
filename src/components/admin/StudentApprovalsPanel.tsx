import { useEffect, useState } from 'react'
import { GraduationCap, RefreshCw, CheckCircle2, XCircle, Clock, Mail, Phone, Building2 } from 'lucide-react'
import { Card, Badge, Button, inputClassName } from '../ui/DesignSystem'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import {
  APPROVAL_DURATIONS,
  approveStudentAccount,
  deleteStudentAccount,
  deleteExpiredStudentAccounts,
  declineStudentAccount,
  fetchAllStudents,
  StudentAccount,
} from '../../lib/studentAuth'

export function StudentApprovalsPanel() {
  const [students, setStudents] = useState<StudentAccount[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDays, setSelectedDays] = useState<Record<string, number>>({})
  const [busyId, setBusyId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'error'; text: string } | null>(null)
  const [confirmState, setConfirmState] = useState<{
    open: boolean
    title: string
    message: string
    confirmLabel: string
    onConfirm: () => void
  }>({ open: false, title: '', message: '', confirmLabel: 'Delete', onConfirm: () => {} })

  const loadStudents = async () => {
    setLoading(true)
    const list = await fetchAllStudents()
    setStudents(list)
    setLoading(false)
  }

  useEffect(() => {
    loadStudents()
  }, [])

  const handleApprove = async (student: StudentAccount) => {
    const days = selectedDays[student.id] ?? 30
    const durationObj = APPROVAL_DURATIONS.find((d) => d.days === days) || APPROVAL_DURATIONS[4]
    setBusyId(student.id)
    const res = await approveStudentAccount(student.id, durationObj.days, durationObj.label)
    setBusyId(null)
    if (res.ok) {
      setFeedback({
        kind: 'info',
        text: `Approved ${student.full_name} for ${durationObj.label} (starts now).`,
      })
      await loadStudents()
    } else {
      setFeedback({ kind: 'error', text: res.error || 'Failed to approve student.' })
    }
  }

  const handleDecline = async (student: StudentAccount) => {
    setBusyId(student.id)
    const res = await declineStudentAccount(student.id)
    setBusyId(null)
    if (res.ok) {
      setFeedback({ kind: 'info', text: `Declined access request for ${student.full_name}.` })
      await loadStudents()
    } else {
      setFeedback({ kind: 'error', text: res.error || 'Failed to decline request.' })
    }
  }

  const pendingCount = students.filter((s) => s.status === 'pending').length
  const expiredStudents = students.filter(
    (s) => s.status === 'approved' && s.expires_at && new Date(s.expires_at).getTime() <= Date.now()
  )

  const requestDeleteStudent = (student: StudentAccount) => {
    setConfirmState({
      open: true,
      title: 'Delete Student Account?',
      message: `Permanently delete student "${student.full_name}" (${student.email})? This action cannot be undone.`,
      confirmLabel: 'Delete Student',
      onConfirm: async () => {
        setConfirmState((s) => ({ ...s, open: false }))
        const res = await deleteStudentAccount(student.id)
        if (res.ok) {
          setStudents((prev) => prev.filter((item) => item.id !== student.id))
          setFeedback({ kind: 'info', text: `Deleted account for ${student.full_name}.` })
        } else {
          setFeedback({ kind: 'error', text: res.error || 'Failed to delete student account.' })
        }
      },
    })
  }

  const requestDeleteAllExpired = () => {
    if (expiredStudents.length === 0) return
    const ids = expiredStudents.map((s) => s.id)
    setConfirmState({
      open: true,
      title: 'Delete All Expired Accounts?',
      message: `Permanently delete all ${expiredStudents.length} expired student account(s)?`,
      confirmLabel: `Delete ${expiredStudents.length} Expired`,
      onConfirm: async () => {
        setConfirmState((s) => ({ ...s, open: false }))
        const res = await deleteExpiredStudentAccounts(ids)
        if (res.ok) {
          const idSet = new Set(ids)
          setStudents((prev) => prev.filter((item) => !idSet.has(item.id)))
          setFeedback({
            kind: 'info',
            text: `Deleted ${expiredStudents.length} expired student account(s).`,
          })
        } else {
          setFeedback({
            kind: 'error',
            text: res.error || 'Failed to delete expired student accounts.',
          })
        }
      },
    })
  }

  return (
    <Card className="p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Student Login Requests &amp; Approvals
              </h2>
              {pendingCount > 0 && <Badge tone="amber">{pendingCount} Pending</Badge>}
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Approve students with a time limit, decline requests, or remove expired accounts.
              {expiredStudents.length > 0 && (
                <button
                  type="button"
                  onClick={requestDeleteAllExpired}
                  className="ml-2 inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30 hover:opacity-90 cursor-pointer"
                >
                  Delete All Expired ({expiredStudents.length})
                </button>
              )}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={loadStudents} disabled={loading}>
          <RefreshCw className={loading ? 'w-3.5 h-3.5 animate-spin' : 'w-3.5 h-3.5'} /> Refresh
        </Button>
      </div>

      {feedback && (
        <div
          className={
            feedback.kind === 'error'
              ? 'p-3 rounded-[10px] bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/30 text-xs font-semibold text-rose-700 dark:text-rose-300'
              : 'p-3 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-semibold text-[var(--accent-soft-text)]'
          }
        >
          {feedback.text}
        </div>
      )}

      {students.length === 0 ? (
        <div className="p-6 text-center rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] text-xs sm:text-sm text-[var(--text-muted)]">
          {loading ? 'Loading student requests…' : 'No student registration requests yet.'}
        </div>
      ) : (
        <div className="space-y-3">
          {students.map((s) => {
            const isExpired =
              s.status === 'approved' &&
              s.expires_at &&
              new Date(s.expires_at).getTime() <= Date.now()
            const chosenDays = selectedDays[s.id] ?? 30

            return (
              <div
                key={s.id}
                className="p-4 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[var(--text-primary)]">{s.full_name}</span>
                    <Badge tone="sky">{s.course}</Badge>
                    <Badge tone="slate">{s.branch}</Badge>
                    <Badge tone="slate">{s.semester}</Badge>
                    <Badge
                      tone={
                        s.status === 'approved' && !isExpired
                          ? 'emerald'
                          : s.status === 'pending'
                          ? 'amber'
                          : 'rose'
                      }
                    >
                      {isExpired
                        ? 'Expired'
                        : s.status === 'approved'
                        ? `Approved (${s.duration_label || 'Active'})`
                        : s.status === 'pending'
                        ? 'Pending'
                        : 'Declined'}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[var(--text-muted)]" /> {s.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[var(--text-muted)]" /> {s.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[var(--text-muted)]" /> {s.college_name}
                    </span>
                  </div>

                  {s.expires_at && s.status === 'approved' && (
                    <div className="text-[11px] font-medium text-[var(--accent-primary)] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Expires: {new Date(s.expires_at).toLocaleString()}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    value={chosenDays}
                    aria-label={`Approval duration for ${s.full_name}`}
                    onChange={(e) =>
                      setSelectedDays((prev) => ({
                        ...prev,
                        [s.id]: Number(e.target.value),
                      }))
                    }
                    className={`${inputClassName} w-auto min-h-[36px] text-xs font-semibold`}
                  >
                    {APPROVAL_DURATIONS.map((d) => (
                      <option key={d.days} value={d.days}>
                        {d.label}
                      </option>
                    ))}
                  </select>

                  <Button
                    variant="primary"
                    size="sm"
                    disabled={busyId === s.id}
                    onClick={() => handleApprove(s)}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {s.status === 'approved' ? 'Renew' : 'Approve'}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={busyId === s.id}
                    onClick={() => handleDecline(s)}
                    className="text-rose-600 dark:text-rose-300 border-rose-200 dark:border-rose-400/30 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Decline
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => requestDeleteStudent(s)}
                    className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel={confirmState.confirmLabel}
        variant="danger"
        onCancel={() => setConfirmState((s) => ({ ...s, open: false }))}
        onConfirm={confirmState.onConfirm}
      />
    </Card>
  )
}
