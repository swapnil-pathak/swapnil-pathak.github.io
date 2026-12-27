const TRUTHY = new Set(['1', 'true', 'yes', 'on'])
const FALSY = new Set(['0', 'false', 'no', 'off'])

function parseFlag(raw, fallback = false) {
  if (raw === undefined || raw === null || String(raw).trim() === '') return fallback
  const normalized = String(raw).trim().toLowerCase()
  if (TRUTHY.has(normalized)) return true
  if (FALSY.has(normalized)) return false
  return fallback
}

export const showDrafts = parseFlag(process.env.SHOW_DRAFTS, process.env.NODE_ENV !== 'production')

export function isVisible(doc) {
  return showDrafts || doc?.draft !== true
}

export function isPublishedForFeed(doc) {
  return doc?.draft !== true
}
