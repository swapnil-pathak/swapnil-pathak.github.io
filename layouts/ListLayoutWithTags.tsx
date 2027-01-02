'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Tutorial } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { DifficultyBadge } from '@/components/DifficultyBadge'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

type TaggedItem = CoreContent<Blog> | CoreContent<Tutorial>

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  posts: TaggedItem[]
  title: string
  initialDisplayPosts?: TaggedItem[]
  pagination?: PaginationProps
}

const TOP_TAGS_LIMIT = 8

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between border-t border-gray-200 pt-6 pb-4 text-sm dark:border-gray-800"
    >
      {prevPage ? (
        <Link
          href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
          rel="prev"
          className="inline-flex items-center rounded-lg border border-gray-200 bg-white px-3.5 py-2 font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-300 dark:hover:border-gray-700 dark:hover:text-gray-100"
        >
          &larr; Previous
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center rounded-lg border border-gray-100 px-3.5 py-2 font-medium text-gray-400 dark:border-gray-800/60 dark:text-gray-600">
          &larr; Previous
        </span>
      )}
      <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
        Page {currentPage} of {totalPages}
      </span>
      {nextPage ? (
        <Link
          href={`/${basePath}/page/${currentPage + 1}`}
          rel="next"
          className="inline-flex items-center rounded-lg border border-gray-200 bg-white px-3.5 py-2 font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-300 dark:hover:border-gray-700 dark:hover:text-gray-100"
        >
          Next &rarr;
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center rounded-lg border border-gray-100 px-3.5 py-2 font-medium text-gray-400 dark:border-gray-800/60 dark:text-gray-600">
          Next &rarr;
        </span>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])
  const topTags = sortedTags.slice(0, TOP_TAGS_LIMIT)

  const isBlogIndex = pathname === '/blog' || pathname.startsWith('/blog/')
  const activeTagSlug = pathname.startsWith('/tags/')
    ? decodeURI(pathname.split('/tags/')[1]?.split('/')[0] || '')
    : ''
  const heading = isBlogIndex && title === 'All Posts' ? 'Blog' : title
  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div className="space-y-8 pt-8 pb-12">
      {/* Page Header */}
      <header className="space-y-4 border-b border-gray-200 pb-8 dark:border-gray-800">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100">
              {heading}
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-400">
              {isBlogIndex
                ? 'Security engineering notes, HackTheBox walkthroughs, and CTF writeups.'
                : `${posts.length} ${posts.length === 1 ? 'article' : 'articles'} filed under #${activeTagSlug || slug(title)}.`}
            </p>
          </div>
          <Link
            href="/tags"
            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
          >
            All tags ({sortedTags.length}) &rarr;
          </Link>
        </div>

        {/* Compact Topic Filter Strip */}
        <nav aria-label="Filter by topic" className="flex flex-wrap items-center gap-2 pt-1">
          <Link
            href="/blog"
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              isBlogIndex
                ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-100'
            }`}
          >
            All posts
          </Link>
          {topTags.map((t) => {
            const tagSlug = slug(t)
            const isActive = activeTagSlug === tagSlug
            return (
              <Link
                key={t}
                href={`/tags/${tagSlug}`}
                aria-label={`View posts tagged ${t}`}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                  isActive
                    ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-100'
                }`}
              >
                <span>{t}</span>
                <span className={isActive ? 'opacity-75' : 'text-gray-400 dark:text-gray-500'}>
                  {tagCounts[t]}
                </span>
              </Link>
            )
          })}
        </nav>
      </header>

      {/* Spacious Editorial Post List */}
      <ul className="divide-y divide-gray-200 dark:divide-gray-800">
        {displayPosts.length === 0 && (
          <li className="py-10 text-sm text-gray-500 dark:text-gray-400">No posts found.</li>
        )}
        {displayPosts.map((post) => {
          const { path, date, title: postTitle, summary, tags, readingTime, draft } = post
          const tutorialLevel = 'level' in post ? post.level : undefined
          return (
            <li key={path} className="py-8 first:pt-2">
              <article className="max-w-3xl space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-gray-500 dark:text-gray-400">
                  <time dateTime={date} suppressHydrationWarning>
                    {formatDate(date, siteMetadata.locale)}
                  </time>
                  {readingTime?.text && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span>{readingTime.text}</span>
                    </>
                  )}
                  {tutorialLevel && <DifficultyBadge level={tutorialLevel} size="xs" />}
                  {draft && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-800 uppercase dark:bg-amber-950/80 dark:text-amber-300">
                      Draft
                    </span>
                  )}
                </div>

                <h2 className="text-xl leading-snug font-bold tracking-tight sm:text-2xl">
                  <Link
                    href={`/${path}`}
                    className="hover:text-primary-600 dark:hover:text-primary-400 text-gray-900 transition-colors dark:text-gray-100"
                  >
                    {postTitle}
                  </Link>
                </h2>

                {summary && (
                  <p className="line-clamp-2 text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-400">
                    {summary}
                  </p>
                )}

                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                )}
              </article>
            </li>
          )
        })}
      </ul>

      {pagination && pagination.totalPages > 1 && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </div>
  )
}
