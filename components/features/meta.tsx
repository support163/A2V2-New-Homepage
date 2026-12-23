import type { Metadata } from 'next'
import type { Faq } from './FeaturePage'

type PageInfo = { path: string; name: string; title: string; description: string }

const BASE = 'https://www.a2v2.ai'
const IMAGE = `${BASE}/images/og-healthcare.png`

export function featureMetadata({ path, title, description }: PageInfo): Metadata {
  const url = `${BASE}${path}`
  return {
    // Absolute, so the layout template does not append the brand a second time.
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'A2V2.ai',
      images: [{ url: IMAGE, width: 1200, height: 630, alt: title }],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: [IMAGE] },
  }
}

export function FeatureJsonLd({ path, name, title, description, faqs }: PageInfo & { faqs: Faq[] }) {
  const url = `${BASE}${path}`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: title, description, isPartOf: { '@id': `${BASE}/#website` } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
