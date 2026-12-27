'use client'

import { useState } from 'react'
import Link from '@/components/Link'
import type { Project } from '@/data/projectsData'

const GitHubMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
)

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
        {filtered.map((project) => {
          const primaryUrl = project.repo || project.href
          const isGitHubRepo = project.repo?.includes('github.com')
          return (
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
                  {primaryUrl ? (
                    <Link
                      href={primaryUrl}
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
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  {project.repo && (
                    <Link
                      href={project.repo}
                      className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 inline-flex items-center gap-1.5"
                    >
                      {isGitHubRepo && <GitHubMark />}
                      <span>{project.repoLabel || 'GitHub'} &rarr;</span>
                    </Link>
                  )}
                  {project.href && (
                    <Link
                      href={project.href}
                      className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      {project.hrefLabel || 'Explore'} &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
