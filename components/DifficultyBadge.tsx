const LEVEL_ORDER: Record<string, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
}

export function getSeriesDifficulty(
  lessons: Array<{ level?: string; seriesLevel?: string }>
): string {
  const explicit = lessons.find((l) => l.seriesLevel)?.seriesLevel
  if (explicit) return explicit

  const levels = lessons.map((l) => l.level?.trim()).filter((l): l is string => Boolean(l))

  if (levels.length === 0) return 'Intermediate'

  const ranked = levels
    .map((label) => ({ label, rank: LEVEL_ORDER[label.toLowerCase()] ?? 2 }))
    .sort((a, b) => a.rank - b.rank)

  const lowest = ranked[0]
  const highest = ranked[ranked.length - 1]
  if (lowest.rank === highest.rank) return lowest.label
  return `${lowest.label} – ${highest.label}`
}

function getBadgeTone(level: string): string {
  const normalized = level.toLowerCase()
  if (normalized.includes('–') || normalized.includes('-')) {
    return 'bg-indigo-50 text-indigo-800 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-900/70'
  }
  if (normalized === 'beginner') {
    return 'bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900/70'
  }
  if (normalized === 'advanced') {
    return 'bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900/70'
  }
  return 'bg-sky-50 text-sky-800 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-900/70'
}

export function DifficultyBadge({
  level,
  prefix,
  size = 'sm',
}: {
  level?: string
  prefix?: string
  size?: 'xs' | 'sm'
}) {
  if (!level) return null
  const sizeClass = size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs'
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md border font-mono font-medium ${sizeClass} ${getBadgeTone(level)}`}
    >
      {prefix ? `${prefix}: ${level}` : level}
    </span>
  )
}
