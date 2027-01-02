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

export function ProtocolPicker() {
  const [caller, setCaller] = useState<'human' | 'service' | 'agent'>('human')
  const [context, setContext] = useState<string>('web')

  const optionsByCaller: Record<string, Array<{ id: string; label: string }>> = {
    human: [
      { id: 'web', label: 'Modern web or mobile app' },
      { id: 'enterprise', label: 'Enterprise SaaS that asks for SSO' },
      { id: 'phishing', label: 'High-value login (stop phishing)' },
      { id: 'corp', label: 'Internal Windows / corporate network' },
    ],
    service: [
      { id: 'aws', label: 'Workload calling AWS services' },
      { id: 'webhook', label: 'Webhooks or simple server-to-server' },
      { id: 'mesh', label: 'Zero-trust service-to-service' },
      { id: 'oauth', label: 'Backend job or CLI/TV calling an API' },
    ],
    agent: [
      { id: 'mcp', label: 'AI agent calling tools for a user' },
      { id: 'api', label: 'Enforcing per-record permissions in an API' },
    ],
  }

  const recommendations: Record<
    string,
    { pick: string; why: string; href: string; session: string }
  > = {
    'human:web': {
      pick: 'OIDC + Authorization Code with PKCE (and a BFF for browser sessions)',
      why: 'OIDC gives you standard login on top of OAuth 2.0, PKCE protects the authorization code, and a BFF keeps tokens out of browser JavaScript.',
      href: '/tutorials/cloud-app-security/03-oidc',
      session: 'Jump to Part 3 (OIDC) & Part 5 (BFF)',
    },
    'human:enterprise': {
      pick: 'SAML 2.0 Single Sign-On',
      why: 'Enterprise identity providers (Okta, Entra ID, Keycloak) send a signed XML assertion so your app never sees company passwords.',
      href: '/tutorials/cloud-app-security/02-saml',
      session: 'Jump to Part 2 (SAML)',
    },
    'human:phishing': {
      pick: 'Passkeys / WebAuthn',
      why: 'The browser binds the cryptographic signature to the real domain, so a look-alike phishing page cannot replay or steal the login.',
      href: '/tutorials/cloud-app-security/06-passkeys',
      session: 'Jump to Part 6 (Passkeys)',
    },
    'human:corp': {
      pick: 'LDAP (over LDAPS) + Kerberos',
      why: 'Kerberos issues short-lived tickets on an internal network so apps never handle the user password directly.',
      href: '/tutorials/cloud-app-security/01-ldap-kerberos',
      session: 'Jump to Part 1 (LDAP & Kerberos)',
    },
    'service:aws': {
      pick: 'AWS IAM Roles + OIDC Federation (no static keys)',
      why: 'Short-lived STS credentials eliminate leaked access keys in code and CI pipelines.',
      href: '/tutorials/cloud-app-security/09-aws-iam',
      session: 'Jump to Part 9 (AWS IAM)',
    },
    'service:webhook': {
      pick: 'HMAC Request Signing (method + path + timestamp + nonce + body)',
      why: 'Proves possession of a shared secret without sending it on the wire and detects tampering or replay.',
      href: '/tutorials/cloud-app-security/07-api-keys-hmac',
      session: 'Jump to Part 7 (API Keys & HMAC)',
    },
    'service:mesh': {
      pick: 'Mutual TLS (mTLS) with SAN authorization',
      why: 'Both sides prove possession of their own private key using X.509 certificates, eliminating shared secrets.',
      href: '/tutorials/cloud-app-security/08-mtls-workload',
      session: 'Jump to Part 8 (mTLS)',
    },
    'service:oauth': {
      pick: 'OAuth 2.0 Client Credentials (jobs) or Device Flow (TVs / CLIs)',
      why: 'Portable token standards for non-AWS APIs and browserless devices.',
      href: '/tutorials/cloud-app-security/10-oauth-services-devices',
      session: 'Jump to Part 10 (OAuth Services & Devices)',
    },
    'agent:mcp': {
      pick: 'Delegated OAuth 2.1 + narrow scopes + code-enforced approvals',
      why: 'Audience-bound short-lived tokens limit what an agent can call, and code outside the LLM gates destructive actions.',
      href: '/tutorials/cloud-app-security/12-ai-agent-auth',
      session: 'Jump to Part 12 (AI Agent Auth)',
    },
    'agent:api': {
      pick: 'Object-level Authorization (BOLA / ownership checks)',
      why: 'A valid token only proves who is calling — every route must check whether that caller owns or may touch the requested record.',
      href: '/tutorials/cloud-app-security/11-api-authorization',
      session: 'Jump to Part 11 (API Authorization)',
    },
  }

  const contexts = optionsByCaller[caller]
  const activeContext = contexts.some((c) => c.id === context) ? context : contexts[0].id
  const rec = recommendations[`${caller}:${activeContext}`]

  return (
    <SandboxShell
      badge="Interactive Decision Guide"
      title="Which auth pattern should I start with?"
      subtitle="Pick who is calling and what you are building to see the right pattern and where we cover it."
    >
      <div className="space-y-3">
        <div className="text-xs font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
          1. Who is asking for access?
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['human', 'A person'],
              ['service', 'A backend service / script'],
              ['agent', 'An AI agent / API rule'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setCaller(id)
                setContext(optionsByCaller[id][0].id)
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                caller === id
                  ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="pt-2 text-xs font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
          2. What is the scenario?
        </div>
        <div className="flex flex-wrap gap-2">
          {contexts.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setContext(c.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeContext === c.id
                  ? 'border-primary-500 bg-primary-50 text-primary-900 dark:bg-primary-950/60 dark:text-primary-200'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-950/50 dark:text-gray-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {rec && (
        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 dark:border-teal-900/60 dark:bg-teal-950/30">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">{rec.pick}</div>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {rec.why}
          </p>
          <a
            href={rec.href}
            className="text-primary-700 hover:text-primary-800 dark:text-primary-400 mt-3 inline-block font-mono text-xs font-semibold underline"
          >
            {rec.session} &rarr;
          </a>
        </div>
      )}
    </SandboxShell>
  )
}

export function LdapInjectionSandbox() {
  const [input, setInput] = useState('fr*')
  const [safeMode, setSafeMode] = useState(false)

  const users = [
    { uid: 'fry', dn: 'uid=fry,ou=people,dc=planetexpress,dc=com' },
    { uid: 'leela', dn: 'uid=leela,ou=people,dc=planetexpress,dc=com' },
    { uid: 'bender', dn: 'uid=bender,ou=people,dc=planetexpress,dc=com' },
  ]

  const escapeLdap = (val: string) =>
    val.replace(/([\\*()/\0])/g, (ch) => '\\' + ch.charCodeAt(0).toString(16).padStart(2, '0'))

  const filterShown = safeMode ? `(uid=${escapeLdap(input)})` : `(uid=${input})`

  const matches = users.filter((u) => {
    if (safeMode) return u.uid === input
    if (input === '*') return true
    if (input.includes(')(')) return true
    if (input.includes('*')) {
      const regex = new RegExp(
        '^' + input.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'
      )
      return regex.test(u.uid)
    }
    return u.uid === input
  })

  const injected = !safeMode && (input.includes('*') || input.includes('(') || input.includes(')'))

  return (
    <SandboxShell
      badge="Interactive Lab · Try Breaking It"
      title="LDAP Filter Injection Playground"
      subtitle="Type a username or click an attack payload, then toggle between string concatenation and ldapts EqualityFilter."
    >
      <div className="flex flex-wrap gap-2">
        {[
          ['fry', 'Normal: fry'],
          ['fr*', 'Wildcard: fr*'],
          ['*', 'Match all: *'],
          ['*)(uid=fry', 'Filter breakout: *)(uid=fry'],
        ].map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setInput(val)}
            className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-xs text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="LDAP username input"
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
        />
        <button
          type="button"
          onClick={() => setSafeMode((v) => !v)}
          className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
            safeMode ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
          }`}
        >
          {safeMode ? 'Mode: EqualityFilter (Safe)' : 'Mode: String Concat (Vulnerable)'}
        </button>
      </div>

      <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-gray-200">
        <div className="text-gray-400">Query sent to directory:</div>
        <div className="mt-1 text-emerald-300">{filterShown}</div>
      </div>

      <div
        className={`rounded-xl border p-4 text-sm ${
          matches.length === 1 && injected
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
            : matches.length === 1
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-gray-200 bg-gray-50 text-gray-800 dark:border-gray-700 dark:bg-gray-950/60 dark:text-gray-200'
        }`}
      >
        <div className="font-semibold">
          Directory returned {matches.length} {matches.length === 1 ? 'entry' : 'entries'}
          {matches.length === 1 && injected ? ' — Wildcard bypass succeeded!' : ''}
          {matches.length > 1
            ? ' — Multiple entries returned (searchEntries.length !== 1 rejects login, but leaks existence).'
            : ''}
          {matches.length === 0 ? ' — Login rejected.' : ''}
        </div>
        {matches.length > 0 && (
          <ul className="mt-2 space-y-1 font-mono text-xs">
            {matches.map((m) => (
              <li key={m.uid}>{m.dn}</li>
            ))}
          </ul>
        )}
      </div>
    </SandboxShell>
  )
}

export function SamlXswSandbox() {
  const [injected, setInjected] = useState(true)
  const [fixedSp, setFixedSp] = useState(false)

  const seenUser = !injected ? 'alice' : fixedSp ? 'alice' : 'admin'
  const compromised = seenUser === 'admin'

  return (
    <SandboxShell
      badge="Interactive Lab · Try Breaking It"
      title="XML Signature Wrapping (XSW) Visualizer"
      subtitle="See how a real cryptographic signature can pass while a careless app reads the wrong XML node."
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setInjected((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
            injected
              ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
              : 'border-gray-200 bg-gray-50 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200'
          }`}
        >
          {injected
            ? 'Attacker: Unsigned <Assertion ID="evil"> injected'
            : 'Attacker: Normal unmodified response'}
        </button>
        <button
          type="button"
          onClick={() => setFixedSp((v) => !v)}
          className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
            fixedSp ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
          }`}
        >
          {fixedSp
            ? 'SP Parser: Reads verified reference only (Fixed)'
            : 'SP Parser: Reads first <NameID> in doc (Vulnerable)'}
        </button>
      </div>

      <div className="space-y-2 rounded-xl bg-gray-950 p-4 font-mono text-xs leading-relaxed text-gray-300">
        <div>&lt;Response&gt;</div>
        {injected && (
          <div
            className={`ml-4 rounded px-2 py-1 ${
              !fixedSp
                ? 'border border-rose-500 bg-rose-950/70 text-rose-200'
                : 'border border-gray-700 bg-gray-900 text-gray-400 line-through'
            }`}
          >
            &lt;Assertion ID=&quot;evil&quot;&gt;&lt;NameID&gt;<strong>admin</strong>
            &lt;/NameID&gt;&lt;/Assertion&gt;{' '}
            <span className="text-[11px] opacity-80">
              {!fixedSp ? '← unsigned, but app reads this!' : '← unsigned, ignored by fixed SP'}
            </span>
          </div>
        )}
        <div className="ml-4 rounded border border-emerald-600/70 bg-emerald-950/50 px-2 py-1 text-emerald-200">
          &lt;Assertion ID=&quot;good&quot;&gt;&lt;NameID&gt;<strong>alice</strong>
          &lt;/NameID&gt;&lt;/Assertion&gt;{' '}
          <span className="text-[11px] opacity-80">← signed by IdP (signature check passes!)</span>
        </div>
        <div className="ml-4 text-sky-300">&lt;Signature Reference=&quot;#good&quot; /&gt;</div>
        <div>&lt;/Response&gt;</div>
      </div>

      <div
        className={`rounded-xl border p-4 text-sm ${
          compromised
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        <div>
          <strong>Signature valid?</strong> Yes (<code className="font-mono text-xs">#good</code>{' '}
          was untouched).
        </div>
        <div className="mt-1">
          <strong>App signs you in as:</strong>{' '}
          <code className="font-mono font-bold">{seenUser}</code>
          {compromised
            ? ' — Account takeover! The app verified #good, then extracted the first <NameID> from the raw XML.'
            : ' — Safe! Reading only from getSignedReferences()[0] guarantees you trust the exact bytes that were signed.'}
        </div>
      </div>
    </SandboxShell>
  )
}

export function RedirectUriSandbox() {
  const registered = 'https://app.example.com'
  const [uri, setUri] = useState('https://app.example.com.evil.test/callback')
  const [strict, setStrict] = useState(false)

  const allowed = strict ? uri === `${registered}/callback` : uri.startsWith(registered)
  let host = 'invalid URL'
  try {
    host = new URL(uri).host
  } catch {
    host = 'invalid URL'
  }
  const hijacked = allowed && host !== 'app.example.com'

  return (
    <SandboxShell
      badge="Interactive Lab · Try Breaking It"
      title="OAuth Redirect URI Attack Tester"
      subtitle="See why prefix matching (startsWith) leaks authorization codes to attacker domains."
    >
      <div className="flex flex-wrap gap-2">
        {[
          'https://app.example.com/callback',
          'https://app.example.com.evil.test/callback',
          'https://app.example.com@evil.test/callback',
          'https://app.example.com/open-redirect?next=https://evil.test',
        ].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setUri(preset)}
            className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[11px] text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          >
            {preset.replace('https://', '')}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={uri}
          onChange={(e) => setUri(e.target.value)}
          aria-label="Redirect URI"
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-xs text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
        />
        <button
          type="button"
          onClick={() => setStrict((v) => !v)}
          className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold text-white ${
            strict ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        >
          {strict ? 'Check: Exact Match (Safe)' : 'Check: startsWith() (Weak)'}
        </button>
      </div>

      <div
        className={`rounded-xl border p-4 text-sm ${
          hijacked
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
            : allowed
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-100'
        }`}
      >
        {allowed ? (
          hijacked ? (
            <>
              <strong>Code leaked!</strong> Destination host is{' '}
              <code className="font-mono">{host}</code>. The IdP redirects the victim there with{' '}
              <code className="font-mono">?code=secret_auth_code</code>.
            </>
          ) : (
            <>
              <strong>Allowed.</strong> Redirects to <code className="font-mono">{host}</code>.
              {uri.includes('open-redirect') &&
                ' Careful: even on the right host, prefix matching allows an open-redirect path on your own domain!'}
            </>
          )
        ) : (
          <>
            <strong>Blocked by IdP!</strong> Exact string match against{' '}
            <code className="font-mono">https://app.example.com/callback</code> rejected this
            request before issuing a code.
          </>
        )}
      </div>
    </SandboxShell>
  )
}

export function JwtTamperSandbox() {
  const [alg, setAlg] = useState<'RS256' | 'none' | 'HS256'>('RS256')
  const [role, setRole] = useState<'user' | 'admin'>('user')
  const [tamperedSig, setTamperedSig] = useState(false)
  const [pinnedVerifier, setPinnedVerifier] = useState(false)

  const b64 = (obj: object) => {
    const json = JSON.stringify(obj)
    if (typeof window === 'undefined') return ''
    return window.btoa(json).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }

  const header = { alg, typ: 'JWT' }
  const payload = { sub: 'alice', role, exp: 1893456000 }
  const sig =
    alg === 'none'
      ? ''
      : alg === 'HS256'
        ? 'HMAC_SIGNED_WITH_PUBLIC_KEY_PEM'
        : tamperedSig
          ? 'INVALID_SIG_AFTER_EDIT'
          : 'VALID_RS256_SIGNATURE'

  let status = 401
  let reason = ''

  if (pinnedVerifier) {
    if (alg !== 'RS256') {
      status = 401
      reason = `Rejected: server pinned algorithms: ['RS256'], so alg="${alg}" is never accepted.`
    } else if (tamperedSig || role === 'admin') {
      status = 401
      reason =
        'Rejected: editing the payload invalidated the RS256 signature (attacker lacks the private key).'
    } else {
      status = 200
      reason =
        'Verified RS256 signature. Claims trusted: sub=alice, role=user (cannot access /admin → 403).'
    }
  } else {
    if (alg === 'none') {
      status = 200
      reason =
        'BUG 1 (alg: none): vulnerable verifier skipped signature verification completely and trusted role=' +
        role +
        '!'
    } else if (alg === 'HS256') {
      status = 200
      reason =
        'BUG 2 (Algorithm Confusion): vulnerable verifier treated the RSA public key as an HS256 shared secret, so the attacker signed role=' +
        role +
        ' using the public key!'
    } else if (tamperedSig || role === 'admin') {
      status = 401
      reason = 'RS256 signature check failed because the payload changed without the private key.'
    } else {
      status = 200
      reason = 'Valid normal token for alice (role=user).'
    }
  }

  return (
    <SandboxShell
      badge="Interactive Lab · Live JWT Tamperer"
      title="Break a JWT Verifier in Your Browser"
      subtitle="Try the two classic JWT bypasses (alg: none and RS256 → HS256 confusion), then switch to the pinned verifier."
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setAlg('RS256')
            setRole('user')
            setTamperedSig(false)
          }}
          className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
          Reset (Normal User)
        </button>
        <button
          type="button"
          onClick={() => {
            setAlg('RS256')
            setRole('admin')
            setTamperedSig(true)
          }}
          className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
          Edit role → admin (keep RS256)
        </button>
        <button
          type="button"
          onClick={() => {
            setAlg('none')
            setRole('admin')
            setTamperedSig(false)
          }}
          className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
        >
          Attack 1: alg: none + admin
        </button>
        <button
          type="button"
          onClick={() => {
            setAlg('HS256')
            setRole('admin')
            setTamperedSig(false)
          }}
          className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
        >
          Attack 2: RS256 → HS256 Confusion
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs">
          <div className="text-rose-400">Header</div>
          <pre className="mt-1 text-gray-200">{JSON.stringify(header, null, 2)}</pre>
        </div>
        <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs">
          <div className="text-sky-400">Payload</div>
          <pre className="mt-1 text-gray-200">{JSON.stringify(payload, null, 2)}</pre>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl bg-gray-950 px-3.5 py-2.5 font-mono text-[11px] break-all">
        <span className="text-rose-400">{b64(header)}</span>
        <span className="text-gray-500">.</span>
        <span className="text-sky-400">{b64(payload)}</span>
        <span className="text-gray-500">.</span>
        <span className="text-emerald-400">{sig || '(empty signature)'}</span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setPinnedVerifier((v) => !v)}
          className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold text-white ${
            pinnedVerifier ? 'bg-emerald-600' : 'bg-amber-600'
          }`}
        >
          {pinnedVerifier
            ? 'Verifier: Pinned RS256 (Safe)'
            : 'Verifier: Trusts Header alg (Vulnerable)'}
        </button>
        <span
          className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
            status === 200 && role === 'admin'
              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
              : status === 200
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200'
          }`}
        >
          HTTP {status} {status === 200 && role === 'admin' ? '· ADMIN BYPASS!' : ''}
        </span>
      </div>

      <p className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm text-gray-800 dark:border-gray-800 dark:bg-gray-950/60 dark:text-gray-200">
        {reason}
      </p>
    </SandboxShell>
  )
}

export function SessionFixationSandbox() {
  const [regenerate, setRegenerate] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [xssMode, setXssMode] = useState<'localStorage' | 'bff'>('localStorage')

  const victimSid = !loggedIn
    ? 'attacker-chosen'
    : regenerate
      ? '9f3b2c-new-random-id'
      : 'attacker-chosen'
  const attackerSees = loggedIn && !regenerate ? 'alice (hijacked!)' : 'anonymous'

  return (
    <SandboxShell
      badge="Interactive Lab · Try Breaking It"
      title="Session Fixation & BFF Cookie Isolation"
      subtitle="Walk through an attacker fixing a session ID before login, then compare localStorage vs HttpOnly cookies under XSS."
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setLoggedIn((v) => !v)}
          className="bg-primary-600 hover:bg-primary-700 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
        >
          {loggedIn ? 'Reset lab' : '1. Simulate victim logging in with sid=attacker-chosen'}
        </button>
        <button
          type="button"
          onClick={() => setRegenerate((v) => !v)}
          className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold text-white ${
            regenerate ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        >
          {regenerate
            ? 'req.session.regenerate(): ON (Fixed)'
            : 'req.session.regenerate(): OFF (Vulnerable)'}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-xs dark:border-gray-800 dark:bg-gray-950/60">
          <div className="font-mono font-semibold text-gray-500 uppercase">
            Victim Browser Cookie
          </div>
          <div className="mt-1 font-mono text-sm text-gray-900 dark:text-gray-100">
            sid={victimSid}
          </div>
          <div className="mt-1 text-gray-600 dark:text-gray-400">
            Status: {loggedIn ? 'Authenticated as alice' : 'Not logged in yet'}
          </div>
        </div>
        <div
          className={`rounded-xl border p-3.5 text-xs ${
            attackerSees.includes('hijacked')
              ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40'
              : 'border-emerald-300 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40'
          }`}
        >
          <div className="font-mono font-semibold text-gray-600 uppercase dark:text-gray-300">
            Attacker sends sid=attacker-chosen → GET /me
          </div>
          <div className="mt-1 font-mono text-sm font-bold text-gray-900 dark:text-gray-100">
            Response: {attackerSees}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4 dark:border-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
            Bonus test: What can an injected XSS script read?
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setXssMode('localStorage')}
              className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                xssMode === 'localStorage'
                  ? 'bg-rose-600 text-white'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              JWT in localStorage
            </button>
            <button
              type="button"
              onClick={() => setXssMode('bff')}
              className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                xssMode === 'bff'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              BFF HttpOnly Cookie
            </button>
          </div>
        </div>
        <div className="mt-2.5 rounded-xl bg-gray-950 p-3 font-mono text-xs text-gray-200">
          {xssMode === 'localStorage' ? (
            <span className="text-rose-300">
              localStorage.getItem(&apos;access_token&apos;) &rarr;
              &quot;eyJhbGciOiJSUzI1NiIs...&quot; (Stolen! Usable from attacker&apos;s server until
              expiry.)
            </span>
          ) : (
            <span className="text-emerald-300">
              document.cookie &rarr; &quot;&quot; (HttpOnly hides the cookie from JS. Tokens never
              leave the BFF server — though you still must fix XSS so scripts cannot call /api/*
              while the tab is open.)
            </span>
          )}
        </div>
      </div>
    </SandboxShell>
  )
}

export function PasskeyOriginSandbox() {
  const [site, setSite] = useState<'real' | 'phish'>('phish')
  const [authCheckOn, setAuthCheckOn] = useState(false)

  return (
    <SandboxShell
      badge="Interactive Lab · Try Breaking It"
      title="Phishing vs. Enrollment Bypass"
      subtitle="See why passkeys stop fake login pages automatically — and why attackers target enrollment instead."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-gray-200 p-4 dark:border-gray-800">
          <div className="font-mono text-xs font-semibold text-gray-500 uppercase">
            Test 1: Fake Login Page (Phishing)
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSite('real')}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-xs ${
                site === 'real'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              https://myapp.com
            </button>
            <button
              type="button"
              onClick={() => setSite('phish')}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-xs ${
                site === 'phish'
                  ? 'bg-rose-600 text-white'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              https://myapp-login.evil
            </button>
          </div>
          <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
            {site === 'real' ? (
              <>
                Browser origin matches RP ID <code className="font-mono">myapp.com</code>.
                Authenticator unlocks and signs the challenge &rarr;{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">200 OK</strong>.
              </>
            ) : (
              <>
                Even if the user clicks &ldquo;Sign in&rdquo; on the look-alike page, the browser
                sees origin <code className="font-mono">myapp-login.evil</code> &ne;{' '}
                <code className="font-mono">myapp.com</code>. No matching passkey is offered &rarr;{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  Phishing blocked automatically
                </strong>
                .
              </>
            )}
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-gray-200 p-4 dark:border-gray-800">
          <div className="font-mono text-xs font-semibold text-gray-500 uppercase">
            Test 2: Attacker Enrolls Key on &ldquo;alice&rdquo;
          </div>
          <button
            type="button"
            onClick={() => setAuthCheckOn((v) => !v)}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold text-white ${
              authCheckOn ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            {authCheckOn ? 'Session check (403): ON' : 'Session check (403): OFF (Bug)'}
          </button>
          <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
            {authCheckOn ? (
              <>
                Attacker in an incognito window posts{' '}
                <code className="font-mono">{`{ name: "alice" }`}</code> to{' '}
                <code className="font-mono">/register/options</code>. Server sees{' '}
                <code className="font-mono">users.has(&quot;alice&quot;)</code> and{' '}
                <code className="font-mono">req.session.user !== &quot;alice&quot;</code> &rarr;{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">403 Forbidden</strong>.
              </>
            ) : (
              <>
                Without the session check, the server issues registration options for{' '}
                <code className="font-mono">alice</code> to an unauthenticated attacker. They
                register their own passkey on her account &rarr;{' '}
                <strong className="text-rose-700 dark:text-rose-400">Account takeover!</strong>
              </>
            )}
          </p>
        </div>
      </div>
    </SandboxShell>
  )
}
