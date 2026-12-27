/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Swapnil Pathak',
  author: 'Swapnil Pathak',
  headerTitle: 'Swapnil Pathak',
  description:
    'Tech Lead, Automated Security Analysis at Amazon Web Services (AWS) — building automated engines that secure code and cloud infrastructure at scale.',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://linpaws.net',
  siteRepo: 'https://github.com/swapnil-pathak/swapnil-pathak.github.io',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/swap.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/swap.png`,
  email: 'swapnil190296@gmail.com',
  github: 'https://github.com/swapnil-pathak',
  x: 'https://twitter.com/swapnil__pathak',
  linkedin: 'https://www.linkedin.com/in/swapnil-pathak',
  locale: 'en-US',
  stickyNav: true,
  analytics: {
    // Configure GA4 or Umami here when ready (and allow its domain in next.config.js CSP)
    // googleAnalytics: {
    //   googleAnalyticsId: 'G-XXXXXXXXXX',
    // },
  },
  newsletter: {
    // Disabled for static GitHub Pages export in Phase 1; enable in Phase 2 server deployment
    provider: '',
  },
  comments: {
    // Optional: set NEXT_PUBLIC_GISCUS_* env vars to enable GitHub Discussions comments
    provider: process.env.NEXT_PUBLIC_GISCUS_REPO ? 'giscus' : '',
    giscusConfig: {
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
      mapping: 'pathname',
      reactions: '1',
      metadata: '0',
      theme: 'light',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'en',
    },
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
