import TestHomepage2Navbar from '@/components/TestHomepage2Navbar'
import TestHomepage2Footer from '@/components/TestHomepage2Footer'
import { FinalCta } from '@/components/website1/Sections2'
import { MockFrame, HELV, INTER, INK, MUTED } from '@/components/website1/ui'
import Scope from '@/components/website1/mock/Scope'
import PhoneMock from '@/components/website1/mock/PhoneMock'

const CONTAINER = 'mx-auto max-w-[1400px] px-6 md:px-8'
// 64px between sections on mobile, 96px on desktop.
const SECTION = `${CONTAINER} pt-16 md:pt-24`
// Small header on the left (30%), content on the right (70%).
const SPLIT = 'grid grid-cols-1 md:grid-cols-[3fr_7fr] items-start gap-6 md:gap-0'

const BODY = { fontWeight: 500, color: MUTED, fontFamily: INTER, letterSpacing: '-0.3px' } as const
const HEADING = { color: INK, fontFamily: HELV } as const

const VALUES = [
  { title: 'Clinicians make the calls.', body: 'AI handles routine work. Every clinical decision stays with your team.' },
  { title: 'Patient data stays private.', body: 'It is encrypted, kept in the United States, and never used to train AI models.' },
  { title: 'Every clinic is different.', body: 'We build around your protocols, not a template.' },
  { title: "Say what's true.", body: "We're clear about what our product does and what it doesn't." },
]

export default function AboutPageContent() {
  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      <TestHomepage2Navbar />

      {/* Hero */}
      <section>
        <div className={`${CONTAINER} pt-32 md:pt-40`}>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] items-start gap-5 md:gap-16">
            <h1 className="font-normal tracking-tight leading-[1.05] text-4xl md:text-6xl" style={HEADING}>
              Care shouldn&apos;t stop at the exam room door
            </h1>
            <p className="leading-relaxed md:pt-2" style={{ ...BODY, fontSize: 18 }}>
              A2V2 builds HIPAA-compliant AI agents and patient portals for clinics, so patients stay supported between visits.
            </p>
          </div>

          <MockFrame className="mt-14 h-[380px] md:h-[560px]">
            {/* 252px phone, centered, 64px from the top; the frame cuts off the bottom. */}
            <Scope className="absolute left-[calc(50%-126px)] top-16 w-[252px] h-[516px] origin-top md:scale-[1.3]">
              <PhoneMock hideNames />
            </Scope>
          </MockFrame>
        </div>
      </section>

      {/* Why we built A2V2 */}
      <section>
        <div className={SECTION}>
          <div className={SPLIT}>
            <h2 className="font-normal text-2xl leading-[1.25]" style={HEADING}>
              Why we built A2V2
            </h2>
            <p className="font-normal text-[24px] md:text-[36px] leading-[1.25]" style={{ color: '#8A877F', fontFamily: HELV }}>
              <span style={{ color: INK }}>Most of a patient&apos;s care happens at home.</span>{' '}
              That&apos;s where questions go unanswered, refills lapse, and plans get forgotten. We built A2V2 to handle the routine work and bring the important things to the people who should decide.
            </p>
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section>
        <div className={SECTION}>
          <div className={SPLIT}>
            <h2 className="font-normal text-2xl leading-[1.25]" style={HEADING}>
              What we believe
            </h2>
            <div>
              {VALUES.map(({ title, body }) => (
                <div key={title} className="grid grid-cols-1 md:grid-cols-2 items-start gap-3 md:gap-8 border-t border-black/[0.08] py-8">
                  <h3 className="font-normal text-[28px] leading-[1.25]" style={HEADING}>
                    {title}
                  </h3>
                  <p className="leading-relaxed" style={{ ...BODY, fontSize: 17 }}>
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Same closing section as the homepage, without its disclaimer. */}
      <FinalCta disclaimer={false} />

      <TestHomepage2Footer />
    </div>
  )
}
