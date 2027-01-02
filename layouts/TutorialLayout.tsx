import { ReactNode } from 'react'
import type { Tutorial } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { DifficultyBadge, getSeriesDifficulty } from '@/components/DifficultyBadge'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'

interface TocItem {
  value: string
  url: string
  depth: number
}

interface Props {
  tutorial: Tutorial
  seriesLessons: Tutorial[]
  prev?: { slug: string; title: string }
  next?: { slug: string; title: string }
  children: ReactNode
}

export default function TutorialLayout({ tutorial, seriesLessons, prev, next, children }: Props) {
  const toc = (tutorial.toc as TocItem[] | undefined)?.filter((item) => item.depth <= 3) || []
  const seriesLevel = getSeriesDifficulty(seriesLessons)

  return (
    <div className="pt-8 pb-12">
      <ScrollTopAndComment />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 font-mono text-xs text-gray-500 dark:text-gray-400"
      >
        <Link href="/tutorials" className="hover:text-primary-600 dark:hover:text-primary-400">
          Learn With Me
        </Link>
        <span>/</span>
        <span className="text-gray-700 dark:text-gray-300">{tutorial.series}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Sidebar: Series Chapter Navigation */}
        <aside className="lg:col-span-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 lg:sticky lg:top-24 dark:border-gray-800 dark:bg-gray-900/60">
            <div className="mb-3 space-y-1.5 border-b border-gray-100 pb-3 dark:border-gray-800">
              <div className="text-primary-700 dark:text-primary-400 font-mono text-[11px] font-medium tracking-wider uppercase">
                Learn With Me
              </div>
              <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {tutorial.series}
              </div>
              <div className="pt-0.5">
                <DifficultyBadge level={seriesLevel} prefix="Series" size="xs" />
              </div>
            </div>
            <ol className="space-y-1">
              {seriesLessons.map((lesson) => {
                const isCurrent = lesson.slug === tutorial.slug
                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/tutorials/${lesson.slug}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                        isCurrent
                          ? 'bg-primary-50 text-primary-800 dark:bg-primary-950/60 dark:text-primary-300 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/70 dark:hover:text-gray-100'
                      }`}
                    >
                      <span className="mt-0.5 font-mono text-xs text-gray-400 dark:text-gray-500">
                        {String(lesson.order).padStart(2, '0')}
                      </span>
                      <span className="flex flex-1 flex-col gap-1 leading-snug">
                        <span>{lesson.title}</span>
                        {lesson.level && (
                          <span className="font-mono text-[10px] font-normal text-gray-400 dark:text-gray-500">
                            {lesson.level}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>

            {toc.length > 0 && (
              <div className="mt-5 border-t border-gray-100 pt-4 dark:border-gray-800">
                <div className="mb-2 font-mono text-[11px] font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  On this page
                </div>
                <ul className="space-y-1.5 text-xs">
                  {toc.map((heading) => (
                    <li key={heading.url} className={heading.depth === 3 ? 'pl-3' : ''}>
                      <a
                        href={heading.url}
                        className="hover:text-primary-600 dark:hover:text-primary-400 block leading-snug text-gray-600 transition-colors dark:text-gray-400"
                      >
                        {heading.value}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>

        {/* Main Lesson Content */}
        <article className="lg:col-span-9">
          <header className="space-y-4 border-b border-gray-200 pb-6 dark:border-gray-800">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {tutorial.chapter && (
                <span className="rounded-md bg-gray-100 px-2 py-0.5 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  {tutorial.chapter}
                </span>
              )}
              <DifficultyBadge level={tutorial.level} prefix="Article" />
              <DifficultyBadge level={seriesLevel} prefix="Series" />
              {tutorial.tier === 'pro' && (
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                  Pro Course
                </span>
              )}
              <span className="text-gray-400">·</span>
              <time dateTime={tutorial.date} className="text-gray-500 dark:text-gray-400">
                {formatDate(tutorial.date, siteMetadata.locale)}
              </time>
              {tutorial.readingTime?.text && (
                <>
                  <span className="text-gray-400">·</span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {tutorial.readingTime.text}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100">
              {tutorial.title}
            </h1>
            {tutorial.summary && (
              <p className="text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {tutorial.summary}
              </p>
            )}
            {tutorial.tags && tutorial.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {tutorial.tags.map((tag) => (
                  <Tag key={tag} text={tag} />
                ))}
              </div>
            )}
          </header>

          <div className="prose dark:prose-invert max-w-none pt-8 pb-10">{children}</div>

          {/* Previous / Next Session Navigation */}
          <nav
            aria-label="Session pagination"
            className="grid grid-cols-1 gap-4 border-t border-gray-200 pt-8 sm:grid-cols-2 dark:border-gray-800"
          >
            <div>
              {prev && (
                <Link
                  href={`/tutorials/${prev.slug}`}
                  className="group hover:border-primary-500/60 dark:hover:border-primary-400/60 flex flex-col rounded-xl border border-gray-200 bg-white p-4 transition-colors dark:border-gray-800 dark:bg-gray-900/60"
                >
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                    &larr; Previous Session
                  </span>
                  <span className="group-hover:text-primary-600 dark:group-hover:text-primary-400 mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {prev.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {next && (
                <Link
                  href={`/tutorials/${next.slug}`}
                  className="group hover:border-primary-500/60 dark:hover:border-primary-400/60 flex flex-col rounded-xl border border-gray-200 bg-white p-4 transition-colors dark:border-gray-800 dark:bg-gray-900/60"
                >
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                    Next Session &rarr;
                  </span>
                  <span className="group-hover:text-primary-600 dark:group-hover:text-primary-400 mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </div>
    </div>
  )
}
