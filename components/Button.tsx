import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

/**
 * Shared call-to-action button. Size, radius, colors, border and hover were
 * measured from mintlify.com. The font stays Inter and the focus ring is ours.
 */

type Variant = 'primary' | 'secondary'
type Size = 'default' | 'small'
/** 'dark' is for buttons that sit on a dark section or dark page. */
type Tone = 'light' | 'dark'

// The secondary border color lives here only.
const SECONDARY_BORDER: Record<Tone, string> = {
  light: 'border-[rgba(8,9,10,0.15)]',
  dark: 'border-[rgba(255,255,255,0.07)]',
}

const COLORS: Record<Tone, Record<Variant, string>> = {
  light: {
    primary: 'border-transparent bg-[#08090a] text-white hover:bg-[#08090a]/90',
    secondary: `${SECONDARY_BORDER.light} bg-white text-[#08090a] hover:bg-[rgba(8,9,10,0.03)]`,
  },
  dark: {
    primary: 'border-transparent bg-white text-[#08090a] hover:bg-white/90',
    secondary: `${SECONDARY_BORDER.dark} bg-[#08090a] text-white hover:bg-[rgba(255,255,255,0.05)]`,
  },
}

const BASE =
  'inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-[4px] border ' +
  'font-sans text-[14px] font-medium leading-[16px] tracking-normal no-underline ' +
  'transition-[transform,color,background-color,border-color] duration-100 ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]'

// "small" is the navbar size: 42px in the mobile menu, 34px on desktop, with a press effect.
const SIZES: Record<Size, string> = {
  default: 'h-[42px] px-4',
  small: 'h-[42px] px-4 md:h-[34px] md:px-[14px] active:scale-[0.97] motion-reduce:active:scale-100',
}

// A side that carries an icon gets 12px.
const ICON_PADDING = {
  left: { default: 'pl-3', small: 'pl-3 md:pl-3' },
  right: { default: 'pr-3', small: 'pr-3 md:pr-3' },
}

type CommonProps = {
  variant?: Variant
  size?: Size
  tone?: Tone
  /** Set when the content has an icon, to the side the icon is on. */
  icon?: 'left' | 'right'
  className?: string
  children: ReactNode
}

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & { href: string }

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }

export default function Button(props: LinkProps | NativeButtonProps) {
  const { variant = 'primary', size = 'default', tone = 'light', icon, className = '', children, ...rest } = props
  const classes = [BASE, SIZES[size], icon ? ICON_PADDING[icon][size] : '', COLORS[tone][variant], className]
    .filter(Boolean)
    .join(' ')

  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as Omit<LinkProps, keyof CommonProps>
    const newTab = anchor.target === '_blank' ? { rel: anchor.rel ?? 'noopener noreferrer' } : {}
    // Internal routes use next/link; external URLs and in-page anchors use a plain <a>.
    if (href.startsWith('/')) {
      return (
        <Link href={href} {...anchor} {...newTab} className={classes}>
          {children}
        </Link>
      )
    }
    return (
      <a href={href} {...anchor} {...newTab} className={classes}>
        {children}
      </a>
    )
  }

  const { type = 'button', ...button } = rest as Omit<NativeButtonProps, keyof CommonProps>
  return (
    <button type={type} {...button} className={classes}>
      {children}
    </button>
  )
}
