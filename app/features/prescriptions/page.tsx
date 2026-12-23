import FeaturePage from '@/components/features/FeaturePage'
import { featureMetadata, FeatureJsonLd } from '@/components/features/meta'
import { RxHeroMock, RxDetailMock, RxListMock, RxReminderMock } from '@/components/features/RxMocks'

const PAGE = {
  path: '/features/prescriptions',
  name: 'Prescriptions',
  title: 'Prescription Tracking Software for Clinics | A2V2.ai',
  description:
    'Keep medications, prescriptions and refill reminders on the patient record, next to the labs, notes and history your clinic team already uses.',
}

const FAQS = [
  { question: 'Where are prescriptions stored?', answer: "On the patient's record in A2V2, next to their labs, notes and history. Patient data is encrypted and kept in the United States." },
  { question: 'Can we use our own medication list?', answer: 'Yes. You can build a shared list of the medications your clinic uses so entries stay consistent.' },
  { question: 'Can patients get refill reminders?', answer: 'Yes. You can send text reminders before a patient runs out. Medication questions go to your team.' },
  { question: 'Does the AI prescribe or change doses?', answer: 'No. Providers make every prescribing decision.' },
]

export const metadata = featureMetadata(PAGE)

export default function PrescriptionsPage() {
  return (
    <>
      <FeatureJsonLd {...PAGE} faqs={FAQS} />
      <FeaturePage
        title="Every prescription, on the patient's record"
        subtitle="Keep medications, prescriptions and refill reminders next to the labs, notes and history your team already uses."
        heroMock={<RxHeroMock />}
        splitHero
        sections={[
          { title: 'One list your team can trust', text: "Create, edit and review prescriptions inside the patient's record.", mock: <RxDetailMock /> },
          { title: "Your clinic's own medication list", text: 'Build a shared list of the medications you use so entries stay consistent.', mock: <RxListMock /> },
          { title: "Refills that don't slip", text: 'Send text reminders before a patient runs out. Medication questions go to your team.', mock: <RxReminderMock /> },
        ]}
        related={[
          { href: '/features/blood-labs', title: 'Blood Labs', text: 'Upload, extract and track lab results.' },
          { href: '/features/patient-crm', title: 'Patient CRM', text: 'Records, history and trends for every patient.' },
        ]}
        faqs={FAQS}
      />
    </>
  )
}
