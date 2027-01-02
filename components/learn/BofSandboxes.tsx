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

/* 00. Memory Bug & Mitigation Picker */
export function BofBugPickerSandbox() {
  const [topic, setTopic] = useState<'stack' | 'mitigations' | 'rop' | 'heap' | 'defense'>('stack')

  const map = {
    stack: {
      summary:
        'Learn how virtual memory, stack frames, and unbounded copies (strcpy/gets) spill past a buffer into neighboring variables and the saved return address.',
      href: '/tutorials/buffer-overflows/02-exploit-development-lifecycle',
      label: 'Jump to Session 1 (Memory) & Session 2 (Overflow Lifecycle)',
    },
    mitigations: {
      summary:
        'See how Stack Canaries, NX/DEP, ASLR, PIE, and RELRO were invented one by one to defeat classic stack memory corruption.',
      href: '/tutorials/buffer-overflows/03-compiler-os-mitigations',
      label: 'Jump to Session 3: Compiler & OS Mitigations',
    },
    rop: {
      summary:
        'Understand why non-executable stacks pushed attackers toward code reuse (ret2libc & ROP)—and how ASLR + Control-Flow Integrity (CFI/CET) fight back.',
      href: '/tutorials/buffer-overflows/04-code-reuse-rop-and-cfi',
      label: 'Jump to Session 4: Code Reuse, ROP & CFI',
    },
    heap: {
      summary:
        'Move beyond stack buffers to see how integer wraparound (count * size) creates tiny heap allocations, heap overflows, and use-after-free bugs.',
      href: '/tutorials/buffer-overflows/05-heap-and-integer-overflows',
      label: 'Jump to Session 5: Heap & Integer Overflows',
    },
    defense: {
      summary:
        'Catch memory bugs in CI before shipping using AddressSanitizer (ASan), fuzzing, safe C bounds patterns, and memory-safe languages like Rust.',
      href: '/tutorials/buffer-overflows/06-modern-defenses-asan-and-rust',
      label: 'Jump to Session 6: Modern Defenses (ASan & Rust)',
    },
  }[topic]

  return (
    <SandboxShell
      badge="Interactive Memory-Safety Map"
      title="Pick a memory-safety layer to jump right in"
      subtitle="Memory safety is a 40-year chess match between unsafe C buffers, compiler/OS mitigations, and modern memory-safe engineering."
    >
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['stack', '1. Stack & Overflows'],
            ['mitigations', '2. Canaries / NX / ASLR'],
            ['rop', '3. Code Reuse & CFI'],
            ['heap', '4. Heap & Integer Bugs'],
            ['defense', '5. ASan, Fuzzing & Rust'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTopic(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              topic === id
                ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-gray-200 bg-gray-50/90 p-4 text-sm dark:border-gray-800 dark:bg-gray-950/70">
        <p className="text-gray-800 dark:text-gray-200">{map.summary}</p>
        <a
          href={map.href}
          className="text-primary-700 dark:text-primary-400 mt-2 inline-block font-mono text-xs font-semibold underline underline-offset-2"
        >
          {map.label} &rarr;
        </a>
      </div>
    </SandboxShell>
  )
}

/* 01. Process Memory Layout Inspector */
export function BofStackLayoutSandbox() {
  const [region, setRegion] = useState<'stack' | 'heap' | 'bss' | 'text'>('stack')

  const regions = {
    stack: {
      addr: 'High addresses (0x7fff... -> grows DOWNWARD)',
      perms: 'RW (Read + Write, NOT Executable when NX is on)',
      holds:
        'Function local variables (char buf[16]), saved frame pointer (RBP), and saved return address (RIP).',
      risk: 'Because local buffers sit right next to the saved return address, writing past a buffer can overwrite control flow!',
    },
    heap: {
      addr: 'Middle addresses (grows UPWARD via malloc / brk)',
      perms: 'RW (Read + Write, NOT Executable)',
      holds:
        'Dynamically sized objects allocated at runtime (malloc, new) plus allocator chunk metadata.',
      risk: 'Heap overflows and use-after-free bugs corrupt neighboring objects or allocator pointers.',
    },
    bss: {
      addr: 'Low-middle addresses (fixed offset from binary base)',
      perms: 'RW (Read + Write)',
      holds: 'Global and static variables (initialized in .data, zero-initialized in .bss).',
      risk: 'Global buffer overflows can overwrite neighboring global flags or function pointers.',
    },
    text: {
      addr: 'Lowest addresses (randomized when PIE is enabled)',
      perms: 'RX (Read + Execute, NOT Writable)',
      holds: 'Compiled machine instructions of your program.',
      risk: 'Code itself cannot be overwritten (W^X), which is why attackers reuse existing instructions (ROP) when NX is enabled.',
    },
  }[region]

  return (
    <SandboxShell
      badge="Interactive Virtual Memory Explorer"
      title="Click any memory segment of a running Linux process"
      subtitle="Every running program gets its own virtual address space split into four main segments with different permissions."
    >
      <div className="grid gap-2 sm:grid-cols-4">
        {(
          [
            ['stack', 'Stack (High Addr)'],
            ['heap', 'Heap (malloc)'],
            ['bss', '.data / .bss (Globals)'],
            ['text', '.text (Code)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setRegion(id)}
            className={`rounded-xl border px-3 py-2 text-left font-mono text-xs font-semibold ${
              region === id
                ? 'border-indigo-500 bg-indigo-50 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-100'
                : 'border-gray-200 bg-gray-50 text-gray-700 dark:border-gray-800 dark:bg-gray-950/50 dark:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 rounded-xl bg-gray-950 p-4 font-mono text-xs text-gray-200">
        <div>
          <span className="text-sky-300">Location:</span> {regions.addr}
        </div>
        <div>
          <span className="text-emerald-300">Permissions:</span> {regions.perms}
        </div>
        <div>
          <span className="text-amber-300">Stores:</span> {regions.holds}
        </div>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <strong>Security significance: </strong>
        {regions.risk}
      </p>
    </SandboxShell>
  )
}

/* 02. Stack Buffer Overflow Byte Stepper */
export function BofOverflowStepperSandbox() {
  const [inputLen, setInputLen] = useState(12)
  const [boundsChecked, setBoundsChecked] = useState(false)

  const written = boundsChecked ? Math.min(15, inputLen) : inputLen
  const bufBytes = Math.min(16, written)
  const adminOverwritten = written > 16
  const rbpOverwritten = written > 24
  const ripOverwritten = written > 32

  return (
    <SandboxShell
      badge="Interactive Stack Frame Stepper"
      title="Slide the input length to watch bytes spill across a stack frame"
      subtitle="See what happens when a 16-byte buffer receives unbounded input with strcpy() vs. a bounds-checked copy."
    >
      <div className="space-y-2">
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
          User input length: <strong className="font-mono">{inputLen} bytes</strong> (buffer holds
          16 bytes)
          <input
            type="range"
            min={4}
            max={40}
            value={inputLen}
            onChange={(e) => setInputLen(Number(e.target.value))}
            className="mt-1.5 w-full"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-800 dark:text-gray-200">
          <input
            type="checkbox"
            checked={boundsChecked}
            onChange={(e) => setBoundsChecked(e.target.checked)}
          />
          Use bounds-checked copy (<code>snprintf(buf, sizeof(buf), &quot;%s&quot;, input)</code>)
        </label>
      </div>

      <div className="grid gap-2 font-mono text-xs sm:grid-cols-4">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">
          <div className="text-[10px] uppercase opacity-70">Bytes 0..15</div>
          <div className="font-bold">char buf[16]</div>
          <div className="mt-1">{bufBytes} / 16 filled</div>
        </div>
        <div
          className={`rounded-xl border p-3 ${
            adminOverwritten
              ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-100'
              : 'border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-70">Bytes 16..23</div>
          <div className="font-bold">int is_admin</div>
          <div className="mt-1">{adminOverwritten ? 'CORRUPTED (!= 0)' : '0 (intact)'}</div>
        </div>
        <div
          className={`rounded-xl border p-3 ${
            rbpOverwritten
              ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-100'
              : 'border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-70">Bytes 24..31</div>
          <div className="font-bold">Saved RBP</div>
          <div className="mt-1">{rbpOverwritten ? 'OVERWRITTEN' : 'Intact'}</div>
        </div>
        <div
          className={`rounded-xl border p-3 ${
            ripOverwritten
              ? 'border-rose-500 bg-rose-100 text-rose-950 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-100'
              : 'border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-70">Bytes 32..39</div>
          <div className="font-bold">Saved RIP</div>
          <div className="mt-1">{ripOverwritten ? 'CONTROL HIJACKED!' : 'Caller addr'}</div>
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          adminOverwritten
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        {ripOverwritten
          ? 'Saved Return Address (RIP) overwritten! When the function executes ret, the CPU jumps wherever those bytes point.'
          : rbpOverwritten
            ? 'Saved frame pointer (RBP) corrupted—stack unwinding breaks and RIP is next.'
            : adminOverwritten
              ? 'Adjacent local variable (is_admin) flipped to non-zero without touching the return address!'
              : 'Safe! Input stayed cleanly inside the 16-byte buffer.'}
      </div>
    </SandboxShell>
  )
}

/* 03. Compiler & OS Mitigations Sandbox */
export function BofMitigationsSandbox() {
  const [canary, setCanary] = useState(false)
  const [nx, setNx] = useState(false)
  const [aslrPie, setAslrPie] = useState(false)

  return (
    <SandboxShell
      badge="Interactive Binary Mitigation Lab"
      title="Turn on Stack Canaries, NX/DEP, and ASLR + PIE to see what each one blocks"
      subtitle="Modern compilers and operating systems stack multiple defenses so a single overflow cannot trivially hijack execution."
    >
      <div className="space-y-2 text-xs text-gray-800 dark:text-gray-200">
        <label className="flex items-center gap-2 font-medium">
          <input type="checkbox" checked={canary} onChange={(e) => setCanary(e.target.checked)} />
          Stack Canary (<code>-fstack-protector-strong</code>) — secret random guard before saved
          RIP
        </label>
        <label className="flex items-center gap-2 font-medium">
          <input type="checkbox" checked={nx} onChange={(e) => setNx(e.target.checked)} />
          NX / DEP (<code>GNU_STACK RW</code>) — stack &amp; heap memory cannot execute instructions
        </label>
        <label className="flex items-center gap-2 font-medium">
          <input type="checkbox" checked={aslrPie} onChange={(e) => setAslrPie(e.target.checked)} />
          ASLR + PIE (<code>-fPIE -pie</code>) — randomize stack, libc, and binary code addresses
          every run
        </label>
      </div>

      <div className="space-y-1.5 rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-gray-200">
        <div className={canary ? 'text-emerald-300' : 'text-rose-400'}>
          1. Overwrite saved RIP sequentially:{' '}
          {canary ? 'ABORTED (*** stack smashing detected ***)' : 'SUCCEEDS silently'}
        </div>
        <div className={nx ? 'text-emerald-300' : 'text-rose-400'}>
          2. Jump to injected instructions on stack:{' '}
          {nx ? 'SIGSEGV (CPU refuses to execute RW page)' : 'EXECUTES directly!'}
        </div>
        <div className={aslrPie ? 'text-emerald-300' : 'text-amber-300'}>
          3. Hardcode fixed libc / code address:{' '}
          {aslrPie ? 'FAILS (addresses shift randomly every run)' : 'WORKS deterministically'}
        </div>
      </div>
    </SandboxShell>
  )
}

/* 04. Code Reuse (ROP) & CFI Sandbox */
export function BofRopCfiSandbox() {
  const [aslr, setAslr] = useState(false)
  const [cfi, setCfi] = useState(false)

  const defended = aslr && cfi

  return (
    <SandboxShell
      badge="Interactive Code-Reuse & CFI Explorer"
      title="See why NX led to Return-Oriented Programming (ROP)—and how ASLR + CFI stop it"
      subtitle="When attackers cannot execute new code on the stack, they chain tiny existing instruction snippets ('gadgets') ending in ret."
    >
      <div className="flex flex-wrap gap-4 text-xs text-gray-800 dark:text-gray-200">
        <label className="inline-flex items-center gap-2 font-medium">
          <input type="checkbox" checked={aslr} onChange={(e) => setAslr(e.target.checked)} />
          Enforce ASLR + PIE (no info leak of base addresses)
        </label>
        <label className="inline-flex items-center gap-2 font-medium">
          <input type="checkbox" checked={cfi} onChange={(e) => setCfi(e.target.checked)} />
          Enable hardware Control-Flow Integrity / Shadow Stack (Intel CET / ARM PAC)
        </label>
      </div>

      <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-sky-300">
        <div>NX/DEP is ON -&gt; Stack is non-executable</div>
        <div className="mt-1 text-amber-300">
          ROP attempt: chain existing [pop rdi; ret] -&gt; [&quot;/bin/sh&quot;] -&gt; [system()]
        </div>
        <div className={defended ? 'mt-1 text-emerald-300' : 'mt-1 text-rose-400'}>
          Outcome:{' '}
          {cfi
            ? 'BLOCKED by Shadow Stack / CFI (return address does not match hardware call stack!)'
            : aslr
              ? 'BLOCKED unless attacker also finds a separate memory-disclosure (info leak) bug'
              : 'SUCCEEDS without ever executing code on the stack!'}
        </div>
      </div>
    </SandboxShell>
  )
}

/* 05. Integer Wraparound & Heap Overflow Sandbox */
export function BofHeapIntSandbox() {
  const [count, setCount] = useState(16385)
  const [checkedMath, setCheckedMath] = useState(false)

  const itemSize = 4
  const trueBytes = count * itemSize
  const wrapped16 = trueBytes % 65536
  const wrapped = !checkedMath && wrapped16 < trueBytes

  return (
    <SandboxShell
      badge="Interactive Integer Wraparound Lab"
      title="Trigger a 16-bit integer overflow before malloc()"
      subtitle="Watch what happens when count * 4 wraps past 65,535 bytes: malloc allocates a tiny heap chunk, then the loop writes 65,540 bytes into it!"
    >
      <div className="space-y-2">
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
          Item count (4 bytes each): <strong className="font-mono">{count}</strong>
          <input
            type="range"
            min={100}
            max={17000}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="mt-1.5 w-full"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-800 dark:text-gray-200">
          <input
            type="checkbox"
            checked={checkedMath}
            onChange={(e) => setCheckedMath(e.target.checked)}
          />
          Use overflow-checked multiplication (<code>__builtin_mul_overflow</code> /{' '}
          <code>calloc</code>)
        </label>
      </div>

      <div className="rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-gray-200">
        <div>Requested total bytes: {trueBytes.toLocaleString()} bytes</div>
        <div className={wrapped ? 'text-rose-400' : 'text-emerald-300'}>
          uint16_t alloc_size ={' '}
          {checkedMath ? 'REJECTED (overflow detected!)' : `${wrapped16} bytes`}
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          wrapped
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
        }`}
      >
        {wrapped
          ? `Heap overflow triggered! malloc() only reserved ${wrapped16} bytes, but the copy loop still writes all ${trueBytes.toLocaleString()} bytes across neighboring heap chunks.`
          : checkedMath
            ? 'Blocked safely before malloc()! Checked arithmetic caught the wraparound and rejected the allocation.'
            : 'No wraparound yet—slide count above 16,383 to cross the 65,536-byte 16-bit boundary!'}
      </div>
    </SandboxShell>
  )
}

/* 06. Modern Memory Defense Selector Sandbox */
export function BofModernDefenseSandbox() {
  const [layer, setLayer] = useState<'asan' | 'fuzz' | 'rust'>('asan')

  const detail = {
    asan: {
      tool: 'gcc / clang -fsanitize=address,undefined -g',
      when: 'Legacy C/C++ codebases during unit tests and CI builds',
      impact:
        'Surrounds every stack and heap buffer with poisoned "redzones" so a 1-byte overflow crashes immediately with the exact file and line number.',
    },
    fuzz: {
      tool: 'libFuzzer / AFL++ paired with AddressSanitizer',
      when: 'Parsers handling untrusted network packets, images, PDFs, or archives',
      impact:
        'Feeds millions of mutated inputs per minute to uncover edge-case overflows, integer wraps, and crashes humans never think to test.',
    },
    rust: {
      tool: 'Rust (or Go / Java / Swift) for new network-facing & parser components',
      when: 'New services or gradually replacing high-risk C/C++ parsing modules',
      impact:
        'Enforces bounds checks and ownership at compile/runtime—eliminating entire classes of stack overflows, heap overflows, and use-after-free bugs by design.',
    },
  }[layer]

  return (
    <SandboxShell
      badge="Interactive Defense-in-Depth Selector"
      title="Compare modern engineering defenses against memory corruption"
      subtitle="Runtime mitigations slow attackers down; sanitizers, fuzzing, and memory-safe languages eliminate the bugs before shipping."
    >
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['asan', '1. AddressSanitizer (ASan)'],
            ['fuzz', '2. Coverage-Guided Fuzzing'],
            ['rust', '3. Memory-Safe Languages (Rust)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setLayer(id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              layer === id
                ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 rounded-xl bg-gray-950 p-3.5 font-mono text-xs text-gray-200">
        <div className="text-emerald-300">Tool / Flag: {detail.tool}</div>
        <div className="text-sky-300">Best fit: {detail.when}</div>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300">{detail.impact}</p>
    </SandboxShell>
  )
}
