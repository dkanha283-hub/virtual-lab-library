import { useEffect, useState } from 'react'
import { ZoomIn, ZoomOut, RotateCcw, X, Maximize2 } from 'lucide-react'

interface DiagramZoomProps {
  src: string
  alt: string
  className?: string
}

export function DiagramZoom({ src, alt, className }: DiagramZoomProps) {
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)))
      if (e.key === '-') setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="relative group inline-block w-full">
        <img
          src={src}
          alt={alt}
          onClick={() => {
            setScale(1)
            setOpen(true)
          }}
          className={`${className || 'w-full max-h-[460px] object-contain rounded-[12px] bg-white p-2 border border-[#E2E8F0] dark:border-[#334155]'} cursor-zoom-in transition-opacity group-hover:opacity-95`}
        />
        <button
          type="button"
          onClick={() => {
            setScale(1)
            setOpen(true)
          }}
          aria-label="Inspect diagram in full zoom view"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-[#172554]/85 hover:bg-[#172554] text-white text-xs font-medium shadow-sm backdrop-blur-xs cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" /> Zoom
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[9998] bg-slate-950/85 backdrop-blur-xs flex flex-col"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex items-center justify-between px-4 py-3 bg-[#111827] border-b border-[#334155] text-white shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs sm:text-sm font-medium truncate pr-4">{alt}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))}
                className="p-2 rounded-[8px] bg-[#1E293B] hover:bg-slate-700 cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono w-12 text-center">{Math.round(scale * 100)}%</span>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)))}
                className="p-2 rounded-[8px] bg-[#1E293B] hover:bg-slate-700 cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setScale(1)}
                className="p-2 rounded-[8px] bg-[#1E293B] hover:bg-slate-700 cursor-pointer"
                aria-label="Reset zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="ml-1 p-2 rounded-[8px] bg-[#DC2626] hover:bg-red-700 cursor-pointer"
                aria-label="Close diagram preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto flex items-center justify-center p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={src}
              alt={alt}
              style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
              className="max-w-full max-h-full rounded-[12px] bg-white p-3 shadow-2xl transition-transform duration-150"
            />
          </div>
        </div>
      )}
    </>
  )
}
