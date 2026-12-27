import { sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs, allTutorials, allAuthors } from 'contentlayer/generated'
import { isVisible, visibleCoreContent } from 'app/content'
import projectsData from '@/data/projectsData'
import Main from './Main'

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = visibleCoreContent(sortedPosts)
  const publishedTutorials = allTutorials
    .filter((t) => isVisible(t))
    .sort((a, b) => a.order - b.order)
  const author = allAuthors.find((a) => a.slug === 'default')

  return (
    <Main
      posts={posts}
      tutorials={publishedTutorials}
      featuredProjects={projectsData.filter((p) => p.featured).slice(0, 3)}
      author={author}
    />
  )
}
