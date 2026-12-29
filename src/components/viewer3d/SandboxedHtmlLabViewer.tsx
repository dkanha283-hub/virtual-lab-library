import { fetchHtmlFromGitHub } from '../../lib/githubStorage'
import { useEffect, useRef, useState } from 'react'
import { Maximize2, Minimize2, RotateCcw, ShieldCheck, Code2 } from 'lucide-react'
import { cn } from '../../lib/utils'

interface Props {
  htmlCode: string
  title: string
  kind?: '3D Model' | 'Virtual Lab Simulation'
}

function isAppleTouchDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  )
}


function isAssetPathString(val: string): boolean {
  const t = val.trim()
  if (!t || t.startsWith('<')) return false
  return t.startsWith('/virtual-labs/') || t.startsWith('virtual-labs/') || (/\.html?(\?.*)?$/i.test(t) && !t.includes('\n'))
}

export function SandboxedHtmlLabViewer({
  htmlCode,
  title,
  kind = '3D Model',
}: Props) {
  const [resolvedMarkup, setResolvedMarkup] = useState<string>(() =>
    htmlCode && !isAssetPathString(htmlCode) ? htmlCode : ''
  )
  const [fetchingAsset, setFetchingAsset] = useState<boolean>(() =>
    Boolean(htmlCode && isAssetPathString(htmlCode))
  )
  const [fetchError, setFetchError] = useState<string>('')

  useEffect(() => {
    let active = true
    if (!htmlCode) {
      setResolvedMarkup('')
      setFetchingAsset(false)
      return
    }
    if (!isAssetPathString(htmlCode)) {
      setResolvedMarkup(htmlCode)
      setFetchingAsset(false)
      return
    }
    setFetchingAsset(true)
    setFetchError('')
    fetchHtmlFromGitHub(htmlCode)
      .then((html) => {
        if (!active) return
        if (html) {
          setResolvedMarkup(html)
          setFetchError('')
        } else {
          setFetchError(`Could not load HTML file: ${htmlCode}`)
        }
      })
      .catch((err: any) => {
        if (!active) return
        setFetchError(err?.message || 'Failed to fetch HTML asset from GitHub.')
      })
      .finally(() => {
        if (active) setFetchingAsset(false)
      })
    return () => { active = false }
  }, [htmlCode])

  const effectiveHtml = isAssetPathString(htmlCode)
    ? resolvedMarkup
    : (htmlCode || resolvedMarkup)

  const containerRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const enterFullscreen = async () => {
    setIsFullscreen(true)
    // Skip native Fullscreen API on iPad/iOS because Safari's built-in
    // drag-down gesture exits native fullscreen during 3D/touch interactions.
    if (isAppleTouchDevice()) return

    const el = containerRef.current as (HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void> | void
    }) | null
    try {
      if (el?.requestFullscreen) {
        await el.requestFullscreen()
      } else if (el?.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen()
      }
    } catch {
      // Fallback to edge-to-edge fixed 100dvh overlay
    }
  }

  const exitFullscreen = async () => {
    setIsFullscreen(false)
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null
      webkitExitFullscreen?: () => Promise<void> | void
    }
    try {
      if (doc.fullscreenElement && doc.exitFullscreen) {
        await doc.exitFullscreen()
      } else if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen()
      }
    } catch {
      // Ignore if already exited
    }
  }

  const toggleFullscreen = () => {
    if (isFullscreen) {
      exitFullscreen()
    } else {
      enterFullscreen()
    }
  }

  useEffect(() => {
    const handleFsChange = () => {
      if (isAppleTouchDevice()) return
      const doc = document as Document & { webkitFullscreenElement?: Element | null }
      if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
        setIsFullscreen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        exitFullscreen()
      }
    }

    document.addEventListener('fullscreenchange', handleFsChange)
    document.addEventListener('webkitfullscreenchange', handleFsChange)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange)
      document.removeEventListener('webkitfullscreenchange', handleFsChange)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isFullscreen])

  useEffect(() => {
    if (!isFullscreen) return
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyOverscroll = document.body.style.overscrollBehavior
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior

    document.body.classList.add('vlab-fullscreen-active')
    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'none'
    document.documentElement.style.overscrollBehavior = 'none'

    return () => {
      document.body.classList.remove('vlab-fullscreen-active')
      document.body.style.overflow = prevBodyOverflow
      document.body.style.overscrollBehavior = prevBodyOverscroll
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll
    }
  }, [isFullscreen])

  if (fetchingAsset && (!effectiveHtml || !effectiveHtml.trim())) {
    return (
      <div className="bg-[#0B1628] border border-slate-800 rounded-[14px] p-8 space-y-4">
        <div className="animate-pulse space-y-3 max-w-md mx-auto">
          <div className="h-3.5 w-1/2 mx-auto rounded bg-slate-800" />
          <div className="h-3 w-3/4 mx-auto rounded bg-slate-800/80" />
          <div className="h-48 w-full rounded-[12px] bg-slate-900 border border-slate-800 mt-4" />
        </div>
        <div className="text-center text-xs text-slate-400">
          Loading {kind.toLowerCase()} HTML from GitHub…
        </div>
      </div>
    )
  }

  if (!effectiveHtml || !effectiveHtml.trim()) {
    return (
      <div className="bg-[#0B1628] border border-slate-800 rounded-[14px] p-10 text-center text-xs text-slate-400 space-y-3">
        <div>{fetchError || `No custom HTML code provided for this ${kind.toLowerCase()}.`}</div>
        {isAssetPathString(htmlCode) && (
          <button
            type="button"
            onClick={() => {
              setFetchingAsset(true)
              setFetchError('')
              fetchHtmlFromGitHub(htmlCode)
                .then((html) => {
                  if (html) setResolvedMarkup(html)
                  else setFetchError(`Still unavailable: ${htmlCode}`)
                })
                .finally(() => setFetchingAsset(false))
            }}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
          >
            Retry Loading HTML
          </button>
        )}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'bg-slate-950 overflow-hidden flex flex-col transition-all relative',
        isFullscreen
          ? 'fixed inset-0 z-[99999] w-screen h-[100dvh] rounded-none border-0 shadow-none overscroll-none'
          : 'border border-slate-800 rounded-[14px] shadow-[var(--shadow-card)]'
      )}
    >
      {/* Top Toolbar: hidden in fullscreen mode */}
      {!isFullscreen && (
        <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-[#0B1628] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[11px] font-semibold shrink-0">
              <Code2 className="w-3.5 h-3.5" />
              HTML {kind}
            </span>
            <h3 className="text-xs sm:text-sm font-semibold text-white truncate">{title}</h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-[10px] font-semibold text-emerald-400">
              <ShieldCheck className="w-3 h-3" />
              Sandboxed
            </span>

            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
              title="Reload HTML Lab"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reload
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
            </button>
          </div>
        </div>
      )}

      {/* Compact floating Exit button in fullscreen mode */}
      {isFullscreen && (
        <button
          type="button"
          onClick={exitFullscreen}
          className="fixed bottom-14 left-3 z-[100001] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-slate-700/80 backdrop-blur-sm text-xs font-semibold shadow-lg opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
          title="Exit Fullscreen (Esc)"
        >
          <Minimize2 className="w-3.5 h-3.5" /> Exit
        </button>
      )}

      {/* Strictly Sandboxed iframe: allow-scripts ONLY */}
      <iframe
        key={`${reloadKey}-${effectiveHtml.length}`}
        title={title}
        srcDoc={effectiveHtml}
        sandbox="allow-scripts"
        allowFullScreen
        referrerPolicy="no-referrer"
        className={cn(
          'w-full border-0 bg-slate-950',
          isFullscreen ? 'flex-1 h-full' : 'h-[520px] sm:h-[620px] lg:h-[680px]'
        )}
      />
    </div>
  )
}
