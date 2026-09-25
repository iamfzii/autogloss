import Link from 'next/link'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import { FaCheckCircle, FaWhatsapp } from '@/lib/icons'

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })

// Answer-first content template. Everything renders server-side as plain HTML so Google,
// AI Overviews and LLM crawlers (GPTBot, ClaudeBot, PerplexityBot...) can read and quote it.

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }

export interface GuideSection {
  heading: string
  blocks: GuideBlock[]
}

export interface GuideFaq {
  q: string
  a: string
}

export interface GuidePageProps {
  path: string // e.g. '/car-detailing-price-lahore/'
  eyebrow: string
  title: string
  quickAnswer: string
  keyFacts: string[]
  updated: string // human readable, e.g. 'September 2026'
  sections: GuideSection[]
  faqs: GuideFaq[]
  whatsappText: string
  related: { href: string; label: string }[]
  extraSchema?: Record<string, unknown>[]
}

const SITE = 'https://autogloss.pk'

export default function GuidePage(props: GuidePageProps) {
  const url = `${SITE}${props.path}`
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: props.title,
      description: props.quickAnswer,
      inLanguage: 'en-PK',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#business` },
      dateModified: new Date().toISOString().slice(0, 10),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: props.eyebrow, item: url },
      ],
    },
    ...(props.extraSchema ?? []),
  ]

  const waHref = `https://wa.me/923211193183?text=${encodeURIComponent(props.whatsappText)}`

  return (
    <div className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <Navbar forceScrolled={true} />

      <article className="pt-32 pb-16">
        <div className="container-apple max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-700">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">{props.eyebrow}</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">{props.title}</h1>
          <p className="text-sm text-gray-500 mt-3">
            By AutoGloss Car Detailing, Lahore · Updated {props.updated}
          </p>

          {/* Quick answer: the paragraph AI answers and featured snippets lift */}
          <section aria-label="Quick answer" className="mt-8 rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 md:p-8">
            <h2 className="text-lg font-bold text-primary-900 mb-2">Quick answer</h2>
            <p className="text-lg text-gray-800 leading-relaxed">{props.quickAnswer}</p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {props.keyFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2 text-gray-800">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>

          {props.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                {section.blocks.map((block, i) => {
                  if (block.type === 'p') return <p key={i}>{block.text}</p>
                  if (block.type === 'ul')
                    return (
                      <ul key={i} className="list-disc pl-6 space-y-2">
                        {block.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )
                  return (
                    <div key={i} className="overflow-x-auto rounded-xl border border-gray-200">
                      <table className="w-full text-left text-base">
                        <thead className="bg-gray-50">
                          <tr>
                            {block.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-bold text-gray-900">{h}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, r) => (
                            <tr key={r} className="border-t border-gray-200">
                              {row.map((cell, c) => (
                                c === 0
                                  ? <th key={c} scope="row" className="px-4 py-3 font-semibold text-gray-900">{cell}</th>
                                  : <td key={c} className="px-4 py-3">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}

          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
            <div className="space-y-3">
              {props.faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-gray-200 p-5 open:bg-gray-50" open>
                  <summary className="cursor-pointer font-semibold text-gray-900 text-lg">{f.q}</summary>
                  <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-2xl bg-gradient-to-br from-primary-700 to-primary-900 p-8 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Book at your doorstep anywhere in Lahore</h2>
            <p className="text-primary-100 mb-6">Pay after the service · Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA59] text-white px-8 py-4 rounded-xl font-bold">
                <FaWhatsapp className="text-xl" /> Book on WhatsApp
              </a>
              <a href="tel:+923211193183" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold">
                Call 0321-1193183
              </a>
            </div>
          </section>

          <nav aria-label="Related pages" className="mt-12">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Related</h2>
            <ul className="flex flex-wrap gap-3">
              {props.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-block rounded-full border-2 border-primary-200 px-4 py-2 text-primary-800 font-semibold hover:border-primary-500">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>

      <Footer />
    </div>
  )
}
