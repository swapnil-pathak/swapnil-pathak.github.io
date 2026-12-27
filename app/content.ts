import { coreContent, type CoreContent, type MDXDocument } from 'pliny/utils/contentlayer'
import { isPublishedForFeed, isVisible, showDrafts } from 'scripts/visibility.mjs'

export interface VisibilityDoc {
  draft?: boolean | null
}

export { isPublishedForFeed, isVisible, showDrafts }

export function visibleCoreContent<T extends MDXDocument & VisibilityDoc>(
  contents: T[]
): CoreContent<T>[] {
  return contents.filter((c) => isVisible(c)).map((c) => coreContent(c))
}
