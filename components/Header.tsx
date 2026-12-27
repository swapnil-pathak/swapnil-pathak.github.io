'use client'

import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const BrandMark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="32" height="32" fill="none">
    <rect width="36" height="36" rx="8" className="fill-gray-900 dark:fill-gray-100" />
    <path
      d="M11 23.5L16.5 18L11 12.5"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-primary-400 dark:stroke-primary-600"
    />
    <path
      d="M19 23.5H25"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="stroke-white dark:stroke-gray-900"
    />
  </svg>
)

const Header = () => {
  const pathname = usePathname()

  let headerClass =
    'flex items-center w-full justify-between py-5 border-b border-gray-200/80 dark:border-gray-800/80 bg-gray-50/90 dark:bg-gray-950/90 backdrop-blur-md'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  return (
    <header className={headerClass}>
      <Link
        href="/"
        aria-label={siteMetadata.headerTitle}
        className="group flex items-center gap-3"
      >
        <div className="transition-transform duration-200 group-hover:scale-105">
          <BrandMark />
        </div>
        {typeof siteMetadata.headerTitle === 'string' ? (
          <span className="font-display text-lg font-bold tracking-tight text-gray-900 sm:text-xl dark:text-gray-100">
            {siteMetadata.headerTitle}
          </span>
        ) : (
          siteMetadata.headerTitle
        )}
      </Link>
      <div className="flex items-center space-x-3 leading-5 sm:space-x-5">
        <nav aria-label="Main navigation" className="hidden items-center gap-x-5 md:flex">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname?.startsWith(`${link.href}/`))
              return (
                <Link
                  key={link.title}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'hover:text-primary-600 dark:hover:text-primary-400 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {link.title}
                </Link>
              )
            })}
        </nav>
        <div className="flex items-center space-x-2 border-l border-gray-200 pl-3 sm:space-x-3 sm:pl-4 dark:border-gray-800">
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
