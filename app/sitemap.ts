import { MetadataRoute } from 'next'
import { allBlogs, allTutorials } from 'contentlayer/generated'
import { isPublishedForFeed } from 'app/content'
import siteMetadata from '@/data/siteMetadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const blogRoutes = allBlogs
    .filter((post) => isPublishedForFeed(post))
    .map((post) => ({
      url: `${siteUrl}/${post.path}`,
      lastModified: post.lastmod || post.date,
    }))

  const tutorialRoutes = allTutorials
    .filter((tutorial) => isPublishedForFeed(tutorial))
    .map((tutorial) => ({
      url: `${siteUrl}/${tutorial.path}`,
      lastModified: tutorial.lastmod || tutorial.date,
    }))

  const routes = ['', 'work', 'projects', 'tutorials', 'blog', 'tags', 'about'].map((route) => ({
    url: route ? `${siteUrl}/${route}` : siteUrl,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...tutorialRoutes, ...blogRoutes]
}
