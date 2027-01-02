import { allTutorials } from 'contentlayer/generated'
import { isVisible } from 'app/content'
import Link from '@/components/Link'
import { DifficultyBadge, getSeriesDifficulty } from '@/components/DifficultyBadge'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Learn With Me',
  description:
    'Interactive, hands-on security engineering series built, broken, and explained step by step.',
})

export default function TutorialsPage() {
  const visibleTutorials = allTutorials
    .filter((t) => isVisible(t))
    .sort((a, b) => a.order - b.order)

  const seriesMap = new Map<string, typeof visibleTutorials>()
  for (const tutorial of visibleTutorials) {
    const existing = seriesMap.get(tutorial.seriesSlug) || []
    existing.push(tutorial)
    seriesMap.set(tutorial.seriesSlug, existing)
  }

  const tracks = Array.from(seriesMap.values()).map((lessons) => {
    const nonIndexCount = lessons.filter((l) => l.order > 0).length
    return {
      series: lessons[0].series,
      seriesSlug: lessons[0].seriesSlug,
      seriesLevel: getSeriesDifficulty(lessons),
      sessionCount: nonIndexCount > 0 ? nonIndexCount : lessons.length,
      summary: lessons[0].summary || '',
      lessons,
    }
  })

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="space-y-2 pt-8 pb-8 md:space-y-4">
        <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
          Learn With Me
        </h1>
        <p className="max-w-2xl text-base text-gray-600 dark:text-gray-400">
          Hands-on security engineering notes where we build each concept from scratch, break it
          interactively, and walk through what every step actually does.
        </p>
      </div>

      <div className="space-y-8 py-10">
        {tracks.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No published series yet.</p>
        ) : (
          tracks.map((track) => (
            <section
              key={track.seriesSlug}
              className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900/60"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-start dark:border-gray-800">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <DifficultyBadge level={track.seriesLevel} prefix="Series" />
                    <span className="text-gray-500 dark:text-gray-400">
                      {track.sessionCount} {track.sessionCount === 1 ? 'session' : 'sessions'}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                    {track.series}
                  </h2>
                  {track.summary && (
                    <p className="max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {track.summary}
                    </p>
                  )}
                </div>
                <Link
                  href={`/tutorials/${track.lessons[0].slug}`}
                  className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors dark:text-gray-950"
                >
                  Start Together &rarr;
                </Link>
              </div>

              <ol className="mt-5 divide-y divide-gray-100 dark:divide-gray-800/80">
                {track.lessons.map((lesson) => (
                  <li key={lesson.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/tutorials/${lesson.slug}`}
                      className="group flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
                          {String(lesson.order).padStart(2, '0')}
                        </span>
                        <span className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-sm font-medium text-gray-900 transition-colors dark:text-gray-100">
                          {lesson.title}
                        </span>
                        {lesson.draft && (
                          <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] text-gray-500 uppercase dark:bg-gray-800">
                            Draft
                          </span>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <DifficultyBadge level={lesson.level} size="xs" />
                        {lesson.readingTime?.text && (
                          <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
                            {lesson.readingTime.text}
                          </span>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))
        )}
      </div>
    </div>
  )
}
