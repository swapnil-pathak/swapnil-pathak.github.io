import projectsData from '@/data/projectsData'
import ProjectsFilter from '@/components/ProjectsFilter'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description: 'Cybersecurity research, engineering builds, and open-source tools.',
})

export default function Projects() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="space-y-2 pt-8 pb-8 md:space-y-4">
        <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
          Projects
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400">
          Security research, systems tooling, and technical series. Edit or add projects in{' '}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs dark:bg-gray-800">
            data/projectsData.ts
          </code>
          .
        </p>
      </div>
      <div className="py-10">
        <ProjectsFilter projects={projectsData} />
      </div>
    </div>
  )
}
