import Link from 'next/link'
import {
  Activity, ArrowRight, Bot, Calendar, Database, DollarSign, FlaskConical, FormInput, LayoutList,
  MessageSquare, Mic, Pill, Users, type LucideIcon,
} from 'lucide-react'
import TestHomepage2Footer from '@/components/TestHomepage2Footer'
import TestHomepage2SecuritySection from '@/components/TestHomepage2SecuritySection'
import { FinalCta } from '@/components/website1/Sections2'
import { PrimaryButton, GhostButton, HELV, INTER, INK, MUTED } from '@/components/website1/ui'
import { featureMetadata } from '@/components/features/meta'

export const metadata = featureMetadata({
  path: '/features',
  name: 'Features',
  title: 'Features for Clinics | A2V2.ai',
  description:
    'Patient intake, messaging, scheduling, and records in one platform, with AI agents built around your clinic. See every A2V2 feature.',
})

const CONTAINER = 'mx-auto max-w-[1400px] px-6 md:px-8'

type Card = [title: string, text: string, slug: string, Icon: LucideIcon]

const GROUPS: { heading: string; cards: Card[] }[] = [
  {
    heading: 'Patient care',
    cards: [
      ['Patient Intake', 'AI intake and file extraction', 'patient-intake', FormInput],
      ['Blood Labs', 'Upload, extract, and track', 'blood-labs', FlaskConical],
      ['Prescriptions', 'Medications and refill reminders', 'prescriptions', Pill],
      ['Health Tracking', 'Ranges, history, and trends', 'health-tracking', Activity],
    ],
  },
  {
    heading: 'Engagement',
    cards: [
      ['AI Agents', 'Custom agents, your knowledge', 'ai-agents', Bot],
      ['Patient Messaging', 'SMS reminders that get read', 'patient-messaging', MessageSquare],
      ['Scheduling', 'Booking and AI notes', 'scheduling', Calendar],
      ['AI Notetaker', 'Transcripts and drafted forms', 'ai-notetaker', Mic],
    ],
  },
  {
    heading: 'Platform',
    cards: [
      ['Patient CRM', 'Records, trends, automations', 'patient-crm', Users],
      ['EHR Data', 'Patient data in one place', 'ehr-data', Database],
      ['Pay For Access', 'Monetize your expertise', 'pay-for-access', DollarSign],
      ['Form Builder', 'Drag, drop, and encrypt', 'form-builder', LayoutList],
    ],
  },
]

export default function FeaturesPage() {
  return (
    <main style={{ background: '#ffffff', fontFamily: HELV }}>
      <section>
        <div className={`${CONTAINER} pt-32 md:pt-40 pb-4`}>
          <h1 className="font-normal tracking-tight leading-[1.05] text-4xl md:text-6xl" style={{ color: INK, maxWidth: 800 }}>
            Everything your clinic runs on
          </h1>
          <p className="mt-6 leading-relaxed" style={{ fontSize: 16, fontWeight: 500, color: MUTED, fontFamily: INTER, letterSpacing: '-0.3px', maxWidth: 560 }}>
            Patient intake, messaging, scheduling, and records in one platform, with AI agents built around your clinic.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <PrimaryButton>Book a Demo</PrimaryButton>
            <GhostButton external>Get Started</GhostButton>
          </div>
        </div>
      </section>

      {GROUPS.map((group) => (
        <section key={group.heading}>
          <div className={`${CONTAINER} pt-12 md:pt-16`}>
            <h2 className="font-normal text-2xl md:text-3xl" style={{ color: INK }}>{group.heading}</h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {group.cards.map(([title, text, slug, Icon]) => (
                <li key={slug}>
                  <Link
                    href={`/features/${slug}`}
                    className="group flex h-full flex-col rounded-[4px] border border-[rgba(8,9,10,0.07)] bg-white p-6 transition-colors hover:bg-[#F7F7F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Icon size={22} color={INK} aria-hidden />
                    <span className="mt-8 block text-xl" style={{ color: INK }}>{title}</span>
                    <span className="mt-2 block" style={{ fontSize: 15, fontWeight: 500, color: MUTED, fontFamily: INTER }}>{text}</span>
                    <ArrowRight size={16} color={INK} aria-hidden className="mt-4 self-end transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <div className="pt-8 md:pt-12">
        <TestHomepage2SecuritySection
          heading="Patient data stays private. That's the whole point."
          subtitle="Encrypted, kept in the United States, covered by a BAA, and never used to train AI models."
        />
      </div>

      <FinalCta />
      <TestHomepage2Footer />
    </main>
  )
}
