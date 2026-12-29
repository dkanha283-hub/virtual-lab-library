import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Eye, EyeOff, ShieldCheck, AlertCircle, LogIn } from 'lucide-react'
import { useLabStore } from '../../context/LabStoreContext'
import { Card, Button, FormField, inputClassName, Badge } from '../ui/DesignSystem'

interface Props {
  title?: string
  subtitle?: string
  onSuccess?: () => void
}

export function AdminLoginCard({
  title = 'Administrator Sign In',
  subtitle = 'Sign in with your Admin credentials to manage departments, laboratories, student approvals, and virtual labs.',
  onSuccess,
}: Props) {
  const { loginAsAdmin, supabaseConnected } = useLabStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await loginAsAdmin(email, password)
    setLoading(false)
    if (res.ok) {
      if (onSuccess) onSuccess()
    } else {
      setError(res.error || 'Authentication failed.')
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12 vll-page-enter">
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2.5">
          <div className="w-12 h-12 rounded-[12px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <div className="flex justify-center">
            <Badge tone={supabaseConnected ? 'teal' : 'slate'}>
              <ShieldCheck className="w-3 h-3" />
              {supabaseConnected ? 'Supabase Auth Enabled' : 'Admin Portal'}
            </Badge>
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">{title}</h1>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">{subtitle}</p>
        </div>

        {error && (
          <div className="p-3 rounded-[10px] bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/30 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Admin Email" required>
            <input
              type="email"
              required
              autoComplete="username"
              placeholder="admin@vlab.edu.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClassName}
            />
          </FormField>

          <FormField label="Admin Password" required>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClassName} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </FormField>

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
            <LogIn className="w-4 h-4" />
            {loading ? 'Verifying Credentials…' : 'Unlock Admin Workspace'}
          </Button>
        </form>

        <div className="pt-3 border-t border-[var(--border-default)] text-xs text-[var(--text-muted)] text-center leading-relaxed">
          Looking to access experiments?{' '}
          <Link to="/student-login" className="font-semibold text-[var(--accent-primary)] hover:underline">
            Sign in via the Student Portal
          </Link>
        </div>
      </Card>
    </div>
  )
}
