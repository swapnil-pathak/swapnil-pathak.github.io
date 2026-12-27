import 'css/prism.css'
import 'katex/dist/katex.css'

import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { allTutorials } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { components } from '@/components/MDXComponents'
import TutorialLayout from '@/layouts/TutorialLayout'
import siteMetadata from '@/data/siteMetadata'

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata | undefined> {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const tutorial = allTutorials.find((t) => t.slug === slug)
  if (!tutorial) return

  return {
    title: `${tutorial.title} — ${tutorial.series}`,
    description: tutorial.summary || siteMetadata.description,
    openGraph: {
      title: tutorial.title,
      description: tutorial.summary || siteMetadata.description,
      siteName: siteMetadata.title,
      type: 'article',
      publishedTime: new Date(tutorial.date).toISOString(),
    },
  }
}

export const generateStaticParams = async () => {
  const isProduction = process.env.NODE_ENV === 'production'
  return allTutorials
    .filter((t) => !isProduction || t.draft !== true)
    .map((t) => ({
      slug: t.slug.split('/').map((segment) => decodeURI(segment)),
    }))
}

export default async function TutorialLessonPage(props: { params: Promise<{ slug: string[] }> }) {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const isProduction = process.env.NODE_ENV === 'production'

  const tutorial = allTutorials.find((t) => t.slug === slug)
  if (!tutorial || (isProduction && tutorial.draft)) {
    return notFound()
  }

  const seriesLessons = allTutorials
    .filter((t) => t.seriesSlug === tutorial.seriesSlug && (!isProduction || t.draft !== true))
    .sort((a, b) => a.order - b.order)

  const currentIndex = seriesLessons.findIndex((t) => t.slug === tutorial.slug)
  const prev = currentIndex > 0 ? seriesLessons[currentIndex - 1] : undefined
  const next =
    currentIndex >= 0 && currentIndex < seriesLessons.length - 1
      ? seriesLessons[currentIndex + 1]
      : undefined

  return (
    <TutorialLayout
      tutorial={tutorial}
      seriesLessons={seriesLessons}
      prev={prev ? { slug: prev.slug, title: prev.title } : undefined}
      next={next ? { slug: next.slug, title: next.title } : undefined}
    >
      <MDXLayoutRenderer code={tutorial.body.code} components={components} toc={tutorial.toc} />
    </TutorialLayout>
  )
}
