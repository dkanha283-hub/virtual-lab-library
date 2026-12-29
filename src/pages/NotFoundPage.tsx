import { Link } from 'react-router-dom'
import { Compass, ArrowLeft, BookOpen } from 'lucide-react'
import { Button } from '../components/ui/DesignSystem'

export function NotFoundPage() {
  return (
    <div className="vll-page-enter max-w-2xl mx-auto px-4 py-16">
      <div className="bg-[var(--bg-surface)] border border-dashed border-[var(--border-strong)] rounded-[14px] p-8 sm:p-10 text-center max-w-xl mx-auto space-y-3">
        <div className="w-11 h-11 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-soft-text)] flex items-center justify-center mx-auto">
          <Compass className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">Page not found (404)</h1>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
          The page you're looking for doesn't exist or has moved. Return home or browse the experiment catalog.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
          <Link to="/">
            <Button variant="primary" size="sm">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Button>
          </Link>
          <Link to="/experiments">
            <Button variant="outline" size="sm">
              <BookOpen className="w-4 h-4" /> All Experiments
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
