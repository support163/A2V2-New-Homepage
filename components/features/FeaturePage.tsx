import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import TestHomepage2Footer from '@/components/TestHomepage2Footer'
import TestHomepage2SecuritySection from '@/components/TestHomepage2SecuritySection'
import Reveal from '@/components/website1/Reveal'
import { FinalCta } from '@/components/website1/Sections2'
import { PrimaryButton, GhostButton, SectionHeading, Subtext, HELV, INTER, INK, MUTED } from '@/components/website1/ui'

const CONTAINER = 'mx-auto max-w-[1400px] px-6 md:px-8'

export type Faq = { question: string; answer: string }
export type FeatureSection = { title: string; text: string; mock: ReactNode }
export type RelatedLink = { href: string; title: string; text: string }

type HeroProps = {
  title: string
  subtitle: string
  heroMock: ReactNode
  /** Text and image side by side, instead of the image below the text. */
  splitHero?: boolean
}

export function FeatureHero({ title, subtitle, heroMock, splitHero = false }: HeroProps) {
  return (
    <>
      {splitHero ? (
        <section>
          <div className={`${CONTAINER} pt-32 md:pt-40 pb-16 md:pb-24`}>
            <div className="grid grid-cols-1 md:grid-cols-[42fr_58fr] items-center gap-12 md:gap-16">
              <div>
                <h1 className="font-normal tracking-tight leading-[1.05] text-4xl md:text-5xl lg:text-6xl" style={{ color: INK }}>
                  {title}
                </h1>
                <p className="mt-6 leading-relaxed" style={{ fontSize: 16, fontWeight: 500, color: MUTED, fontFamily: INTER, letterSpacing: '-0.3px', maxWidth: 560 }}>
                  {subtitle}
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                  <PrimaryButton>Book a Demo</PrimaryButton>
                  <GhostButton external>Get Started</GhostButton>
                </div>
              </div>
              <div className="min-w-0">{heroMock}</div>
            </div>
          </div>
        </section>
      ) : (
      <section>
        <div className={`${CONTAINER} pt-32 md:pt-40 pb-16 md:pb-24`}>
          <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-6 md:gap-16">
            <h1 className="font-normal tracking-tight leading-[1.05] text-4xl md:text-6xl" style={{ color: INK }}>
              {title}
            </h1>
            <div className="md:pt-2 md:pl-16">
              <p className="leading-relaxed" style={{ fontSize: 16, fontWeight: 500, color: MUTED, fontFamily: INTER, letterSpacing: '-0.3px', maxWidth: 560 }}>
                {subtitle}
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <PrimaryButton>Book a Demo</PrimaryButton>
                <GhostButton external>Get Started</GhostButton>
              </div>
            </div>
          </div>
          <div className="mt-14">{heroMock}</div>
        </div>
      </section>
      )}
    </>
  )
}

/** Everything under the feature sections: links, security, FAQ, CTA, footer. */
export function FeatureTail({ related, faqs }: { related: RelatedLink[]; faqs: Faq[] }) {
  return (
    <>
      <section>
        <div className={`${CONTAINER} py-16 md:py-24`}>
          <div className="grid grid-cols-1 md:grid-cols-2 border-y border-black/[0.08]">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group py-8 md:px-8 md:first:pl-0 border-b md:border-b-0 md:border-r border-black/[0.08] last:border-b-0 md:last:border-r-0"
              >
                <span className="flex items-center gap-2 text-2xl" style={{ color: INK, fontFamily: HELV }}>
                  {r.title}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
                <span className="block mt-2" style={{ fontSize: 15, fontWeight: 500, color: MUTED, fontFamily: INTER }}>
                  {r.text}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestHomepage2SecuritySection
        heading="Patient data stays private. That's the whole point."
        subtitle="Encrypted, kept in the United States, covered by a BAA, and never used to train AI models."
      />

      <section>
        <div className={`${CONTAINER} py-16 md:py-24`}>
          <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] items-start gap-8 md:gap-16">
            <SectionHeading>Common questions</SectionHeading>
            <div>
              {faqs.map((f) => (
                <details key={f.question} className="group border-t border-black/[0.08] last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-xl" style={{ color: INK, fontFamily: HELV }}>{f.question}</h3>
                    <Plus size={18} color={INK} className="shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-6 leading-relaxed" style={{ fontSize: 16, fontWeight: 500, color: MUTED, fontFamily: INTER, maxWidth: 640 }}>
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
      <TestHomepage2Footer />
    </>
  )
}

/** Shared layout of the feature pages: hero, alternating sections, links, security, FAQ, CTA. */
export default function FeaturePage({
  sections, related, faqs, ...hero
}: HeroProps & { sections: FeatureSection[]; related: RelatedLink[]; faqs: Faq[] }) {
  return (
    <main style={{ background: '#ffffff', fontFamily: HELV }}>
      <FeatureHero {...hero} />

      {sections.map((s, i) => {
        const flip = i % 2 === 1
        return (
          <section key={s.title}>
            <Reveal>
              <div className={`${CONTAINER} py-16 md:py-24`}>
                <div className={`grid grid-cols-1 items-start gap-12 md:gap-16 ${flip ? 'md:grid-cols-[3fr_2fr]' : 'md:grid-cols-[2fr_3fr]'}`}>
                  <div className={flip ? 'md:order-2' : ''}>
                    <SectionHeading>{s.title}</SectionHeading>
                    <Subtext>{s.text}</Subtext>
                  </div>
                  <div className={`min-w-0 ${flip ? 'md:order-1' : ''}`}>{s.mock}</div>
                </div>
              </div>
            </Reveal>
          </section>
        )
      })}

      <FeatureTail related={related} faqs={faqs} />
    </main>
  )
}
