import type { ReactNode } from 'react'
import Reveal from '@/components/website1/Reveal'
import { SectionHeading, Subtext } from '@/components/website1/ui'

type Props = {
  title: string
  text: string
  mock: ReactNode
  /** Extra content under the text. */
  children?: ReactNode
  /** Puts the mockup on the left from tablet up. */
  flip?: boolean
  /** Grid columns from laptop up, written for the order on screen. */
  columns: string
  align?: 'start' | 'center'
}

/** One feature section: text on one side, mockup on the other. */
export default function FeatureRow({ title, text, mock, children, flip = false, columns, align = 'center' }: Props) {
  return (
    <section>
      <Reveal>
        <div className="mx-auto max-w-[1400px] px-6 md:px-8 py-12 md:py-20">
          <div className={`grid grid-cols-1 gap-8 md:gap-12 lg:gap-16 ${align === 'center' ? 'items-center' : 'items-start'} ${columns}`}>
            <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
              <SectionHeading>{title}</SectionHeading>
              <Subtext>{text}</Subtext>
              {children}
            </div>
            <div className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>{mock}</div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
