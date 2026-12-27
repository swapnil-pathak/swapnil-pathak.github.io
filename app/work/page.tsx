import { allWorks } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { components } from '@/components/MDXComponents'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Work & Experience',
  description:
    'Professional experience, cybersecurity publications, certifications, and education.',
})

const publications = [
  {
    title: 'ACSE-Eval: Can LLMs Threat Model Real-World Cloud Infrastructure?',
    venue: 'AutonomousCyber 2025 (co-located with ESORICS 2025) · Springer LNCS',
    date: 'Sep 2025',
    authors:
      'Sarthak Munshi, Swapnil Pathak, Sonam Ghatode, Thenuga Priyadarshini, Dhivya Chandramouleeswaran, Ashutosh Rana',
    summary:
      'Introduces a benchmark of 100 production-grade AWS architecture scenarios with AWS CDK IaC and expert threat models aligned to STRIDE, MITRE ATT&CK, and OWASP Top 10.',
    paperUrl: 'https://arxiv.org/abs/2505.11565',
    datasetUrl: 'https://huggingface.co/datasets/ACSE-Eval/ACSE-Eval',
  },
  {
    title: 'Computing Technique for Improving the Accuracy of Measurements of an Enclosed Space',
    venue: 'International Research Journal of Engineering and Technology (IRJET)',
    date: 'Apr 2017',
    authors: 'Swapnil Pathak, Pratik Kulkarni, Chaitanya Uttarwar',
    summary:
      'Ultrasonic sensor robot controlled via a hand-mounted accelerometer over RF to measure and map enclosed spaces onto a remote workstation.',
  },
]

const certifications = [
  {
    name: 'IDPro Member',
    issuer: 'IDPro®',
    date: 'Issued Aug 2021',
    url: 'https://www.credly.com/badges/06de96b3-1f0f-490a-abf0-751bebcffd4e',
  },
  {
    name: 'Splunk Fundamentals I & II',
    issuer: 'Splunk',
    date: 'Completed',
  },
  {
    name: 'Associate Student Member',
    issuer: 'Free Software Foundation',
    date: 'Jan 2019 — Present',
  },
]

const skillGroups = [
  {
    title: 'Automated Security & Static Analysis',
    items: [
      'Ontology-driven analysis',
      'Axiom-driven DAG rules',
      'AST-based code chunking',
      'DSL design & evaluators',
      'LLM security evaluators',
      'Automated FP reduction',
    ],
  },
  {
    title: 'Cloud & AppSec',
    items: [
      'AppSec architecture reviews',
      'AWS IAM security',
      'AI/ML security reviews',
      'Threat modeling',
      'Penetration testing',
    ],
  },
  {
    title: 'Systems & Offensive Foundations',
    items: [
      'Network & system security',
      'IoT security',
      'Malware analysis',
      'System hardening',
      'Applied cryptography',
      'CTF & exploit analysis',
    ],
  },
  {
    title: 'Leadership & Practice',
    items: [
      'Technical leadership',
      'Scalable service design',
      'Security automation',
      'Cross-team design reviews',
      'Technical documentation',
    ],
  },
]

function WorkCard({ item }: { item: (typeof allWorks)[number] }) {
  return (
    <article className="before:bg-primary-600 dark:before:bg-primary-400 relative pl-6 before:absolute before:top-2 before:left-0 before:h-2.5 before:w-2.5 before:rounded-full">
      <div className="rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-gray-700">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.role}</h3>
            <div className="text-primary-700 dark:text-primary-400 text-sm font-medium">
              {item.url ? (
                <Link href={item.url} className="hover:underline">
                  {item.company}
                </Link>
              ) : (
                item.company
              )}
              {item.location && (
                <span className="font-normal text-gray-500 dark:text-gray-400">
                  {' '}
                  · {item.location}
                </span>
              )}
            </div>
          </div>
          <span className="shrink-0 font-mono text-xs text-gray-500 dark:text-gray-400">
            {item.startDate} — {item.endDate}
          </span>
        </div>

        {item.summary && (
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {item.summary}
          </p>
        )}

        {item.body.raw.trim().length > 0 && (
          <div className="prose prose-sm dark:prose-invert mt-3 max-w-none text-gray-600 dark:text-gray-300">
            <MDXLayoutRenderer code={item.body.code} components={components} />
          </div>
        )}

        {item.skills && item.skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gray-100 pt-3 dark:border-gray-800">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function WorkPage() {
  const sorted = [...allWorks].sort((a, b) => a.order - b.order)
  const experience = sorted.filter((w) => w.category !== 'education')
  const education = sorted.filter((w) => w.category === 'education')

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="flex flex-col justify-between gap-4 pt-8 pb-8 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="text-3xl leading-9 font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl dark:text-gray-100">
            Work
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400">
            Experience, publications, certifications, and academic background.
          </p>
        </div>
        <a
          href="/static/docs/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors dark:text-gray-950"
        >
          Download CV (PDF) &darr;
        </a>
      </div>

      <div className="space-y-12 py-10">
        {experience.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Experience &amp; Research
            </h2>
            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[4.5px] before:w-px before:bg-gray-200 dark:before:bg-gray-800">
              {experience.map((item) => (
                <WorkCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Technical Skills
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900/60"
              >
                <h3 className="text-primary-700 dark:text-primary-400 font-mono text-xs font-semibold tracking-wider uppercase">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Publications
            </h2>
            <Link
              href="https://scholar.google.com/citations?user=AufXDDMAAAAJ"
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
            >
              Google Scholar &rarr;
            </Link>
          </div>
          <div className="space-y-4">
            {publications.map((pub) => (
              <article
                key={pub.title}
                className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900/60"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {pub.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-gray-500 dark:text-gray-400">
                    {pub.date}
                  </span>
                </div>
                <p className="text-primary-700 dark:text-primary-400 mt-1 text-xs font-medium">
                  {pub.venue}
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{pub.authors}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {pub.summary}
                </p>
                {(pub.paperUrl || pub.datasetUrl) && (
                  <div className="mt-4 flex flex-wrap gap-4 border-t border-gray-100 pt-3 text-sm font-medium dark:border-gray-800">
                    {pub.paperUrl && (
                      <Link
                        href={pub.paperUrl}
                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                      >
                        Read paper (arXiv) &rarr;
                      </Link>
                    )}
                    {pub.datasetUrl && (
                      <Link
                        href={pub.datasetUrl}
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                      >
                        Open-source dataset &rarr;
                      </Link>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {education.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Education
            </h2>
            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[4.5px] before:w-px before:bg-gray-200 dark:before:bg-gray-800">
              {education.map((item) => (
                <WorkCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Certifications &amp; Community
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900/60"
              >
                <div className="font-mono text-xs text-gray-500 dark:text-gray-400">
                  {cert.date}
                </div>
                <h3 className="mt-1 text-sm font-bold text-gray-900 dark:text-gray-100">
                  {cert.url ? (
                    <Link
                      href={cert.url}
                      className="hover:text-primary-600 dark:hover:text-primary-400"
                    >
                      {cert.name} &rarr;
                    </Link>
                  ) : (
                    cert.name
                  )}
                </h3>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
