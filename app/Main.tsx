import Link from '@/components/Link'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import type { Project } from '@/data/projectsData'
import type { Tutorial, Authors } from 'contentlayer/generated'

const MAX_DISPLAY = 5

interface SeriesSummary {
  series: string
  seriesSlug: string
  level: string
  lessonCount: number
  firstSlug: string
  summary: string
}

function groupTutorialSeries(tutorials: Tutorial[]): SeriesSummary[] {
  const map = new Map<string, Tutorial[]>()
  for (const t of tutorials) {
    const list = map.get(t.seriesSlug) || []
    list.push(t)
    map.set(t.seriesSlug, list)
  }
  return Array.from(map.values()).map((items) => {
    const sorted = [...items].sort((a, b) => a.order - b.order)
    const first = sorted[0]
    return {
      series: first.series,
      seriesSlug: first.seriesSlug,
      level: first.level || 'Intermediate',
      lessonCount: sorted.length,
      firstSlug: first.slug,
      summary: first.summary || '',
    }
  })
}

export default function Home({
  posts,
  tutorials = [],
  featuredProjects = [],
  author,
}: {
  posts: Array<{
    slug: string
    date: string
    title: string
    summary?: string
    tags: string[]
    readingTime?: { text: string }
  }>
  tutorials?: Tutorial[]
  featuredProjects?: Project[]
  author?: Authors
}) {
  const seriesList = groupTutorialSeries(tutorials)

  return (
    <div className="space-y-16 pt-10 pb-8">
      {/* Hero / Portfolio Introduction */}
      <section className="flex flex-col-reverse items-start justify-between gap-8 border-b border-gray-200 pb-14 md:flex-row md:items-center dark:border-gray-800">
        <div className="max-w-2xl space-y-5">
          <p className="text-primary-700 dark:text-primary-400 font-mono text-xs font-medium tracking-wider uppercase">
            Automated Code Security · Static Analysis · Hybrid LLM/DSL Engines
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-gray-100">
            Hi, I&apos;m {siteMetadata.author}.
          </h1>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            {siteMetadata.description}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/work"
              className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors dark:text-gray-950"
            >
              Work &amp; CV &rarr;
            </Link>
            <Link
              href="/tutorials"
              className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 transition-colors hover:border-gray-400 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-gray-600 dark:hover:bg-gray-800"
            >
              Browse Tutorials
            </Link>
            <Link
              href="/blog"
              className="hover:text-primary-600 dark:hover:text-primary-400 inline-flex items-center px-2 py-2.5 text-sm font-medium text-gray-600 transition-colors dark:text-gray-400"
            >
              Read Writeups
            </Link>
          </div>
        </div>
        {author?.avatar && (
          <div className="shrink-0">
            <Image
              src={author.avatar}
              alt={siteMetadata.author}
              width={144}
              height={144}
              className="h-28 w-28 rounded-2xl object-cover shadow-sm ring-1 ring-gray-200 sm:h-36 sm:w-36 dark:ring-gray-800"
              priority
            />
          </div>
        )}
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                Selected Projects
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Security research, tooling, and systems engineering builds.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
            >
              All projects &rarr;
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredProjects.map((project) => {
              const cardUrl = project.repo || project.href
              return (
                <div
                  key={project.title}
                  className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-gray-700"
                >
                  <div className="space-y-2.5">
                    <span className="text-primary-700 dark:text-primary-400 font-mono text-xs">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {cardUrl ? (
                        <Link
                          href={cardUrl}
                          className="hover:text-primary-600 dark:hover:text-primary-400"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-4 space-y-3 border-t border-gray-100 pt-3 dark:border-gray-800">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.repo && (
                      <Link
                        href={project.repo}
                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 inline-flex items-center text-xs font-medium"
                      >
                        {project.repoLabel || 'GitHub'} &rarr;
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* Tutorial Tracks */}
      {seriesList.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                Tutorials &amp; Guides
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Structured multi-part walkthroughs and hands-on security series.
              </p>
            </div>
            <Link
              href="/tutorials"
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
            >
              All tutorials &rarr;
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {seriesList.map((track) => (
              <Link
                key={track.seriesSlug}
                href={`/tutorials/${track.firstSlug}`}
                className="group hover:border-primary-500/60 dark:hover:border-primary-400/60 flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 transition-colors dark:border-gray-800 dark:bg-gray-900/60"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-gray-500 dark:text-gray-400">
                    <span>{track.level}</span>
                    <span>
                      {track.lessonCount} {track.lessonCount === 1 ? 'lesson' : 'lessons'}
                    </span>
                  </div>
                  <h3 className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-xl font-bold text-gray-900 transition-colors dark:text-gray-100">
                    {track.series}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {track.summary}
                  </p>
                </div>
                <span className="text-primary-600 dark:text-primary-400 mt-4 inline-flex items-center text-sm font-medium">
                  Start reading &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest Writeups / Blog */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-gray-200 pb-4 dark:border-gray-800">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Latest Writeups
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              HackTheBox walkthroughs, CTF notes, and security engineering posts.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
          >
            All posts &rarr;
          </Link>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-800">
          {!posts.length && <li className="py-6 text-gray-500">No posts found.</li>}
          {posts.slice(0, MAX_DISPLAY).map((post) => {
            const { slug, date, title, summary, tags, readingTime } = post
            return (
              <li key={slug} className="py-7">
                <article className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
                  <dl className="space-y-1">
                    <dt className="sr-only">Published on</dt>
                    <dd className="font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                      <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                    </dd>
                    {readingTime?.text && (
                      <dd className="font-mono text-xs text-gray-400 dark:text-gray-500">
                        {readingTime.text}
                      </dd>
                    )}
                  </dl>
                  <div className="space-y-3 xl:col-span-3">
                    <div>
                      <h3 className="text-xl leading-7 font-bold tracking-tight">
                        <Link
                          href={`/blog/${slug}`}
                          className="hover:text-primary-600 dark:hover:text-primary-400 text-gray-900 transition-colors dark:text-gray-100"
                        >
                          {title}
                        </Link>
                      </h3>
                      <div className="mt-1 flex flex-wrap">
                        {tags.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    </div>
                    {summary && (
                      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        {summary}
                      </p>
                    )}
                    <div className="text-sm font-medium">
                      <Link
                        href={`/blog/${slug}`}
                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                        aria-label={`Read more: "${title}"`}
                      >
                        Read writeup &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
