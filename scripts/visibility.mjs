const TRUTHY = new Set(['1', 'true', 'yes', 'on'])
const FALSY = new Set(['0', 'false', 'no', 'off'])

const SLUG_ALIASES = {
  'cloud-app-security/00-series-index': 'PART_00_INDEX',
  'cloud-app-security/01-ldap-kerberos': 'PART_01_LDAP_KERBEROS',
  'cloud-app-security/02-saml': 'PART_02_SAML',
  'cloud-app-security/03-oidc': 'PART_03_OIDC',
  'cloud-app-security/04-jwt': 'PART_04_JWT',
  'cloud-app-security/05-sessions-bff': 'PART_05_SESSIONS_BFF',
  'cloud-app-security/06-passkeys': 'PART_06_PASSKEYS',
  'cloud-app-security/07-api-keys-hmac': 'PART_07_API_KEYS_HMAC',
  'cloud-app-security/08-mtls-workload': 'PART_08_MTLS',
  'cloud-app-security/09-aws-iam': 'PART_09_AWS_IAM',
  'cloud-app-security/10-oauth-services-devices': 'PART_10_OAUTH_DEVICES',
  'cloud-app-security/11-api-authorization': 'PART_11_API_AUTHZ',
  'cloud-app-security/12-ai-agent-auth': 'PART_12_AI_AGENTS',
  'agentic-identity-aws-iam-mcp-oauth': 'BLOG_AGENTIC_IDENTITY',
  'buffer-overflows/01-understanding-memory': 'BUFFER_OVERFLOW_01',
  'buffer-overflows/02-exploit-development-lifecycle': 'BUFFER_OVERFLOW_02',
}

function parseFlag(raw, fallback = false) {
  if (raw === undefined || raw === null || String(raw).trim() === '') return fallback
  const normalized = String(raw).trim().toLowerCase()
  if (TRUTHY.has(normalized)) return true
  if (FALSY.has(normalized)) return false
  return fallback
}

function parseOptionalFlag(raw) {
  if (raw === undefined || raw === null || String(raw).trim() === '') return null
  const normalized = String(raw).trim().toLowerCase()
  if (TRUTHY.has(normalized)) return true
  if (FALSY.has(normalized)) return false
  return null
}

function loadAllFlags() {
  const merged = {}
  if (process.env.PUBLISH_FLAGS_JSON) {
    try {
      const parsed = JSON.parse(process.env.PUBLISH_FLAGS_JSON)
      if (parsed && typeof parsed === 'object') {
        for (const [key, val] of Object.entries(parsed)) {
          if (typeof val === 'string' || typeof val === 'boolean' || typeof val === 'number') {
            merged[key.toUpperCase()] = String(val)
          }
        }
      }
    } catch {
      // ignore malformed JSON
    }
  }
  for (const [key, val] of Object.entries(process.env)) {
    if (val !== undefined && (key.startsWith('PUBLISH_') || key.startsWith('DRAFT_'))) {
      merged[key.toUpperCase()] = val
    }
  }
  return merged
}

function normalizeSlug(value) {
  return String(value ?? '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/^(blog|tutorials)\//, '')
}

function slugToEnvKey(slug) {
  return normalizeSlug(slug)
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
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

const allFlags = loadAllFlags()

function candidateEnvKeys(doc) {
  const keys = new Set()
  const normSlug = doc?.slug ? normalizeSlug(doc.slug) : ''
  const normPath = doc?.path ? normalizeSlug(doc.path) : ''
  for (const s of [normSlug, normPath]) {
    if (!s) continue
    if (SLUG_ALIASES[s]) keys.add(SLUG_ALIASES[s])
    keys.add(slugToEnvKey(s))
  }
  return [...keys]
}

function getBooleanOverride(doc) {
  const keys = candidateEnvKeys(doc)
  for (const key of keys) {
    // Explicit DRAFT_<KEY>=true hides; DRAFT_<KEY>=false publishes
    const draftFlag = parseOptionalFlag(allFlags[`DRAFT_${key}`])
    if (draftFlag === true) return 'hide'
    if (draftFlag === false) return 'publish'

    // Explicit PUBLISH_<KEY>=true publishes (false leaves frontmatter draft as-is)
    const publishFlag = parseOptionalFlag(allFlags[`PUBLISH_${key}`])
    if (publishFlag === true) return 'publish'
  }
  return null
}

export const showDrafts = parseFlag(
  process.env.SHOW_DRAFTS ?? allFlags.SHOW_DRAFTS,
  process.env.NODE_ENV !== 'production'
)
export const publishPatterns = parseSlugList(process.env.PUBLISH_SLUGS ?? allFlags.PUBLISH_SLUGS)
export const hidePatterns = parseSlugList(process.env.HIDE_SLUGS ?? allFlags.HIDE_SLUGS)

export function isForcePublished(doc) {
  if (isForceHidden(doc)) return false
  if (getBooleanOverride(doc) === 'publish') return true
  return matchesAny(doc, publishPatterns)
}

export function isForceHidden(doc) {
  if (getBooleanOverride(doc) === 'hide') return true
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
