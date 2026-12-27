import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, bluesky, linkedin, github, cvUrl } =
    content

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="space-y-2 pt-8 pb-8 md:space-y-4">
        <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
          About
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400">
          Background, research interests, and ways to connect.
        </p>
      </div>
      <div className="items-start space-y-6 pt-8 xl:grid xl:grid-cols-3 xl:space-y-0 xl:gap-x-10">
        <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-xs dark:border-gray-800 dark:bg-gray-900/60">
          {avatar && (
            <Image
              src={avatar}
              alt={name}
              width={160}
              height={160}
              className="h-40 w-40 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700"
            />
          )}
          <h2 className="pt-4 pb-1 text-2xl leading-8 font-bold tracking-tight text-gray-900 dark:text-gray-100">
            {name}
          </h2>
          {occupation && (
            <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{occupation}</div>
          )}
          {company && <div className="text-sm text-gray-500 dark:text-gray-400">{company}</div>}
          <div className="flex space-x-3 pt-5">
            <SocialIcon kind="mail" href={`mailto:${email}`} size={5} />
            <SocialIcon kind="github" href={github} size={5} />
            <SocialIcon kind="linkedin" href={linkedin} size={5} />
            <SocialIcon kind="x" href={twitter} size={5} />
            <SocialIcon kind="bluesky" href={bluesky} size={5} />
          </div>
          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors dark:text-gray-950"
            >
              View CV (PDF) &rarr;
            </a>
          )}
        </div>
        <div className="prose dark:prose-invert max-w-none pb-8 xl:col-span-2">{children}</div>
      </div>
    </div>
  )
}
