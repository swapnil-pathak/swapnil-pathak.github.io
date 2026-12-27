const TRUTHY = new Set(['1', 'true', 'yes', 'on'])
const FALSY = new Set(['0', 'false', 'no', 'off'])

function parseFlag(raw, fallback = false) {
  if (raw === undefined || raw === null || String(raw).trim() === '') return fallback
  const normalized = String(raw).trim().toLowerCase()
  if (TRUTHY.has(normalized)) return true
  if (FALSY.has(normalized)) return false
  return fallback
}

function normalizeSlug(value) {
  return String(value ?? '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/^(blog|tutorials)\//, '')
}

function parseSlugList(raw) {
  if (!raw) return []
  return String(raw)
    .split(/[\n,]+/)
    .map((entry) => normalizeSlug(entry))
    .filter(Boolean)
}

function matchesPattern(candidate, pattern) {
  if (!candidate || !pattern) return false
  if (pattern === '*') return true
  if (!pattern.includes('*')) return candidate === pattern
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')
  return new RegExp(`^${escaped}$`).test(candidate)
}

function matchesAny(doc, patterns) {
  if (patterns.length === 0) return false
  const candidates = new Set()
  if (doc?.slug) candidates.add(normalizeSlug(doc.slug))
  if (doc?.path) candidates.add(normalizeSlug(doc.path))
  if (doc?.seriesSlug) candidates.add(normalizeSlug(doc.seriesSlug))
  for (const candidate of candidates) {
    if (patterns.some((pattern) => matchesPattern(candidate, pattern))) return true
  }
  return false
}

export const showDrafts = parseFlag(process.env.SHOW_DRAFTS, process.env.NODE_ENV !== 'production')
export const publishPatterns = parseSlugList(process.env.PUBLISH_SLUGS)
export const hidePatterns = parseSlugList(process.env.HIDE_SLUGS)

export function isForcePublished(doc) {
  return matchesAny(doc, publishPatterns)
}

export function isForceHidden(doc) {
  return matchesAny(doc, hidePatterns)
}

export function isVisible(doc) {
  if (isForceHidden(doc)) return false
  if (isForcePublished(doc)) return true
  if (showDrafts) return true
  return doc?.draft !== true
}

export function isPublishedForFeed(doc) {
  if (isForceHidden(doc)) return false
  if (isForcePublished(doc)) return true
  return doc?.draft !== true
}
