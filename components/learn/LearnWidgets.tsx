'use client'

import { ReactNode, useEffect, useState } from 'react'

interface EvolutionBridgeProps {
  previous: string
  current: string
  next: string
  securityGap: string
  devReality: string
  whatChanges: string
  stillOpen: string
}

export function EvolutionBridge({
  previous,
  current,
  next,
  securityGap,
  devReality,
  whatChanges,
  stillOpen,
}: EvolutionBridgeProps) {
  return (
    <section className="not-prose my-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900/70">
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="rounded-md bg-gray-100 px-2.5 py-1 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          {previous}
        </span>
        <span className="text-gray-400" aria-hidden="true">
          &rarr;
        </span>
        <span className="bg-primary-600 dark:bg-primary-500 rounded-md px-2.5 py-1 font-semibold text-white dark:text-gray-950">
          {current}
        </span>
        <span className="text-gray-400" aria-hidden="true">
          &rarr;
        </span>
        <span className="rounded-md border border-dashed border-gray-300 px-2.5 py-1 text-gray-500 dark:border-gray-700 dark:text-gray-400">
          {next}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/25">
          <div className="font-mono text-[11px] font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-300">
            Security gap in {previous}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-800 dark:text-gray-200">
            {securityGap}
          </p>
        </div>
        <div className="rounded-xl border border-sky-200/70 bg-sky-50/40 p-4 dark:border-sky-900/50 dark:bg-sky-950/25">
          <div className="font-mono text-[11px] font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
            Developer friction in {previous}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-800 dark:text-gray-200">
            {devReality}
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-2 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed dark:bg-gray-950/60">
        <p className="text-gray-800 dark:text-gray-200">
          <strong className="text-gray-950 dark:text-white">Why {current} was invented: </strong>
          {whatChanges}
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          <strong className="text-gray-800 dark:text-gray-200">What it still leaves open: </strong>
          {stillOpen}
        </p>
      </div>
    </section>
  )
}

interface PlainEnglishExplainerProps {
  title?: string
  analogy: string
  takeaway: string
  children?: ReactNode
}

export function PlainEnglishExplainer({
  title = 'Explain it simply',
  analogy,
  takeaway,
  children,
}: PlainEnglishExplainerProps) {
  return (
    <section className="not-prose my-7 rounded-2xl border border-teal-200/80 bg-teal-50/50 p-5 sm:p-6 dark:border-teal-900/70 dark:bg-teal-950/25">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-300">
        <span className="inline-block h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <p className="mt-3 text-base leading-relaxed text-gray-800 dark:text-gray-200">{analogy}</p>
      {children && (
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {children}
        </div>
      )}
      <div className="mt-4 rounded-xl border border-teal-200/70 bg-white/80 px-4 py-3 text-sm text-gray-800 dark:border-teal-900/60 dark:bg-gray-900/70 dark:text-gray-200">
        <span className="font-semibold text-teal-800 dark:text-teal-300">
          The one-line mental model:{' '}
        </span>
        {takeaway}
      </div>
    </section>
  )
}

export interface FlowStepItem {
  title: string
  from: string
  to: string
  payload: string
  detail: string
  attackNote?: string
}

interface FlowExplorerProps {
  title?: string
  steps: FlowStepItem[]
}

export function FlowExplorer({
  title = 'Walk through the flow step by step',
  steps,
}: FlowExplorerProps) {
  const [active, setActive] = useState(0)
  const [showAttack, setShowAttack] = useState(false)
  const current = steps[active] ?? steps[0]

  const goTo = (index: number) => {
    setActive(index)
    setShowAttack(false)
  }

  return (
    <section className="not-prose my-7 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900/70">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
        <div>
          <div className="text-primary-700 dark:text-primary-400 font-mono text-[11px] font-semibold tracking-wider uppercase">
            Interactive Walkthrough
          </div>
          <h3 className="mt-0.5 text-base font-bold text-gray-900 dark:text-gray-100">{title}</h3>
        </div>
        <span className="rounded-full bg-gray-100 px-2.5 py-1 font-mono text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
          Step {active + 1} / {steps.length}
        </span>
      </div>

      {/* Step selector pills */}
      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={title}>
        {steps.map((step, idx) => {
          const selected = idx === active
          return (
            <button
              key={step.title}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => goTo(idx)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                selected
                  ? 'bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-950'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              <span className="font-mono opacity-75">{idx + 1}.</span> {step.title}
            </button>
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
        <div
          className="bg-primary-600 dark:bg-primary-400 h-full rounded-full transition-all duration-300"
          style={{ width: `${((active + 1) / steps.length) * 100}%` }}
        />
      </div>

      {/* Active step visual actor-hop diagram + detail */}
      {current && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 items-center gap-3 rounded-xl border border-gray-200/80 bg-gray-50/80 p-4 sm:grid-cols-[1fr_auto_1fr] dark:border-gray-800 dark:bg-gray-950/60">
            <div className="rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-center shadow-2xs dark:border-gray-700 dark:bg-gray-900">
              <div className="font-mono text-[10px] tracking-wider text-gray-400 uppercase">
                Sender
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold text-gray-900 dark:text-gray-100">
                {current.from}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center px-2">
              <span className="text-primary-700 dark:text-primary-400 font-mono text-[10px] font-semibold uppercase">
                Hop {active + 1}
              </span>
              <div className="mt-1 flex items-center gap-1">
                <span className="bg-primary-500/60 hidden h-0.5 w-10 sm:block" />
                <span className="bg-primary-600 dark:bg-primary-500 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:text-gray-950">
                  &rarr;
                </span>
              </div>
            </div>

            <div className="border-primary-300 bg-primary-50/50 dark:border-primary-800 dark:bg-primary-950/40 rounded-lg border px-3.5 py-2.5 text-center shadow-2xs">
              <div className="text-primary-700 dark:text-primary-400 font-mono text-[10px] tracking-wider uppercase">
                Receiver
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold text-gray-900 dark:text-gray-100">
                {current.to}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-950 px-4 py-3 font-mono text-xs leading-relaxed text-emerald-300 dark:border-gray-700">
            {current.payload}
          </div>

          <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {current.detail}
          </p>

          {current.attackNote && (
            <div>
              <button
                type="button"
                onClick={() => setShowAttack((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/80 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-950/80"
              >
                <span>
                  {showAttack ? 'Hide security angle' : 'What if an attacker interferes here?'}
                </span>
              </button>
              {showAttack && (
                <p className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
                  {current.attackNote}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Prev / Next controls */}
      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
        <button
          type="button"
          onClick={() => goTo(Math.max(0, active - 1))}
          disabled={active === 0}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          &larr; Previous
        </button>
        <button
          type="button"
          onClick={() => goTo(Math.min(steps.length - 1, active + 1))}
          disabled={active === steps.length - 1}
          className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 rounded-lg px-3.5 py-1.5 text-xs font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-950"
        >
          Next step &rarr;
        </button>
      </div>
    </section>
  )
}

interface SystemDesignCardProps {
  title?: string
  statefulness: string
  latency: string
  bestFit: string
  metricLabels?: [string, string, string]
  useWhen: string[]
  avoidWhen: string[]
  scalingNote: string
  noteLabel?: string
}

export function SystemDesignCard({
  title = 'System design: when to reach for this',
  statefulness,
  latency,
  bestFit,
  metricLabels = ['Statefulness', 'Request Latency', 'Sweet Spot'],
  useWhen,
  avoidWhen,
  scalingNote,
  noteLabel = 'Ops & scale note',
}: SystemDesignCardProps) {
  return (
    <section className="not-prose my-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-gray-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4 dark:border-gray-800">
        <div>
          <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            System Design &amp; Security Fit
          </div>
          <h3 className="mt-0.5 text-base font-bold text-gray-900 dark:text-gray-100">{title}</h3>
        </div>
      </div>

      {/* Visual tradeoff strip */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {[
          [metricLabels[0], statefulness],
          [metricLabels[1], latency],
          [metricLabels[2], bestFit],
        ].map(([label, val]) => (
          <div
            key={label}
            className="rounded-xl border border-gray-200/80 bg-gray-50/80 px-3.5 py-2.5 dark:border-gray-800 dark:bg-gray-950/60"
          >
            <div className="font-mono text-[10px] tracking-wider text-gray-500 uppercase dark:text-gray-400">
              {label}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-gray-900 dark:text-gray-100">
              {val}
            </div>
          </div>
        ))}
      </div>

      {/* Use when vs Avoid when */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="font-mono text-[11px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">
            Use it when
          </div>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-800 dark:text-gray-200">
            {useWhen.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-0.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  +
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
          <div className="font-mono text-[11px] font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-300">
            Avoid or rethink when
          </div>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-800 dark:text-gray-200">
            {avoidWhen.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-0.5 font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                  &minus;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-gray-700 dark:border-slate-800 dark:bg-gray-950/70 dark:text-gray-300">
        <strong className="text-gray-900 dark:text-gray-100">{noteLabel}: </strong>
        {scalingNote}
      </div>
    </section>
  )
}

interface LabStepProps {
  id: string
  step: number
  title: string
  why: string
  expect?: string
  children: ReactNode
}

export function LabStep({ id, step, title, why, expect, children }: LabStepProps) {
  const storageKey = `lwm-step:${id}`
  const [done, setDone] = useState(false)
  const [showExpect, setShowExpect] = useState(false)

  useEffect(() => {
    try {
      if (window.localStorage.getItem(storageKey) === '1') {
        setDone(true)
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey])

  const toggleDone = () => {
    const next = !done
    setDone(next)
    try {
      window.localStorage.setItem(storageKey, next ? '1' : '0')
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div
      className={`my-6 rounded-2xl border p-5 transition-colors ${
        done
          ? 'border-emerald-300/80 bg-emerald-50/30 dark:border-emerald-900/70 dark:bg-emerald-950/15'
          : 'border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900/50'
      }`}
    >
      <div className="not-prose flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
              done
                ? 'bg-emerald-600 text-white'
                : 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'
            }`}
          >
            {done ? '✓' : step}
          </span>
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                What this does:{' '}
              </span>
              {why}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleDone}
          aria-pressed={done}
          className={`shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
            done
              ? 'border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
              : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          {done ? 'Done ✓' : 'Mark done'}
        </button>
      </div>

      <div className="mt-4">{children}</div>

      {expect && (
        <div className="not-prose mt-3 border-t border-gray-100 pt-3 dark:border-gray-800">
          <button
            type="button"
            onClick={() => setShowExpect((prev) => !prev)}
            className="text-primary-700 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300 font-mono text-xs font-medium"
          >
            {showExpect ? '▾ Hide expected output' : '▸ What you should see'}
          </button>
          {showExpect && (
            <p className="mt-2 rounded-xl bg-gray-50 px-3.5 py-2.5 text-sm leading-relaxed text-gray-700 dark:bg-gray-950/70 dark:text-gray-300">
              {expect}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

interface SpotTheBugProps {
  title?: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export function SpotTheBug({
  title = 'Quick check before we move on',
  question,
  options,
  correctIndex,
  explanation,
}: SpotTheBugProps) {
  const [picked, setPicked] = useState<number | null>(null)
  const answered = picked !== null
  const isCorrect = picked === correctIndex

  return (
    <section className="not-prose my-8 rounded-2xl border border-gray-200 bg-gray-50/80 p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900/60">
      <div className="text-primary-700 dark:text-primary-400 font-mono text-[11px] font-semibold tracking-wider uppercase">
        {title}
      </div>
      <p className="mt-2 text-base font-semibold text-gray-900 dark:text-gray-100">{question}</p>

      <div className="mt-4 space-y-2">
        {options.map((option, idx) => {
          const isThis = picked === idx
          const isRight = idx === correctIndex
          let btnClass =
            'border-gray-200 bg-white text-gray-800 hover:border-primary-400 dark:border-gray-700 dark:bg-gray-950/70 dark:text-gray-200 dark:hover:border-primary-500'
          if (answered) {
            if (isRight) {
              btnClass =
                'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100'
            } else if (isThis) {
              btnClass =
                'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100'
            } else {
              btnClass =
                'border-gray-200 bg-white/60 text-gray-500 dark:border-gray-800 dark:bg-gray-950/40 dark:text-gray-500'
            }
          }

          return (
            <button
              key={option}
              type="button"
              onClick={() => setPicked(idx)}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${btnClass}`}
            >
              <span className="mt-0.5 font-mono text-xs font-bold opacity-70">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span>{option}</span>
            </button>
          )
        })}
      </div>

      {answered && (
        <div
          className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100'
          }`}
        >
          <span className="font-semibold">{isCorrect ? 'Spot on. ' : 'Not quite — '}</span>
          {explanation}
        </div>
      )}
    </section>
  )
}
