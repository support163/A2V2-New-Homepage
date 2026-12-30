'use client'

import { useState, useRef, useEffect, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ChevronDown, ChevronRight, FormInput, FlaskConical, Pill, Bot, MessageSquare, Calendar,
  Users, Database, DollarSign, LayoutDashboard, BookOpen, FileText, type LucideIcon,
} from 'lucide-react'
import { SIGN_IN_URL, DEMO_BOOKING_URL } from '@/lib/constants'
import Button from '@/components/Button'

type Item = { title: string; description: string; href: string; Icon: LucideIcon; external?: boolean }
type Group = { heading?: string; items: Item[] }
type MenuId = 'features' | 'solutions' | 'resources'

const FEATURE_GROUPS: Group[] = [
  {
    heading: 'Patient care',
    items: [
      { title: 'Patient Intake', description: 'AI intake and file extraction', href: '/features/patient-intake', Icon: FormInput },
      { title: 'Blood Labs', description: 'Upload, extract, and track', href: '/features/blood-labs', Icon: FlaskConical },
      { title: 'Prescriptions', description: 'Medications and refill reminders', href: '/features/prescriptions', Icon: Pill },
    ],
  },
  {
    heading: 'Engagement',
    items: [
      { title: 'AI Agents', description: 'Custom agents, your knowledge', href: '/features/ai-agents', Icon: Bot },
      { title: 'Patient Messaging', description: 'SMS reminders that get read', href: '/features/patient-messaging', Icon: MessageSquare },
      { title: 'Scheduling', description: 'Booking and AI notes', href: '/features/scheduling', Icon: Calendar },
    ],
  },
  {
    heading: 'Platform',
    items: [
      { title: 'Patient CRM', description: 'Records, trends, automations', href: '/features/patient-crm', Icon: Users },
      { title: 'EHR Data', description: 'Patient data in one place', href: '/features/ehr-data', Icon: Database },
      { title: 'Pay For Access', description: 'Monetize your expertise', href: '/features/pay-for-access', Icon: DollarSign },
    ],
  },
]

const SOLUTION_GROUPS: Group[] = [
  { items: [{ title: 'Custom Dashboard', description: 'Built for your clinic', href: '/solutions/custom-dashboard', Icon: LayoutDashboard }] },
]

const RESOURCE_GROUPS: Group[] = [
  {
    items: [
      { title: 'Blog', description: 'Updates, guides, best practices', href: '/blog', Icon: BookOpen },
      { title: 'Docs', description: 'Product documentation', href: 'https://docs.a2v2.ai/introduction', external: true, Icon: FileText },
    ],
  },
]

const FEATURED = {
  href: '/blog/what-is-a-hipaa-compliant-ai-agent',
  image: '/images/what-is-hipaa-compliant-ai-agent.png',
  title: 'What is a HIPAA-compliant AI agent?',
}

const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]'
const TRIGGER = `flex items-center gap-1 rounded-[4px] px-[10px] py-2 text-[14px] font-medium leading-[18px] text-[#08090a] hover:bg-[#F5F5F5] ${FOCUS}`
const PANEL =
  'rounded-[20px] border border-[rgba(8,9,10,0.07)] bg-white text-left shadow-[0_12px_32px_rgba(8,9,10,0.08)]'
const CLOSE_DELAY = 150

/*
 * The root layout renders this navbar, and some pages render it a second time.
 * Hide any later copy so its links are not reachable twice by keyboard.
 */
const DEDUPE = `
  body > [data-a2v2-nav] ~ [data-a2v2-nav],
  body > [data-a2v2-nav] ~ * [data-a2v2-nav] { display: none !important; }
`

function MenuItem({ item, onSelect }: { item: Item; onSelect: () => void }) {
  const { title, description, href, Icon, external } = item
  const className = `block rounded-lg p-2 hover:bg-[#F7F7F7] ${FOCUS}`
  const content = (
    <>
      <span className="flex items-center gap-2">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#EFEFEF]">
          <Icon size={14} color="#08090a" />
        </span>
        <span className="text-[14px] font-medium leading-[20px] text-[#08090a]">{title}</span>
      </span>
      <span className="mt-1 block text-[13px] leading-[18px] text-[#7A7A7A]">{description}</span>
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={onSelect} className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} onClick={onSelect} className={className}>
      {content}
    </Link>
  )
}

function Column({ group, onSelect }: { group: Group; onSelect: () => void }) {
  return (
    <div className="min-w-0">
      {group.heading && <p className="mb-2 px-2 text-[14px] leading-[20px] text-[#A0A0A0]">{group.heading}</p>}
      <div className="flex flex-col gap-1">
        {group.items.map((item) => (
          <MenuItem key={item.title} item={item} onSelect={onSelect} />
        ))}
      </div>
    </div>
  )
}

function FeaturedCard({ onSelect }: { onSelect: () => void }) {
  return (
    <Link
      href={FEATURED.href}
      onClick={onSelect}
      className="block w-[270px] shrink-0 rounded-tr-[19px] border-l border-[rgba(8,9,10,0.07)] p-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#2563EB]"
      style={{ backgroundImage: 'radial-gradient(rgba(8,9,10,0.07) 1px, transparent 1px)', backgroundSize: '12px 12px' }}
    >
      <span className="block text-[14px] leading-[20px] text-[#A0A0A0]">Featured guide</span>
      <span className="relative mt-3 block aspect-video overflow-hidden rounded-lg">
        <Image src={FEATURED.image} alt="" fill sizes="222px" className="object-cover" />
      </span>
      <span className="mt-3 line-clamp-2 text-[14px] font-medium leading-[20px] text-[#08090a]">{FEATURED.title}</span>
      <span className="mt-2 flex items-center gap-1 text-[13px] text-[#7A7A7A]">
        Read guide
        <ChevronRight size={13} />
      </span>
    </Link>
  )
}

/** A top-bar link with its panel. The hover area is the full height of the bar, so there is no gap. */
function Dropdown({
  id, label, open, wide = false, onOpen, onScheduleClose, onClose, onToggle, children,
}: {
  id: MenuId
  label: string
  open: boolean
  /** Center the panel on the page instead of under the link. */
  wide?: boolean
  onOpen: () => void
  onScheduleClose: () => void
  onClose: () => void
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <div
      className={`flex h-full items-center ${wide ? '' : 'relative'}`}
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
      onBlur={(e) => {
        // Tabbing out of the link and its panel closes it.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) onClose()
      }}
    >
      <button
        type="button"
        id={`nav-${id}-button`}
        aria-expanded={open}
        aria-controls={`nav-${id}-panel`}
        // A mouse click keeps the hovered menu open; Enter and Space toggle it.
        onClick={(e) => (e.detail === 0 ? onToggle() : onOpen())}
        className={`${TRIGGER} ${open ? 'bg-[#F5F5F5]' : ''}`}
      >
        {label}
        <ChevronDown size={13} className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* The top padding is the 6px space below the bar, and still counts as hover area. */}
      <div
        id={`nav-${id}-panel`}
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-[6px] transition-[opacity,visibility] duration-150 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        {children}
      </div>
    </div>
  )
}

export default function TestHomepage2Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [section, setSection] = useState<MenuId | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()

  const cancelClose = () => {
    if (timer.current !== null) clearTimeout(timer.current)
    timer.current = null
  }
  const open = (id: MenuId) => {
    cancelClose()
    setOpenMenu(id)
  }
  const close = () => {
    cancelClose()
    setOpenMenu(null)
  }
  const scheduleClose = () => {
    cancelClose()
    timer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY)
  }
  const closeAll = () => {
    close()
    setMobileOpen(false)
    setSection(null)
  }

  // Close on page change.
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
    setSection(null)
  }, [pathname])

  // Close on Escape and on a click outside the navbar.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const root = rootRef.current
      if (openMenu && root?.contains(document.activeElement)) document.getElementById(`nav-${openMenu}-button`)?.focus()
      if (mobileOpen) root?.querySelector<HTMLButtonElement>('[data-menu-toggle]')?.focus()
      setOpenMenu(null)
      setMobileOpen(false)
    }
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current?.contains(e.target as Node)) return
      setOpenMenu(null)
      setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [openMenu, mobileOpen])

  useEffect(() => () => cancelClose(), [])

  const dropdownProps = (id: MenuId) => ({
    id,
    open: openMenu === id,
    onOpen: () => open(id),
    onScheduleClose: scheduleClose,
    onClose: close,
    onToggle: () => (openMenu === id ? close() : open(id)),
  })

  const plainLink = (label: string, href: string) => (
    <div className="flex h-full items-center" onMouseEnter={close}>
      <Link href={href} className={TRIGGER}>{label}</Link>
    </div>
  )

  const mobileSection = (id: MenuId, label: string, groups: Group[]) => {
    const expanded = section === id
    return (
      <div className="border-b border-[rgba(8,9,10,0.07)]">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`nav-mobile-${id}`}
          onClick={() => setSection(expanded ? null : id)}
          className={`flex w-full items-center justify-between rounded-[4px] px-1 py-3 text-[15px] font-medium text-[#08090a] ${FOCUS}`}
        >
          {label}
          <ChevronDown size={15} className={`transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`} />
        </button>
        <div id={`nav-mobile-${id}`} hidden={!expanded} className="pb-3">
          <div className={`grid grid-cols-1 gap-4 ${groups.length > 1 ? 'min-[700px]:grid-cols-3' : ''}`}>
            {groups.map((g) => (
              <Column key={g.heading ?? id} group={g} onSelect={closeAll} />
            ))}
          </div>
          {id === 'features' && (
            <Link href="/features" onClick={closeAll} className={`mt-3 inline-flex items-center gap-1 rounded-[4px] px-2 py-2 text-[14px] font-medium text-[#08090a] ${FOCUS}`}>
              View all features
              <ChevronRight size={14} />
            </Link>
          )}
        </div>
      </div>
    )
  }

  return (
    <header ref={rootRef} data-a2v2-nav="">
      <style>{DEDUPE}</style>
      <nav
        aria-label="Main"
        className="fixed left-0 right-0 top-0 z-50 border-b border-[rgba(8,9,10,0.07)] bg-white font-sans"
      >
        <div className="mx-auto flex h-[64px] max-w-[1400px] items-center justify-between px-6 md:px-8 min-[1100px]:grid min-[1100px]:grid-cols-[1fr_auto_1fr]">
          <Link href="/" onClick={closeAll} className={`flex shrink-0 items-center justify-self-start rounded-[4px] ${FOCUS}`}>
            <Image src="/icons/Logo.svg" alt="A2V2" width={90} height={28} style={{ height: 28, width: 'auto' }} />
          </Link>

          <div className="hidden h-full items-center gap-1 min-[1100px]:flex">
            <Dropdown {...dropdownProps('features')} label="Features" wide>
              <div className={`${PANEL} w-[min(1020px,calc(100vw-48px))]`}>
                <div className="flex">
                  <div className="grid min-w-0 flex-1 grid-cols-3 gap-1 px-6 py-8">
                    {FEATURE_GROUPS.map((g) => (
                      <Column key={g.heading} group={g} onSelect={close} />
                    ))}
                  </div>
                  <FeaturedCard onSelect={close} />
                </div>
                <div className="border-t border-[rgba(8,9,10,0.07)] px-6 py-3">
                  <Link href="/features" onClick={close} className={`inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-[14px] font-medium text-[#08090a] hover:bg-[#F7F7F7] ${FOCUS}`}>
                    View all features
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </Dropdown>
            <Dropdown {...dropdownProps('solutions')} label="Solutions">
              <div className={`${PANEL} w-[280px] px-6 py-6`}>
                <Column group={SOLUTION_GROUPS[0]} onSelect={close} />
              </div>
            </Dropdown>
            {plainLink('Security', '/security')}
            <Dropdown {...dropdownProps('resources')} label="Resources">
              <div className={`${PANEL} w-[280px] px-6 py-6`}>
                <Column group={RESOURCE_GROUPS[0]} onSelect={close} />
              </div>
            </Dropdown>
            {plainLink('About', '/about')}
          </div>

          <div className="hidden items-center gap-2 justify-self-end min-[1100px]:flex">
            <Button variant="secondary" size="small" href={SIGN_IN_URL} target="_blank" rel="noopener noreferrer">
              Sign In
            </Button>
            <Button size="small" href={DEMO_BOOKING_URL}>
              Book a Demo
            </Button>
          </div>

          <button
            type="button"
            data-menu-toggle=""
            className={`flex flex-col items-center justify-center gap-[5px] rounded-[4px] p-1 min-[1100px]:hidden ${FOCUS}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="nav-mobile-menu"
          >
            <span className={`block h-[2px] w-5 rounded-sm bg-[#08090a] transition-transform duration-200 ${mobileOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block h-[2px] w-5 rounded-sm bg-[#08090a] transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-[2px] w-5 rounded-sm bg-[#08090a] transition-transform duration-200 ${mobileOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>

        <div
          id="nav-mobile-menu"
          hidden={!mobileOpen}
          className="max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain border-t border-[rgba(8,9,10,0.07)] bg-white px-6 pb-5 pt-2 md:px-8 min-[1100px]:hidden"
        >
          {mobileSection('features', 'Features', FEATURE_GROUPS)}
          {mobileSection('solutions', 'Solutions', SOLUTION_GROUPS)}
          <Link href="/security" onClick={closeAll} className={`block rounded-[4px] border-b border-[rgba(8,9,10,0.07)] px-1 py-3 text-[15px] font-medium text-[#08090a] ${FOCUS}`}>
            Security
          </Link>
          {mobileSection('resources', 'Resources', RESOURCE_GROUPS)}
          <Link href="/about" onClick={closeAll} className={`block rounded-[4px] border-b border-[rgba(8,9,10,0.07)] px-1 py-3 text-[15px] font-medium text-[#08090a] ${FOCUS}`}>
            About
          </Link>
          <div className="mt-3 flex flex-col gap-2">
            <Button variant="secondary" size="small" href={SIGN_IN_URL} target="_blank" rel="noopener noreferrer" onClick={closeAll}>
              Sign In
            </Button>
            <Button size="small" href={DEMO_BOOKING_URL} onClick={closeAll}>
              Book a Demo
            </Button>
          </div>
        </div>
      </nav>
    </header>
  )
}
