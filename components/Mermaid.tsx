'use client'

import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTheme } from 'next-themes'

const MIN_ZOOM = 0.75
const MAX_ZOOM = 2.5
const ZOOM_STEP = 0.25

export default function Mermaid({ chart }: { chart: string }) {
  const baseId = 'mermaid-' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const { resolvedTheme } = useTheme()
  const [svg, setSvg] = useState('')
  const [renderId, setRenderId] = useState('')
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(1.25)

  useEffect(() => {
    let cancelled = false
    const themeKey = resolvedTheme === 'dark' ? 'dark' : 'default'
    const nextRenderId = `${baseId}-${themeKey}`

    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: themeKey,
        })
        const result = await mermaid.render(nextRenderId, chart)
        if (!cancelled) {
          setFailed(false)
          setRenderId(nextRenderId)
          setSvg(result.svg)
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
    }
  }, [chart, baseId, resolvedTheme])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      else if (e.key === '+' || e.key === '=')
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
      else if (e.key === '-') setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
      else if (e.key === '0') setZoom(1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (failed || !svg) {
    return (
      <pre className="overflow-x-auto rounded-lg bg-gray-100 p-4 text-xs dark:bg-gray-900">
        {chart}
      </pre>
    )
  }

  // Avoid duplicate SVG <defs>/<marker> IDs when inline & modal SVGs coexist in the DOM
  const modalSvg = renderId ? svg.replaceAll(renderId, `${renderId}-modal`) : svg

  return (
    <>
      <div className="not-prose group relative my-6">
        <button
          type="button"
          onClick={() => {
            setZoom(1.25)
            setOpen(true)
          }}
          aria-label="Expand diagram"
          className="hover:border-primary-400/70 dark:hover:border-primary-500/60 flex w-full cursor-zoom-in justify-center overflow-x-auto rounded-2xl border border-gray-200/80 bg-white p-4 transition-colors dark:border-gray-800 dark:bg-gray-900/60"
        >
          <span
            className="pointer-events-none flex justify-center [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </button>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-3 rounded-md border border-gray-200/80 bg-white/90 px-2 py-0.5 font-mono text-[10px] text-gray-500 opacity-0 shadow-2xs backdrop-blur-xs transition-opacity group-hover:opacity-100 dark:border-gray-700 dark:bg-gray-900/90 dark:text-gray-400"
        >
          Click to zoom
        </span>
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed diagram"
            className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              aria-label="Close diagram preview"
              onClick={() => setOpen(false)}
              className="fixed inset-0 cursor-zoom-out bg-gray-950/65 backdrop-blur-md"
            />
            <div className="relative z-10 flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-950">
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-3 border-b border-gray-200/80 px-4 py-2.5 dark:border-gray-800">
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                  Diagram preview &middot; Esc or click outside to close
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
                    }
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="rounded-lg border border-gray-200 px-2.5 py-1 font-mono text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-40 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    &minus;
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="min-w-13 rounded-lg border border-gray-200 px-2 py-1 font-mono text-xs text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
                    }
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="rounded-lg border border-gray-200 px-2.5 py-1 font-mono text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-40 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close diagram preview"
                    className="ml-2 rounded-lg bg-gray-900 px-3 py-1 font-mono text-xs font-semibold text-white transition-colors hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Scrollable / zoomed canvas */}
              <div className="flex flex-1 items-center justify-center overflow-auto p-6 sm:p-10">
                <div
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
                  }}
                  className="transition-transform duration-150"
                  dangerouslySetInnerHTML={{ __html: modalSvg }}
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
