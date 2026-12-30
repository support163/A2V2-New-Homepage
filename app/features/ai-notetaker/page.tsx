import { FeatureHero, FeatureTail } from '@/components/features/FeaturePage'
import FeatureRow from '@/components/features/FeatureRow'
import { featureMetadata, FeatureJsonLd } from '@/components/features/meta'
import { NoteHeroMock, TranscriptMock, DraftMock, MeetingsMock } from '@/components/features/NotetakerMocks'

const PAGE = {
  path: '/features/ai-notetaker',
  name: 'AI Notetaker',
  title: 'AI Notetaker for Clinic Video Visits | A2V2.ai',
  description:
    'A2V2 records and transcribes your online meetings, then drafts the form for your team to review. Book Google Meet calls and keep every visit in one place.',
}

const FAQS = [
  { question: 'Do we need patient consent to record?', answer: "Yes. Your clinic is responsible for getting each patient's consent to record, and for following the recording laws that apply to you." },
  { question: 'Which meetings does it work with?', answer: 'A2V2 records and transcribes your online meetings, such as a Google Meet call booked with a patient.' },
  { question: 'Is the drafted form final?', answer: 'No. The form is marked Draft until your team reviews it. Check it and correct anything that needs correcting.' },
  { question: 'Does the notetaker make clinical decisions?', answer: "No. It writes down the conversation and drafts the form. Clinical decisions are made by the clinic's providers." },
]

export const metadata = featureMetadata(PAGE)

export default function AiNotetakerPage() {
  return (
    <main style={{ background: '#ffffff' }}>
      <FeatureJsonLd {...PAGE} faqs={FAQS} />
      <FeatureHero
        splitHero
        title="Be in the visit, not in the notes"
        subtitle="A2V2 records and transcribes your online meetings, then drafts the form for your team to review."
        heroMock={<NoteHeroMock />}
      />
      <FeatureRow
        flip
        columns="lg:grid-cols-[7fr_5fr]"
        title="Every word, written down"
        text="The meeting is transcribed with each speaker and time, so your team can go back to exactly what was said."
        mock={<TranscriptMock />}
      />
      <FeatureRow
        columns="lg:grid-cols-[1fr_2fr]"
        align="start"
        title="From conversation to draft"
        text="A2V2 uses the transcript to fill in your form. It stays marked Draft for your team to review."
        mock={<DraftMock />}
      />
      <FeatureRow
        flip
        columns="lg:grid-cols-2"
        title="Booked, joined, and saved"
        text="Book a Google Meet call and it appears in the patient's Meetings tab, ready to join. The transcript is saved for your team."
        mock={<MeetingsMock />}
      />
      <FeatureTail
        related={[
          { href: '/features/scheduling', title: 'Scheduling', text: 'Booking for your visits and calls.' },
          { href: '/features/form-builder', title: 'Form Builder', text: 'Build the forms your notes fill in.' },
        ]}
        faqs={FAQS}
      />
    </main>
  )
}
