import FeaturePage from '@/components/features/FeaturePage'
import { featureMetadata, FeatureJsonLd } from '@/components/features/meta'
import { LabHeroMock, LabUploadMock, LabReviewMock, LabTrendMock } from '@/components/features/LabMocks'

const PAGE = {
  path: '/features/blood-labs',
  name: 'Blood Labs',
  title: 'Blood Lab Tracking Software for Clinics | A2V2.ai',
  description:
    'Patients upload lab results, AI extracts the values, and your team reviews them before anything is saved. Track the markers your protocols depend on.',
}

const FAQS = [
  { question: 'How do labs get into A2V2?', answer: 'Patients upload their results, and AI pulls the values out of the report. The values stay as a draft until your team reviews them.' },
  { question: 'Does someone review the values?', answer: 'Yes. Someone on your team checks the extracted values, edits anything that needs correcting, and confirms them before they are saved.' },
  { question: 'Can we choose which markers to track?', answer: 'Yes. You define the markers your protocols depend on and follow how they change from one test to the next.' },
  { question: 'Does A2V2 order labs or diagnose patients?', answer: "No. A2V2 does not order labs or diagnose patients. Results are reviewed by the clinic's providers." },
]

export const metadata = featureMetadata(PAGE)

export default function BloodLabsPage() {
  return (
    <>
      <FeatureJsonLd {...PAGE} faqs={FAQS} />
      <FeaturePage
        title="Blood labs, without the data entry"
        subtitle="Patients upload their results, AI pulls out the values, and your team reviews them before anything is saved."
        heroMock={<LabHeroMock />}
        splitHero
        sections={[
          { title: 'From PDF to patient record', text: 'Upload a lab report and the values fill in on their own. No retyping.', mock: <LabUploadMock /> },
          { title: 'Your team checks it first', text: 'Extracted values stay as a draft until someone on your team confirms them.', mock: <LabReviewMock /> },
          { title: "See what's changing", text: 'Track the markers your protocols depend on and watch them move from one test to the next.', mock: <LabTrendMock /> },
        ]}
        related={[
          { href: '/features/prescriptions', title: 'Prescriptions', text: 'Medications and refill reminders on the same record.' },
          { href: '/features/patient-crm', title: 'Patient CRM', text: 'Records, history and trends for every patient.' },
        ]}
        faqs={FAQS}
      />
    </>
  )
}
