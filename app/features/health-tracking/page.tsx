import { FeatureHero, FeatureTail } from '@/components/features/FeaturePage'
import FeatureRow from '@/components/features/FeatureRow'
import { featureMetadata, FeatureJsonLd } from '@/components/features/meta'
import { TrackingHeroMock, RangeMock, HistoryMock, InsightMock } from '@/components/features/TrackingMocks'

const PAGE = {
  path: '/features/health-tracking',
  name: 'Health Tracking',
  title: 'Patient Health Tracking for Clinics | A2V2.ai',
  description:
    'Track the health markers your protocols depend on, with clear ranges, history, and trends that your care team can act on.',
}

const FAQS = [
  { question: 'What can we track?', answer: 'The health markers your protocols depend on, such as HbA1c, fasting glucose, or LDL.' },
  { question: 'Can we see past results?', answer: 'Yes. Each marker keeps its history, so you can see how it has changed from one result to the next.' },
  { question: 'Who sets the ranges?', answer: "The ranges shown here are examples. Your providers decide how to interpret each patient's results." },
  { question: 'What is a trend insight?', answer: 'A short note to your care team that a marker is moving, such as rising across the last few results.' },
  { question: 'Does A2V2 diagnose patients?', answer: "No. A2V2 shows results, ranges, and changes. Clinical decisions are made by the clinic's providers." },
]

const LEGEND = [
  ['#bfe7d6', 'Inside the range'],
  ['#fbe2bb', 'Above the range'],
  ['#e6e6ea', 'Below the range'],
]

export const metadata = featureMetadata(PAGE)

export default function HealthTrackingPage() {
  return (
    <main style={{ background: '#ffffff' }}>
      <FeatureJsonLd {...PAGE} faqs={FAQS} />
      <FeatureHero
        splitHero
        title="See where every patient is heading"
        subtitle="Track the health markers your protocols depend on, with clear ranges, history, and trends."
        heroMock={<TrackingHeroMock />}
      />
      <FeatureRow
        flip
        columns="lg:grid-cols-2"
        title="Know what's in range"
        text="Each result sits on a range band, so you can tell at a glance what is inside it and what is not."
        mock={<RangeMock />}
      >
        <ul className="mt-8 space-y-3" style={{ fontFamily: "'Inter', sans-serif" }}>
          {LEGEND.map(([color, label]) => (
            <li key={label} className="flex items-center gap-3 text-[15px]">
              <span className="h-[10px] w-8 rounded-[3px]" style={{ background: color }} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </FeatureRow>
      <FeatureRow
        columns="lg:grid-cols-[1fr_2fr]"
        align="start"
        title="Every result, over time"
        text="See each marker's full history as a chart, with the range marked behind it."
        mock={<HistoryMock />}
      />
      <FeatureRow
        flip
        columns="lg:grid-cols-[3fr_2fr]"
        title="Spot changes sooner"
        text="When a marker keeps moving, your care team gets a short trend insight and can open the record."
        mock={<InsightMock />}
      />
      <FeatureTail
        related={[
          { href: '/features/blood-labs', title: 'Blood Labs', text: 'Upload, extract, and track.' },
          { href: '/features/patient-crm', title: 'Patient CRM', text: 'Records, trends, automations.' },
        ]}
        faqs={FAQS}
      />
    </main>
  )
}
