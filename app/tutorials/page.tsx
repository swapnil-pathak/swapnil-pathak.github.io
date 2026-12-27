import { allTutorials } from 'contentlayer/generated'
import { isForcePublished, isVisible } from 'app/content'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Tutorials',
  description: 'Structured, multi-part security engineering and systems tutorials.',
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

  const tracks = Array.from(seriesMap.values()).map((lessons) => ({
    series: lessons[0].series,
    seriesSlug: lessons[0].seriesSlug,
    level: lessons[0].level || 'Intermediate',
    summary: lessons[0].summary || '',
    lessons,
  }))

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="space-y-2 pt-8 pb-8 md:space-y-4">
        <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
          Tutorials
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400">
          Step-by-step guides and structured learning paths. Add lessons as Markdown files in{' '}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs dark:bg-gray-800">
            data/tutorials/&lt;series&gt;/
          </code>
          .
        </p>
      </div>

      <div className="space-y-8 py-10">
        {tracks.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">
            No published tutorials yet. Add a lesson in <code>data/tutorials/</code> to get started.
          </p>
        ) : (
          tracks.map((track) => (
            <section
              key={track.seriesSlug}
              className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900/60"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-start dark:border-gray-800">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="bg-primary-50 text-primary-800 dark:bg-primary-950/70 dark:text-primary-300 rounded-md px-2 py-0.5">
                      {track.level}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {track.lessons.length} {track.lessons.length === 1 ? 'lesson' : 'lessons'}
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
                  Start Track &rarr;
                </Link>
              </div>

              <ol className="mt-5 divide-y divide-gray-100 dark:divide-gray-800/80">
                {track.lessons.map((lesson, idx) => (
                  <li key={lesson.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/tutorials/${lesson.slug}`}
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-sm font-medium text-gray-900 transition-colors dark:text-gray-100">
                          {lesson.title}
                        </span>
                        {lesson.draft && !isForcePublished(lesson) && (
                          <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] text-gray-500 uppercase dark:bg-gray-800">
                            Draft
                          </span>
                        )}
                      </div>
                      {lesson.readingTime?.text && (
                        <span className="shrink-0 font-mono text-xs text-gray-400 dark:text-gray-500">
                          {lesson.readingTime.text}
                        </span>
                      )}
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
