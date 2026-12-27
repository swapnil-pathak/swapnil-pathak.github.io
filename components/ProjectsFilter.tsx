'use client'

import { useState } from 'react'
import Link from '@/components/Link'
import type { Project } from '@/data/projectsData'

export default function ProjectsFilter({ projects }: { projects: Project[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))]
  const [selected, setSelected] = useState('All')

  const filtered =
    selected === 'All' ? projects : projects.filter((project) => project.category === selected)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
        {categories.map((category) => {
          const active = selected === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                  : 'border border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-700'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-gray-700"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-primary-700 dark:text-primary-400 font-mono text-xs font-medium">
                  {project.category}
                </span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                {project.href ? (
                  <Link
                    href={project.href}
                    className="hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}
              </h2>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
            </div>

            <div className="mt-5 space-y-4 border-t border-gray-100 pt-4 dark:border-gray-800">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                {project.href && (
                  <Link
                    href={project.href}
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                  >
                    Explore &rarr;
                  </Link>
                )}
                {project.repo && (
                  <Link
                    href={project.repo}
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    Source code &rarr;
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
