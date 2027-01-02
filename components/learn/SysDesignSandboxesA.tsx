'use client'

import { useState } from 'react'

function SandboxShell({
  badge,
  title,
  subtitle,
  children,
}: {
  badge: string
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <section className="not-prose my-7 rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-xs sm:p-6 dark:border-indigo-900/60 dark:bg-gray-900/70">
      <div className="border-b border-gray-100 pb-4 dark:border-gray-800">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-indigo-700 uppercase dark:bg-indigo-950/80 dark:text-indigo-300">
          {badge}
        </span>
        <h3 className="mt-2 text-base font-bold text-gray-900 dark:text-gray-100">{title}</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

/* 00. Architecture Risk Picker */
export function SysRiskPickerSandbox() {
  const [area, setArea] = useState<'edge' | 'data' | 'async' | 'ai'>('edge')
  const [choice, setChoice] = useState<string>('gateway')

  const optionsByArea: Record<string, Array<{ id: string; label: string }>> = {
    edge: [
      { id: 'gateway', label: 'Put a reverse proxy or API gateway in front' },
      { id: 'cache', label: 'Add a CDN or shared cache to cut DB load' },
      { id: 'rate', label: 'Protect login and heavy APIs from floods' },
    ],
    data: [
      { id: 'tenant', label: 'Host many customers in one shared database' },
      { id: 'orm', label: 'Bind request JSON straight into DB queries' },
      { id: 'uploads', label: 'Let users upload files or paste URLs' },
    ],
    async: [
      { id: 'queue', label: 'Move work to webhooks and background queues' },
      { id: 'mesh', label: 'Split one monolith into internal microservices' },
      { id: 'kms', label: 'Encrypt customer secrets and sensitive rows' },
    ],
    ai: [
      { id: 'race', label: 'Run many stateless servers on shared balances' },
      { id: 'logs', label: 'Ship logs and audit trails to a central store' },
      { id: 'llm', label: 'Connect an LLM to private docs and tools' },
    ],
  }

  const outcomes: Record<
    string,
    {
      risk: string
      fix: string
      href: string
      label: string
      companion?: { href: string; label: string }
    }
  > = {
    'edge:gateway': {
      risk: 'Proxy and backend disagree on paths (/public/../admin) or trust spoofed X-User-Id headers.',
      fix: 'Normalize paths once, strip incoming internal headers at the edge, and authenticate the edge-to-backend hop.',
      href: '/tutorials/security-system-design/01-reverse-proxy-api-gateway',
      label: 'Jump to Session 1: Reverse Proxies & API Gateways',
      companion: {
        href: '/tutorials/cloud-app-security/04-jwt',
        label: 'Pairs with Auth Part 4 (JWT)',
      },
    },
    'edge:cache': {
      risk: 'Unkeyed headers poison responses for everyone, or /account/me.css caches one user’s private page for strangers.',
      fix: 'Send Cache-Control: private, no-store on personalized endpoints and keep cache keys strictly explicit.',
      href: '/tutorials/security-system-design/02-shared-caching-cdn',
      label: 'Jump to Session 2: Shared Caching & CDNs',
      companion: {
        href: '/tutorials/cloud-app-security/05-sessions-bff',
        label: 'Pairs with Auth Part 5 (Sessions & BFF)',
      },
    },
    'edge:rate': {
      risk: 'Fixed-window counters let attackers burst 2x at the minute edge, and IP-only limits break behind proxies.',
      fix: 'Rate-limit by verified user/key + trusted edge IP, use sliding windows or token buckets, and weight heavy calls.',
      href: '/tutorials/security-system-design/03-rate-limiting-backpressure',
      label: 'Jump to Session 3: Rate Limiting & Backpressure',
      companion: {
        href: '/tutorials/cloud-app-security/07-api-keys-hmac',
        label: 'Pairs with Auth Part 7 (API Keys)',
      },
    },
    'data:tenant': {
      risk: 'One forgotten WHERE tenant_id = ? or sticky connection-pool session leaks every customer’s rows.',
      fix: 'Enforce tenant context in the query layer or DB Row-Level Security and reset pooled connections every checkout.',
      href: '/tutorials/security-system-design/04-multi-tenant-isolation',
      label: 'Jump to Session 4: Multi-Tenant Isolation',
      companion: {
        href: '/tutorials/cloud-app-security/11-api-authorization',
        label: 'Pairs with Auth Part 11 (BOLA)',
      },
    },
    'data:orm': {
      risk: 'ORMs stop basic SQLi, but dynamic ORDER BY strings and mass assignment (role: "admin") still break security.',
      fix: 'Use explicit input DTO allowlists for writes and strict static allowlists for sort columns and table names.',
      href: '/tutorials/security-system-design/05-query-layers-schema-boundaries',
      label: 'Jump to Session 5: Query Layers & Schemas',
      companion: {
        href: '/tutorials/cloud-app-security/01-ldap-kerberos',
        label: 'Pairs with Auth Part 1 (Injection)',
      },
    },
    'data:uploads': {
      risk: 'Uploaded .svg/.html files steal cookies on your main origin, and URL fetchers hit cloud metadata (169.254.169.254).',
      fix: 'Store under random UUID keys on a separate sandbox domain, verify magic bytes, and block private/metadata IPs on egress.',
      href: '/tutorials/security-system-design/06-uploads-object-storage-ssrf',
      label: 'Jump to Session 6: Uploads & Object Storage',
      companion: {
        href: '/tutorials/cloud-app-security/09-aws-iam',
        label: 'Pairs with Auth Part 9 (AWS IAM)',
      },
    },
    'async:queue': {
      risk: 'Replayed webhooks double-grant credits, and one bad "poison pill" message traps every worker in an infinite crash loop.',
      fix: 'Verify HMAC + timestamp + idempotency key on every webhook and cap retries with a Dead-Letter Queue (DLQ).',
      href: '/tutorials/security-system-design/07-queues-webhooks-async-workers',
      label: 'Jump to Session 7: Queues & Webhooks',
      companion: {
        href: '/tutorials/cloud-app-security/07-api-keys-hmac',
        label: 'Pairs with Auth Part 7 (HMAC)',
      },
    },
    'async:mesh': {
      risk: 'In a flat internal network, one SSRF or compromised container can call internal admin endpoints with zero checks.',
      fix: 'Require verified service identity (mTLS) and per-route allowlists between services—never trust "internal" IPs.',
      href: '/tutorials/security-system-design/08-microservices-zero-trust-mesh',
      label: 'Jump to Session 8: Microservices & Zero Trust',
      companion: {
        href: '/tutorials/cloud-app-security/08-mtls-workload',
        label: 'Pairs with Auth Part 8 (mTLS)',
      },
    },
    'async:kms': {
      risk: 'A static AES key in .env leaks alongside the database, and AES-GCM without AAD allows cross-tenant ciphertext swaps.',
      fix: 'Use KMS envelope encryption with tenant_id bound as Additional Authenticated Data (AAD) and versioned key rotation.',
      href: '/tutorials/security-system-design/09-secrets-kms-envelope-encryption',
      label: 'Jump to Session 9: Secrets & Envelope Encryption',
      companion: {
        href: '/tutorials/cloud-app-security/09-aws-iam',
        label: 'Pairs with Auth Part 9 (AWS IAM)',
      },
    },
    'ai:race': {
      risk: 'Two parallel requests both pass if (balance >= 100) before either writes, letting one user spend the same money twice.',
      fix: 'Move the check into the database write itself with atomic conditional updates or unique constraints.',
      href: '/tutorials/security-system-design/10-concurrency-locks-race-conditions',
      label: 'Jump to Session 10: Concurrency & Race Conditions',
      companion: {
        href: '/tutorials/cloud-app-security/11-api-authorization',
        label: 'Pairs with Auth Part 11 (BOLA)',
      },
    },
    'ai:logs': {
      risk: 'Raw debug logs leak Bearer tokens and cookies to your log tool, while newline injection lets attackers forge audit lines.',
      fix: 'Emit structured JSON with an explicit field allowlist, strip auth headers, and chain audit hashes.',
      href: '/tutorials/security-system-design/11-audit-logging-redaction-detection',
      label: 'Jump to Session 11: Audit Logging & Redaction',
      companion: {
        href: '/tutorials/cloud-app-security/04-jwt',
        label: 'Pairs with Auth Part 4 (JWT)',
      },
    },
    'ai:llm': {
      risk: 'Shared vector search leaks private docs across tenants, and poisoned text tricks the model into calling dangerous tools.',
      fix: 'Filter RAG results by user ACL before the model sees them, and enforce every tool call with deterministic code.',
      href: '/tutorials/security-system-design/12-ai-llm-system-design',
      label: 'Jump to Session 12: AI & LLM System Design',
      companion: {
        href: '/tutorials/cloud-app-security/12-ai-agent-auth',
        label: 'Pairs with Auth Part 12 (AI Agent Auth)',
      },
    },
  }

  const pickArea = (next: 'edge' | 'data' | 'async' | 'ai') => {
    setArea(next)
    setChoice(optionsByArea[next][0].id)
  }

  const result = outcomes[`${area}:${choice}`] ?? outcomes['edge:gateway']

  return (
    <SandboxShell
      badge="Interactive Architecture Picker"
      title="Pick a design choice to see what breaks first"
      subtitle="Every architectural upgrade solves one problem and opens a new trust boundary. Click a layer and a decision below."
    >
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['edge', '1. Edge & Routing'],
            ['data', '2. Data & Storage'],
            ['async', '3. Async & Mesh'],
            ['ai', '4. Integrity & AI'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => pickArea(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              area === id
                ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {optionsByArea[area].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setChoice(opt.id)}
            className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
              choice === opt.id
                ? 'border-indigo-500 bg-indigo-50/70 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-100'
                : 'border-gray-200 bg-gray-50/60 text-gray-700 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-950/50 dark:text-gray-300 dark:hover:bg-gray-800'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="space-y-2.5 rounded-xl border border-gray-200 bg-gray-50/90 p-4 text-sm dark:border-gray-800 dark:bg-gray-950/70">
        <p className="text-rose-800 dark:text-rose-300">
          <strong>What breaks if you are not careful: </strong>
          {result.risk}
        </p>
        <p className="text-emerald-800 dark:text-emerald-300">
          <strong>Security-first design rule: </strong>
          {result.fix}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
          <a
            href={result.href}
            className="text-primary-700 dark:text-primary-400 font-semibold underline underline-offset-2"
          >
            {result.label} &rarr;
          </a>
          {result.companion && (
            <a
              href={result.companion.href}
              className="text-gray-600 underline underline-offset-2 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {result.companion.label}
            </a>
          )}
        </div>
      </div>
    </SandboxShell>
  )
}

/* 01. Reverse Proxy vs Backend Parser Differential Sandbox */
export function ProxySmuggleSandbox() {
  const [rawPath, setRawPath] = useState('/public/../admin/users')
  const [spoofedRole, setSpoofedRole] = useState('admin')
  const [normalizeAtProxy, setNormalizeAtProxy] = useState(false)
  const [stripInternalHeaders, setStripInternalHeaders] = useState(false)

  // Simple POSIX-like path collapse
  const collapsePath = (p: string) => {
    const parts: string[] = []
    for (const seg of p.split('/')) {
      if (!seg || seg === '.') continue
      if (seg === '..') parts.pop()
      else parts.push(seg)
    }
    return '/' + parts.join('/')
  }

  const proxyCheckedPath = normalizeAtProxy ? collapsePath(rawPath) : rawPath
  const proxyAllows = !proxyCheckedPath.startsWith('/admin')
  const backendPath = collapsePath(rawPath)
  const backendSeesRole = stripInternalHeaders
    ? 'guest (verified by proxy)'
    : spoofedRole || 'guest'
  const reachedAdmin = proxyAllows && backendPath.startsWith('/admin')
  const forgedAdmin = proxyAllows && !stripInternalHeaders && spoofedRole.toLowerCase() === 'admin'
  const breached = reachedAdmin || forgedAdmin

  return (
    <SandboxShell
      badge="Interactive Edge Parser Lab"
      title="Break a reverse proxy with path mismatch and spoofed headers"
      subtitle="See what happens when a proxy blocks /admin using raw strings while the backend normalizes ../ — or trusts X-User-Role from the internet."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
          Incoming request path
          <input
            type="text"
            value={rawPath}
            onChange={(e) => setRawPath(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-xs text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
          Attacker-supplied header: <code>X-User-Role</code>
          <input
            type="text"
            value={spoofedRole}
            onChange={(e) => setSpoofedRole(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-xs text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setRawPath('/public/../admin/users')
            setSpoofedRole('guest')
          }}
          className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
          Try path traversal bypass
        </button>
        <button
          type="button"
          onClick={() => {
            setRawPath('/api/billing')
            setSpoofedRole('admin')
          }}
          className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
          Try spoofed X-User-Role
        </button>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-gray-800 dark:text-gray-200">
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={normalizeAtProxy}
            onChange={(e) => setNormalizeAtProxy(e.target.checked)}
          />
          Normalize path at proxy before routing
        </label>
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={stripInternalHeaders}
            onChange={(e) => setStripInternalHeaders(e.target.checked)}
          />
          Strip &amp; overwrite <code>X-User-Role</code> at proxy
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 font-mono text-xs dark:border-gray-800 dark:bg-gray-950/70">
          <div className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">
            1. Proxy sees
          </div>
          <div className="mt-1 text-gray-900 dark:text-gray-100">
            path = &quot;{proxyCheckedPath}&quot;
          </div>
          <div className="mt-1 text-gray-700 dark:text-gray-300">
            decision = {proxyAllows ? 'FORWARD to backend' : '403 BLOCKED at edge'}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 font-mono text-xs dark:border-gray-800 dark:bg-gray-950/70">
          <div className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">
            2. Backend sees
          </div>
          <div className="mt-1 text-gray-900 dark:text-gray-100">
            resolved path = &quot;{proxyAllows ? backendPath : '(never reached)'}&quot;
          </div>
          <div className="mt-1 text-gray-700 dark:text-gray-300">
            role header = &quot;{proxyAllows ? backendSeesRole : '—'}&quot;
          </div>
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          breached
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        {reachedAdmin ? (
          <>
            <strong>Bypassed edge rule!</strong> The proxy checked the raw string{' '}
            <code>{rawPath}</code> (does not start with <code>/admin</code>) and let it through,
            then the backend collapsed <code>..</code> and served <code>{backendPath}</code>.
          </>
        ) : forgedAdmin ? (
          <>
            <strong>Spoofed identity accepted!</strong> The proxy never stripped the incoming{' '}
            <code>X-User-Role: admin</code> header, so the backend treated an anonymous user as an
            admin.
          </>
        ) : !proxyAllows ? (
          <>
            <strong>Blocked cleanly at the proxy (403).</strong> Normalizing the path first revealed{' '}
            <code>{proxyCheckedPath}</code> before any backend saw the request.
          </>
        ) : (
          <>
            <strong>Safe forwarding.</strong> The proxy stripped spoofed internal headers and both
            layers agree on <code>{backendPath}</code>.
          </>
        )}
      </div>
    </SandboxShell>
  )
}

/* 02. Web Cache Poisoning & Cache Deception Sandbox */
export function CachePoisonSandbox() {
  const [scenario, setScenario] = useState<'poison' | 'deception'>('poison')
  const [unkeyedHost, setUnkeyedHost] = useState('evil.example')
  const [includeHostInKey, setIncludeHostInKey] = useState(false)
  const [privateNoStore, setPrivateNoStore] = useState(false)

  const poisoned = scenario === 'poison' && !includeHostInKey && unkeyedHost !== 'linpaws.net'
  const deceived = scenario === 'deception' && !privateNoStore

  return (
    <SandboxShell
      badge="Interactive CDN & Cache Lab"
      title="Compare Web Cache Poisoning vs. Web Cache Deception"
      subtitle="Shared caches save DB hits by serving one response to many users. Watch how one bad key or missing header turns speed into a leak."
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setScenario('poison')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            scenario === 'poison'
              ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
          }`}
        >
          Attack A: Cache Poisoning (unkeyed header)
        </button>
        <button
          type="button"
          onClick={() => setScenario('deception')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            scenario === 'deception'
              ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
          }`}
        >
          Attack B: Cache Deception (/account/me.css)
        </button>
      </div>

      {scenario === 'poison' ? (
        <div className="space-y-3">
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
            Attacker header <code>X-Forwarded-Host</code> sent on <code>GET /home</code>
            <input
              type="text"
              value={unkeyedHost}
              onChange={(e) => setUnkeyedHost(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-xs text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-800 dark:text-gray-200">
            <input
              type="checkbox"
              checked={includeHostInKey}
              onChange={(e) => setIncludeHostInKey(e.target.checked)}
            />
            Ignore untrusted <code>X-Forwarded-Host</code> (use fixed canonical origin)
          </label>
          <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-emerald-300">
            <div>Cache key: GET /home</div>
            <div className="mt-1 text-amber-300">
              Cached HTML served to EVERY visitor: &lt;script src=&quot;https://
              {includeHostInKey ? 'linpaws.net' : unkeyedHost}/app.js&quot;&gt;&lt;/script&gt;
            </div>
          </div>
          <div
            className={`rounded-xl border px-4 py-3 text-sm ${
              poisoned
                ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
                : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
            }`}
          >
            {poisoned ? (
              <>
                <strong>Cache poisoned!</strong> Because <code>X-Forwarded-Host</code> changed the
                HTML without being part of the cache key, the CDN stored the attacker’s script tag
                under <code>GET /home</code> and served it to every innocent visitor.
              </>
            ) : (
              <>
                <strong>Safe.</strong> The origin ignores untrusted host headers and always renders
                its canonical host <code>linpaws.net</code>.
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-sky-300">
            <div>
              1. Victim clicks attacker link: GET /account/nonexistent.css (with victim cookie)
            </div>
            <div>
              2. Origin ignores trailing .css and returns Alice’s private API key &amp; email
            </div>
            <div>
              3. Origin header:{' '}
              {privateNoStore ? 'Cache-Control: private, no-store' : '(no Cache-Control header)'}
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-800 dark:text-gray-200">
            <input
              type="checkbox"
              checked={privateNoStore}
              onChange={(e) => setPrivateNoStore(e.target.checked)}
            />
            Send <code>Cache-Control: private, no-store</code> + strict route matching
          </label>
          <div
            className={`rounded-xl border px-4 py-3 text-sm ${
              deceived
                ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
                : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
            }`}
          >
            {deceived ? (
              <>
                <strong>Private account leaked!</strong> The CDN saw the <code>.css</code> ending,
                cached Alice’s response publicly, and handed Alice’s data to the attacker when the
                attacker fetched <code>/account/nonexistent.css</code> with no cookie.
              </>
            ) : (
              <>
                <strong>Protected.</strong> <code>Cache-Control: private, no-store</code> forbids
                shared CDNs from ever storing authenticated responses, regardless of URL extension.
              </>
            )}
          </div>
        </div>
      )}
    </SandboxShell>
  )
}

/* 03. Rate Limiter Boundary Burst & Cost Quota Sandbox */
export function RateLimitBypassSandbox() {
  const [algo, setAlgo] = useState<'fixed' | 'sliding'>('fixed')
  const [costWeighted, setCostWeighted] = useState(false)
  const [trustRawXff, setTrustRawXff] = useState(true)

  const fixedBurstAccepted = 10 // 5 at :59s + 5 at :01s = 10 in 2 seconds!
  const slidingBurstAccepted = 5
  const effectiveAccepted = trustRawXff
    ? 20
    : algo === 'fixed'
      ? fixedBurstAccepted
      : slidingBurstAccepted

  const heavyCostNote = costWeighted
    ? 'Expensive /export-pdf costs 5 tokens -> capped at 1 heavy job per window.'
    : 'Flat 1-request-1-token rule -> attacker runs 5 heavy PDF exports and pegs CPU at 100%.'

  const vulnerable = trustRawXff || algo === 'fixed' || !costWeighted

  return (
    <SandboxShell
      badge="Interactive Rate-Limit Simulator"
      title="Test a 5-req/min limiter against boundary bursts, IP spoofing, and heavy endpoints"
      subtitle="Toggle each defense below to see how attackers slip past naive rate limits."
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setAlgo('fixed')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            algo === 'fixed'
              ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
          }`}
        >
          Fixed Window (resets at :00)
        </button>
        <button
          type="button"
          onClick={() => setAlgo('sliding')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            algo === 'sliding'
              ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
          }`}
        >
          Sliding Window / Token Bucket
        </button>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-gray-800 dark:text-gray-200">
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={!trustRawXff}
            onChange={(e) => setTrustRawXff(!e.target.checked)}
          />
          Ignore spoofable <code>X-Forwarded-For</code> (use socket/verified user key)
        </label>
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={costWeighted}
            onChange={(e) => setCostWeighted(e.target.checked)}
          />
          Charge higher token cost on heavy endpoints (<code>/export-pdf = 5</code>)
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-xs dark:border-gray-800 dark:bg-gray-950/70">
          <div className="font-mono text-[10px] font-bold tracking-wider text-gray-500 uppercase">
            2-second burst across 12:00:59 &rarr; 12:01:01 (limit = 5/min)
          </div>
          <div className="mt-1.5 font-mono text-lg font-bold text-gray-900 dark:text-gray-100">
            {effectiveAccepted} / 5 requests let through
          </div>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            {trustRawXff
              ? 'Attacker rotated X-Forwarded-For on every request and got a fresh bucket every time.'
              : algo === 'fixed'
                ? '5 requests at 12:00:59 + 5 at 12:01:01 = 2x the intended rate in 2 seconds.'
                : 'Sliding window remembers the 5 calls from 2 seconds ago and rejects the extra burst.'}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-xs dark:border-gray-800 dark:bg-gray-950/70">
          <div className="font-mono text-[10px] font-bold tracking-wider text-gray-500 uppercase">
            Compute / Denial-of-Wallet check
          </div>
          <p className="mt-1.5 text-sm font-medium text-gray-900 dark:text-gray-100">
            {heavyCostNote}
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          vulnerable
            ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        {vulnerable
          ? 'Still bypassable! Turn on all three defenses (sliding window, trusted identity key, and cost weights) to stop bursts, IP spoofing, and CPU exhaustion.'
          : 'Hardened! Trusted keys stop header spoofing, the sliding window caps bursts at 5, and cost weighting stops expensive routes from starving other users.'}
      </div>
    </SandboxShell>
  )
}

/* 04. Multi-Tenant Isolation Blast-Radius Sandbox */
export function TenantIsolationSandbox() {
  const [model, setModel] = useState<'pool' | 'bridge' | 'silo'>('pool')
  const [rlsEnabled, setRlsEnabled] = useState(false)
  const [resetPoolConn, setResetPoolConn] = useState(false)

  const rowsReturned =
    model === 'silo'
      ? ['acme: invoice-101 ($4,200)']
      : model === 'bridge'
        ? resetPoolConn
          ? ['acme: invoice-101 ($4,200)']
          : ['globex: invoice-999 ($92,000) — leaked via stale search_path!']
        : rlsEnabled && resetPoolConn
          ? ['acme: invoice-101 ($4,200)']
          : [
              'acme: invoice-101 ($4,200)',
              'globex: invoice-999 ($92,000) — LEAKED!',
              'initech: payroll-04 ($180,000) — LEAKED!',
            ]

  const leaked = rowsReturned.some((r) => r.includes('LEAKED') || r.includes('leaked'))

  return (
    <SandboxShell
      badge="Interactive Multi-Tenancy Simulator"
      title="Inject a missing WHERE tenant_id = ? bug across Pool, Bridge, and Silo"
      subtitle="See how your database isolation choice decides whether one coding mistake is a minor bug or a company-ending cross-tenant breach."
    >
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['pool', 'Pool (shared tables)'],
            ['bridge', 'Bridge (schema per tenant)'],
            ['silo', 'Silo (separate DB per tenant)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setModel(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              model === id
                ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {model !== 'silo' && (
        <div className="flex flex-wrap gap-4 text-xs text-gray-800 dark:text-gray-200">
          {model === 'pool' && (
            <label className="inline-flex items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={rlsEnabled}
                onChange={(e) => setRlsEnabled(e.target.checked)}
              />
              Enable DB Row-Level Security (RLS) policy
            </label>
          )}
          <label className="inline-flex items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={resetPoolConn}
              onChange={(e) => setResetPoolConn(e.target.checked)}
            />
            Reset tenant context on every pooled connection checkout
          </label>
        </div>
      )}

      <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-gray-200">
        <div className="text-sky-300">
          Buggy query run by tenant &quot;acme&quot;: SELECT * FROM invoices; (forgot WHERE
          tenant_id!)
        </div>
        <ul className="mt-2 space-y-1">
          {rowsReturned.map((row) => (
            <li
              key={row}
              className={
                row.includes('LEAKED') || row.includes('leaked')
                  ? 'text-rose-400'
                  : 'text-emerald-300'
              }
            >
              &rarr; {row}
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          leaked
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        {leaked
          ? 'Cross-tenant leak! One missing WHERE clause or unreset pooled connection exposed another customer’s data.'
          : 'Blast radius contained! Even though the app query forgot WHERE tenant_id, the isolation boundary kept Acme inside Acme’s data.'}
      </div>
    </SandboxShell>
  )
}

/* 05. Query Layer, ORDER BY & Mass Assignment Sandbox */
export function SchemaBoundarySandbox() {
  const [sortCol, setSortCol] = useState('created_at; DROP TABLE users;--')
  const [bodyJson, setBodyJson] = useState('{"displayName": "Alice", "role": "admin"}')
  const [allowlistSort, setAllowlistSort] = useState(false)
  const [explicitDto, setExplicitDto] = useState(false)

  const allowedSorts = ['created_at', 'title']
  const safeSort = allowedSorts.includes(sortCol) ? sortCol : 'created_at'
  const usedSort = allowlistSort ? safeSort : sortCol
  const sqlInjected = !allowlistSort && !allowedSorts.includes(sortCol)

  let parsed: Record<string, unknown> = {}
  try {
    parsed = JSON.parse(bodyJson)
  } catch {
    parsed = { displayName: '(invalid JSON)' }
  }
  const updatedFields = explicitDto
    ? { displayName: String(parsed.displayName ?? '') }
    : { ...parsed }
  const roleEscalated = !explicitDto && Object.hasOwn(parsed, 'role')

  return (
    <SandboxShell
      badge="Interactive Schema & ORM Lab"
      title="Test dynamic ORDER BY injection and mass assignment"
      subtitle="Parameterized queries protect values, not column names or blindly spread request bodies."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
          Query parameter <code>?sort=</code>
          <input
            type="text"
            value={sortCol}
            onChange={(e) => setSortCol(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-xs text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
          <code>PATCH /profile</code> JSON body
          <input
            type="text"
            value={bodyJson}
            onChange={(e) => setBodyJson(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-xs text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-gray-800 dark:text-gray-200">
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={allowlistSort}
            onChange={(e) => setAllowlistSort(e.target.checked)}
          />
          Enforce static column allowlist (<code>created_at | title</code>)
        </label>
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={explicitDto}
            onChange={(e) => setExplicitDto(e.target.checked)}
          />
          Pick only allowlisted fields (<code>displayName</code>) on update
        </label>
      </div>

      <div className="space-y-1.5 rounded-xl bg-gray-950 p-3.5 font-mono text-xs">
        <div className={sqlInjected ? 'text-rose-400' : 'text-emerald-300'}>
          SQL: SELECT id, title FROM notes ORDER BY {usedSort}
        </div>
        <div className={roleEscalated ? 'text-rose-400' : 'text-emerald-300'}>
          DB update payload: {JSON.stringify(updatedFields)}
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          sqlInjected || roleEscalated
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        {sqlInjected || roleEscalated ? (
          <>
            <strong>Boundary broken!</strong>{' '}
            {sqlInjected && 'Untrusted text entered the SQL ORDER BY clause. '}
            {roleEscalated && 'Extra JSON fields overwrote the user’s role column.'}
          </>
        ) : (
          <>
            <strong>Locked down.</strong> Column names come from a hard-coded allowlist, and writes
            only copy explicitly approved DTO fields.
          </>
        )}
      </div>
    </SandboxShell>
  )
}

/* 06. Upload, SVG XSS & SSRF Sandbox */
export function UploadSsrfSandbox() {
  const [attack, setAttack] = useState<'svg' | 'traversal' | 'ssrf'>('svg')
  const [sandboxDomain, setSandboxDomain] = useState(false)
  const [uuidKeys, setUuidKeys] = useState(false)
  const [blockPrivateIps, setBlockPrivateIps] = useState(false)

  const blocked =
    (attack === 'svg' && sandboxDomain) ||
    (attack === 'traversal' && uuidKeys) ||
    (attack === 'ssrf' && blockPrivateIps)

  return (
    <SandboxShell
      badge="Interactive Upload & SSRF Lab"
      title="See how user uploads and URL previews become XSS, file overwrites, and cloud metadata theft"
      subtitle="Pick an attack vector, then turn on the architectural defense that kills it."
    >
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['svg', '1. Upload avatar.svg with <script>'],
            ['traversal', '2. Filename ../../app.js'],
            ['ssrf', '3. Preview URL http://169.254.169.254/latest/meta-data/'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setAttack(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              attack === id
                ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-gray-800 dark:text-gray-200">
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={sandboxDomain}
            onChange={(e) => setSandboxDomain(e.target.checked)}
          />
          Serve files from separate cookie-less domain +{' '}
          <code>Content-Disposition: attachment</code>
        </label>
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={uuidKeys}
            onChange={(e) => setUuidKeys(e.target.checked)}
          />
          Ignore user filename (save as random UUID + check magic bytes)
        </label>
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={blockPrivateIps}
            onChange={(e) => setBlockPrivateIps(e.target.checked)}
          />
          Resolve DNS &amp; block private/link-local IPs (<code>169.254.0.0/16</code>,{' '}
          <code>10.0.0.0/8</code>)
        </label>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          blocked
            ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
            : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
        }`}
      >
        {attack === 'svg' &&
          (blocked
            ? 'Contained! Even if the SVG contains JavaScript, a separate cookie-less origin + Content-Disposition: attachment stops it from touching your main app session.'
            : 'Stored XSS! Serving avatar.svg inline from app.example.com executes attacker JavaScript with full access to the victim’s session.')}
        {attack === 'traversal' &&
          (blocked
            ? 'Stopped! The server never joins the user’s filename onto a filesystem path — every upload gets a fresh random UUID key.'
            : 'Path traversal! Joining "./uploads/" + "../../app.js" escaped the uploads folder and overwrote application code.')}
        {attack === 'ssrf' &&
          (blocked
            ? 'Blocked before connecting! The egress guard resolved the hostname, detected link-local IP 169.254.169.254, and aborted the fetch.'
            : 'SSRF credential theft! The server fetched the cloud instance metadata service and handed its temporary IAM credentials back to the attacker.')}
      </div>
    </SandboxShell>
  )
}
