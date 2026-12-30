import { FeatureHero, FeatureTail } from '@/components/features/FeaturePage'
import FeatureRow from '@/components/features/FeatureRow'
import { featureMetadata, FeatureJsonLd } from '@/components/features/meta'
import { FormHeroMock, BuilderMock, AccessMock, EncryptionMock, FIELD_TYPES } from '@/components/features/FormMocks'

const PAGE = {
  path: '/features/form-builder',
  name: 'Form Builder',
  title: 'Patient Form Builder for Clinics | A2V2.ai',
  description:
    'Drag, drop, and publish patient forms. Choose which fields your AI can use, and turn on encryption form by form.',
}

const FAQS = [
  { question: 'How do we build a form?', answer: 'Drag the fields you need into the form, put them in order, and publish it. No code is needed.' },
  { question: 'Which field types can we use?', answer: 'Text, number, date, dropdown, checkbox, radio, and more.' },
  { question: 'What does the AI Accessible switch do?', answer: 'It controls whether your AI can use a field. Leave it off for anything the AI should not use.' },
  { question: 'Can we encrypt a form?', answer: 'Yes. Encryption is a switch on each form, so you can turn it on for the forms that collect sensitive details.' },
]

export const metadata = featureMetadata(PAGE)

export default function FormBuilderPage() {
  return (
    <main style={{ background: '#ffffff' }}>
      <FeatureJsonLd {...PAGE} faqs={FAQS} />
      <FeatureHero
        splitHero
        title="Forms that fit your clinic"
        subtitle="Drag, drop, and publish patient forms, and choose what your AI can use."
        heroMock={<FormHeroMock />}
      />
      <FeatureRow
        flip
        columns="lg:grid-cols-[3fr_2fr]"
        title="Build it your way"
        text="Drag fields into place, reorder them, and publish when the form is ready."
        mock={<BuilderMock />}
      >
        <ul className="mt-8 grid grid-cols-2 gap-x-6 max-w-[420px]" style={{ fontFamily: "'Inter', sans-serif" }}>
          {FIELD_TYPES.map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-3 border-t border-black/[0.08] py-3 text-[15px]">
              <Icon size={18} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </FeatureRow>
      <FeatureRow
        columns="lg:grid-cols-[5fr_6fr]"
        title="You decide what AI can see"
        text="Every field has an AI Accessible switch. Turn it on for what your AI should use, and leave the rest off."
        mock={<AccessMock />}
      />
      <FeatureRow
        flip
        columns="lg:grid-cols-2"
        align="start"
        title="Encryption, form by form"
        text="Switch on encryption for the forms that collect sensitive details."
        mock={<EncryptionMock />}
      />
      <FeatureTail
        related={[
          { href: '/features/patient-intake', title: 'Patient Intake', text: 'AI intake and file extraction.' },
          { href: '/features/ai-agents', title: 'AI Agents', text: 'Custom agents, your knowledge.' },
        ]}
        faqs={FAQS}
      />
    </main>
  )
}
