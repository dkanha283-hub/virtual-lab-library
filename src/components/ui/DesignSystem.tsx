import React from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  Presentation,
  File,
} from 'lucide-react'
import { cn } from '../../lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-fg)] border border-transparent shadow-xs',
    secondary:
      'bg-[var(--accent-soft)] hover:bg-teal-100 dark:hover:bg-teal-500/25 text-[var(--accent-soft-text)] border border-[var(--accent-border)]',
    outline:
      'bg-[var(--bg-surface)] hover:bg-[var(--bg-muted)] text-[var(--text-primary)] border border-[var(--border-strong)]',
    ghost:
      'bg-transparent hover:bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white border border-transparent shadow-xs',
  }

  const sizes = {
    sm: 'min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded-[10px] gap-1.5',
    md: 'min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-[10px] gap-2',
    lg: 'min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-[10px] gap-2',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center transition-all duration-150 cursor-pointer select-none active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-[14px] shadow-[var(--shadow-card)] transition-all duration-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'slate' | 'teal' | 'sky' | 'blue' | 'emerald' | 'amber' | 'rose' | 'purple'
  mono?: boolean
}

export function Badge({ tone = 'slate', mono = false, className, children, ...props }: BadgeProps) {
  const tones = {
    slate:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
    teal:
      'bg-teal-50 text-teal-800 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/30',
    sky:
      'bg-sky-50 text-sky-800 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30',
    blue:
      'bg-teal-50 text-teal-800 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/30',
    emerald:
      'bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30',
    amber:
      'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30',
    rose:
      'bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/30',
    purple:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border leading-tight',
        tones[tone],
        mono && 'font-mono tracking-tight',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export function Breadcrumbs({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex items-center flex-wrap gap-1 text-xs text-[var(--text-muted)]',
        className
      )}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        return (
          <React.Fragment key={item.label + idx}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="hover:text-[var(--accent-primary)] transition-colors truncate max-w-[200px]"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  'truncate max-w-[260px]',
                  isLast && 'font-semibold text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  actions,
}: {
  breadcrumbs?: BreadcrumbItem[]
  eyebrow?: string
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="space-y-3 pb-5 border-b border-[var(--border-default)]">
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          {eyebrow && (
            <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-primary)]">
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{description}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </div>
  )
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 pb-1">
      <div className="min-w-0">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  tone = 'teal',
}: {
  label: string
  value: string | number
  sublabel?: string
  icon?: React.ReactNode
  tone?: 'blue' | 'teal' | 'slate' | 'amber'
}) {
  const iconTone = {
    blue: 'bg-[var(--accent-soft)] text-[var(--accent-soft-text)] border border-[var(--accent-border)]',
    teal: 'bg-[var(--accent-soft)] text-[var(--accent-soft-text)] border border-[var(--accent-border)]',
    slate: 'bg-[var(--bg-muted)] text-[var(--text-secondary)] border border-[var(--border-default)]',
    amber: 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30',
  }

  return (
    <Card className="p-4 flex items-start justify-between gap-3 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)]">
      <div className="space-y-1 min-w-0">
        <div className="text-xs font-medium text-[var(--text-muted)]">{label}</div>
        <div className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">{value}</div>
        {sublabel && <div className="text-[11px] text-[var(--text-muted)] truncate">{sublabel}</div>}
      </div>
      {icon && (
        <div
          className={cn(
            'w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0',
            iconTone[tone]
          )}
        >
          {icon}
        </div>
      )}
    </Card>
  )
}

export function ResourceCard({
  title,
  fileType,
  department,
  experimentTitle,
  experimentSlug,
  url,
  date,
  size,
}: {
  title: string
  fileType: string
  department?: string
  experimentTitle?: string
  experimentSlug?: string
  url: string
  date?: string
  size?: string
}) {
  const upper = (fileType || 'FILE').toUpperCase()
  const Icon = upper.includes('PDF')
    ? FileText
    : upper.includes('PPT')
    ? Presentation
    : upper.includes('IMG') || upper.includes('PNG') || upper.includes('JPG') || upper.includes('DIAG')
    ? ImageIcon
    : upper.includes('XLS') || upper.includes('CSV')
    ? FileSpreadsheet
    : File

  const badgeTone: BadgeProps['tone'] = upper.includes('PDF')
    ? 'rose'
    : upper.includes('PPT')
    ? 'amber'
    : upper.includes('DOC')
    ? 'sky'
    : 'teal'

  return (
    <Card className="p-4 flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card-hover)]">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="w-9 h-9 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-soft-text)] shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <Badge mono tone={badgeTone}>{upper}</Badge>
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] line-clamp-2 leading-snug">
            {title}
          </h3>
          {(department || experimentTitle) && (
            <p className="text-xs text-[var(--text-muted)] line-clamp-1">
              {[department, experimentTitle].filter(Boolean).join(' • ')}
            </p>
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between gap-2 text-xs">
        <span className="text-[11px] text-[var(--text-muted)] truncate">
          {[size, date].filter(Boolean).join(' • ') || 'Repository Asset'}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {experimentSlug && (
            <Link
              to={`/experiment/${experimentSlug}`}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1"
            >
              Lab <ExternalLink className="w-3 h-3" />
            </Link>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-fg)] text-xs font-semibold transition-colors"
          >
            <Download className="w-3 h-3" /> Open
          </a>
        </div>
      </div>
    </Card>
  )
}

export function LoadingSkeleton({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn('animate-pulse space-y-2.5', className)} aria-hidden="true">
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className={cn(
            'h-3.5 rounded bg-slate-200 dark:bg-slate-800',
            idx === 0 ? 'w-2/3' : idx === lines - 1 ? 'w-1/2' : 'w-full'
          )}
        />
      ))}
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <div className="bg-[var(--bg-surface)] border border-dashed border-[var(--border-strong)] rounded-[14px] p-8 sm:p-10 text-center max-w-xl mx-auto my-4 space-y-3">
      <div className="w-11 h-11 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-soft-text)] flex items-center justify-center mx-auto">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[var(--text-primary)]">{title}</h3>
      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{description}</p>
      {action && <div className="pt-2 flex justify-center">{action}</div>}
    </div>
  )
}

export function FormField({
  label,
  hint,
  required,
  error,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[var(--text-primary)]">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[11px] text-[var(--text-muted)]">{hint}</p>}
      {error && <p className="text-[11px] font-medium text-rose-500">{error}</p>}
    </div>
  )
}

export const inputClassName =
  'w-full min-h-[40px] px-3.5 py-2 rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-teal-500/20 transition-colors'
