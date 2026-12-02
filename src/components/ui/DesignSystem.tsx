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
    primary: 'bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white border border-blue-700/20 shadow-xs',
    secondary: 'bg-[#0F766E] hover:bg-[#115E59] active:bg-[#134E4A] text-white border border-teal-800/20 shadow-xs',
    outline: 'bg-white dark:bg-[#111827] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#172554] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-[#334155]',
    ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-[#1E293B] text-[#475569] dark:text-[#94A3B8] hover:text-[#172554] dark:hover:text-[#F8FAFC] border border-transparent',
    danger: 'bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-700/20 shadow-xs',
  }

  const sizes = {
    sm: 'min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-[8px] gap-1.5',
    md: 'min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-[10px] gap-2',
    lg: 'min-h-[46px] px-5 py-2.5 text-sm font-semibold rounded-[10px] gap-2',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center transition-colors duration-150 cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none',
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
        'bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-[14px] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150',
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
    slate: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    blue: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
    teal: 'bg-teal-50 text-[#0F766E] border-teal-200 dark:bg-teal-500/15 dark:text-[#2DD4BF] dark:border-teal-500/30',
    sky: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    amber: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    rose: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    purple: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] text-[11px] font-medium border leading-tight',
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
    <nav aria-label="Breadcrumb" className={cn('flex items-center flex-wrap gap-1 text-xs text-[#64748B] dark:text-[#94A3B8]', className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        return (
          <React.Fragment key={item.label + idx}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            {item.to && !isLast ? (
              <Link to={item.to} className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors truncate max-w-[180px]">
                {item.label}
              </Link>
            ) : (
              <span className={cn('truncate max-w-[240px]', isLast && 'font-medium text-[#172554] dark:text-[#F8FAFC]')}>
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
    <div className="space-y-3 pb-6 border-b border-[#E2E8F0] dark:border-[#334155]">
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          {eyebrow && (
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">{description}</p>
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
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#172554] dark:text-[#F8FAFC]">{title}</h2>
        {subtitle && <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8] mt-0.5">{subtitle}</p>}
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
  tone = 'blue',
}: {
  label: string
  value: string | number
  sublabel?: string
  icon?: React.ReactNode
  tone?: 'blue' | 'teal' | 'slate' | 'amber'
}) {
  const iconTone = {
    blue: 'bg-blue-50 text-[#2563EB] dark:bg-blue-500/15 dark:text-[#60A5FA]',
    teal: 'bg-teal-50 text-[#0F766E] dark:bg-teal-500/15 dark:text-[#2DD4BF]',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  }

  return (
    <Card className="p-4 flex items-start justify-between gap-3">
      <div className="space-y-1 min-w-0">
        <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">{label}</div>
        <div className="text-2xl font-semibold tracking-tight text-[#172554] dark:text-[#F8FAFC]">{value}</div>
        {sublabel && <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">{sublabel}</div>}
      </div>
      {icon && <div className={cn('w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0', iconTone[tone])}>{icon}</div>}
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
    ? 'blue'
    : 'teal'

  return (
    <Card className="p-4 flex flex-col justify-between gap-3 hover:border-[#2563EB]/50 dark:hover:border-[#60A5FA]/50">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="w-9 h-9 rounded-[10px] bg-slate-100 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <Badge mono tone={badgeTone}>{upper}</Badge>
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#172554] dark:text-[#F8FAFC] line-clamp-2 leading-snug">{title}</h3>
          {(department || experimentTitle) && (
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] line-clamp-1">
              {[department, experimentTitle].filter(Boolean).join(' • ')}
            </p>
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between gap-2 text-xs">
        <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
          {[size, date].filter(Boolean).join(' • ') || 'Repository Asset'}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {experimentSlug && (
            <Link
              to={`/experiment/${experimentSlug}`}
              className="text-xs font-medium text-[#64748B] hover:text-[#172554] dark:hover:text-[#F8FAFC] inline-flex items-center gap-1"
            >
              Lab <ExternalLink className="w-3 h-3" />
            </Link>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium transition-colors"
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
    <div className="bg-white dark:bg-[#111827] border border-dashed border-[#CBD5E1] dark:border-[#334155] rounded-[16px] p-8 sm:p-10 text-center max-w-xl mx-auto my-4 space-y-3">
      <div className="w-11 h-11 rounded-[12px] bg-slate-100 dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8] flex items-center justify-center mx-auto">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[#172554] dark:text-[#F8FAFC]">{title}</h3>
      <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">{description}</p>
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
      <label className="block text-xs font-medium text-[#172554] dark:text-[#F8FAFC]">
        {label} {required && <span className="text-[#DC2626]">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{hint}</p>}
      {error && <p className="text-[11px] font-medium text-[#DC2626] dark:text-red-400">{error}</p>}
    </div>
  )
}

export const inputClassName =
  'w-full min-h-[40px] px-3.5 py-2 rounded-[10px] bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#172554] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-colors'
