import { coreContent, type CoreContent, type MDXDocument } from 'pliny/utils/contentlayer'
import {
  isForceHidden,
  isForcePublished,
  isPublishedForFeed,
  isVisible,
  showDrafts,
} from 'scripts/visibility.mjs'

export interface VisibilityDoc {
  slug?: string
  path?: string
  seriesSlug?: string
  draft?: boolean | null
}

export { isForceHidden, isForcePublished, isPublishedForFeed, isVisible, showDrafts }

export function visibleCoreContent<T extends MDXDocument & VisibilityDoc>(
  contents: T[]
): CoreContent<T>[] {
  return contents
    .filter((c) => isVisible(c))
    .map((c) => {
      const core = coreContent(c)
      if (isForcePublished(c) && 'draft' in core) {
        return { ...core, draft: false }
      }
      return core
    })
}
