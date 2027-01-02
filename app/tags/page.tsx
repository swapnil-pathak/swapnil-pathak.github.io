import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Tags', description: 'Things I blog about' })

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  return (
    <div className="space-y-8 pt-8 pb-12">
      <div className="space-y-2 border-b border-gray-200 pb-6 dark:border-gray-800">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100">
            Tags
          </h1>
          <Link
            href="/blog"
            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
          >
            &larr; All posts
          </Link>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Browse blog posts and Learn With Me sessions by topic ({tagKeys.length} tags).
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {tagKeys.length === 0 && <p className="text-sm text-gray-500">No tags found.</p>}
        {sortedTags.map((t) => {
          return (
            <Link
              key={t}
              href={`/tags/${slug(t)}`}
              aria-label={`View posts tagged ${t}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 font-mono text-xs text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-300 dark:hover:border-gray-700 dark:hover:text-gray-100"
            >
              <span>#{t.split(' ').join('-')}</span>
              <span className="text-gray-400 dark:text-gray-500">{tagCounts[t]}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
