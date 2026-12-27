import projectsData from '@/data/projectsData'
import ProjectsFilter from '@/components/ProjectsFilter'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description:
    'Cybersecurity research, systems engineering builds, and open-source GitHub repositories.',
})

export default function Projects() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="flex flex-col justify-between gap-4 pt-8 pb-8 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
            Projects
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400">
            Open-source repositories, security research, and systems engineering builds.
          </p>
        </div>
        {siteMetadata.github && (
          <Link
            href={siteMetadata.github}
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 transition-colors hover:border-gray-400 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-gray-600 dark:hover:bg-gray-800"
          >
            All repositories on GitHub &rarr;
          </Link>
        )}
      </div>
      <div className="py-10">
        <ProjectsFilter projects={projectsData} />
      </div>
    </div>
  )
}
