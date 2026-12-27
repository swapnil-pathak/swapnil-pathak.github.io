import { allWorks } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { components } from '@/components/MDXComponents'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Work & Experience',
  description: 'Professional experience, cybersecurity research, and education.',
})

function WorkCard({ item }: { item: (typeof allWorks)[number] }) {
  return (
    <article className="before:bg-primary-600 dark:before:bg-primary-400 relative pl-6 before:absolute before:top-2 before:left-0 before:h-2.5 before:w-2.5 before:rounded-full">
      <div className="rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-gray-700">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.role}</h3>
            <div className="text-primary-700 dark:text-primary-400 text-sm font-medium">
              {item.url ? (
                <Link href={item.url} className="hover:underline">
                  {item.company}
                </Link>
              ) : (
                item.company
              )}
              {item.location && (
                <span className="font-normal text-gray-500 dark:text-gray-400">
                  {' '}
                  · {item.location}
                </span>
              )}
            </div>
          </div>
          <span className="shrink-0 font-mono text-xs text-gray-500 dark:text-gray-400">
            {item.startDate} — {item.endDate}
          </span>
        </div>

        {item.summary && (
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {item.summary}
          </p>
        )}

        {item.body.raw.trim().length > 0 && (
          <div className="prose prose-sm dark:prose-invert mt-3 max-w-none text-gray-600 dark:text-gray-300">
            <MDXLayoutRenderer code={item.body.code} components={components} />
          </div>
        )}

        {item.skills && item.skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gray-100 pt-3 dark:border-gray-800">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function WorkPage() {
  const sorted = [...allWorks].sort((a, b) => a.order - b.order)
  const experience = sorted.filter((w) => w.category !== 'education')
  const education = sorted.filter((w) => w.category === 'education')

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="flex flex-col justify-between gap-4 pt-8 pb-8 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
            Work
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400">
            Experience, security research, and academic background. Managed in Markdown under{' '}
            <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs dark:bg-gray-800">
              data/work/
            </code>
            .
          </p>
        </div>
        <a
          href="/static/docs/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors dark:text-gray-950"
        >
          Download CV (PDF) &darr;
        </a>
      </div>

      <div className="space-y-12 py-10">
        {experience.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Experience &amp; Research
            </h2>
            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[4.5px] before:w-px before:bg-gray-200 dark:before:bg-gray-800">
              {experience.map((item) => (
                <WorkCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Education
            </h2>
            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[4.5px] before:w-px before:bg-gray-200 dark:before:bg-gray-800">
              {education.map((item) => (
                <WorkCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
