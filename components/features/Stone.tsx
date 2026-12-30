import Image from 'next/image'
import type { ReactNode } from 'react'
import Scope from '@/components/website1/mock/Scope'
import './feature-mocks.css'

/** Stone photo behind a whole mockup, with the stone showing on all four sides. */
export default function Stone({ children, at = '50% 50%', priority = false }: { children: ReactNode; at?: string; priority?: boolean }) {
  return (
    <div className="relative overflow-hidden p-4 md:p-8 lg:p-14" style={{ background: '#b7a48c' }}>
      <Image
        src="/images/Background-website-3.png"
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 767px) 1200px, 1352px"
        style={{ objectFit: 'cover', objectPosition: at }}
      />
      <Scope className="relative min-w-0">{children}</Scope>
    </div>
  )
}
