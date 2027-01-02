import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200/80 dark:border-gray-800/80">
      <div className="flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Link href="/" className="font-medium text-gray-900 dark:text-gray-100">
              {siteMetadata.author}
            </Link>
            <span>•</span>
            <span>{`© ${new Date().getFullYear()}`}</span>
          </div>
          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
            <Link href="/work" className="hover:text-primary-600 dark:hover:text-primary-400">
              Work
            </Link>
            <Link href="/projects" className="hover:text-primary-600 dark:hover:text-primary-400">
              Projects
            </Link>
            <Link href="/tutorials" className="hover:text-primary-600 dark:hover:text-primary-400">
              Learn With Me
            </Link>
            <Link href="/blog" className="hover:text-primary-600 dark:hover:text-primary-400">
              Blog
            </Link>
            <a href="/feed.xml" className="hover:text-primary-600 dark:hover:text-primary-400">
              RSS
            </a>
          </div>
        </div>
        <div className="flex space-x-4">
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
          <SocialIcon kind="x" href={siteMetadata.x} size={5} />
        </div>
      </div>
    </footer>
  )
}
