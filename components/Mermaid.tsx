'use client'

import { useEffect, useId, useState } from 'react'
import { useTheme } from 'next-themes'

export default function Mermaid({ chart }: { chart: string }) {
  const baseId = 'mermaid-' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const { resolvedTheme } = useTheme()
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const themeKey = resolvedTheme === 'dark' ? 'dark' : 'default'
    const renderId = `${baseId}-${themeKey}`

    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: themeKey,
        })
        const result = await mermaid.render(renderId, chart)
        if (!cancelled) {
          setFailed(false)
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

  if (failed || !svg) {
    return (
      <pre className="overflow-x-auto rounded-lg bg-gray-100 p-4 text-xs dark:bg-gray-900">
        {chart}
      </pre>
    )
  }

  return (
    <div
      className="not-prose my-6 flex justify-center overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
