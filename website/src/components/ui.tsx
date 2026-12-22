import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Compass,
  HandHeart,
  Handshake,
  Heart,
  Megaphone,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ---------- icons ---------- */
const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  heart: Heart,
  compass: Compass,
  book: BookOpen,
  users: Users,
  handshake: Handshake,
  megaphone: Megaphone,
  give: HandHeart,
}
export const iconNames = Object.keys(icons)
export function Icon({ name, ...p }: { name: string } & ComponentProps<LucideIcon>) {
  const C = icons[name] ?? Heart
  return <C {...p} />
}

/* ---------- button ---------- */
type BtnProps = {
  variant?: 'primary' | 'dark' | 'ghost' | 'light'
  size?: 'md' | 'lg'
  to?: string
  href?: string
  className?: string
  children: ReactNode
} & Omit<ComponentProps<'button'>, 'className' | 'children'>

export function Button({ variant = 'primary', size = 'md', to, href, className, children, ...rest }: BtnProps) {
  const cls = cx(
    'group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-60',
    size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-5 py-2.5 text-sm',
    variant === 'primary' && 'bg-brand-500 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600 hover:shadow-brand-500/40',
    variant === 'dark' && 'bg-charcoal text-white hover:bg-ink',
    variant === 'light' && 'bg-white text-ink hover:bg-brand-50',
    variant === 'ghost' && 'border-2 border-charcoal/20 text-charcoal hover:border-brand-500 hover:text-brand-600',
    className,
  )
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}

/* ---------- scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  x = 0,
}: {
  children: ReactNode
  delay?: number
  y?: number
  x?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Tiny inline markup for CMS text: wrap words in *asterisks* to colour them
 * in the theme orange, e.g. "We build *men*".
 */
export function Rich({ text, accent = 'text-brand-500' }: { text: string; accent?: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/g).map((part, i) =>
        i % 2 ? (
          <span key={i} className={accent}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

/* ---------- headings ---------- */
export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-[0.18em]',
        light ? 'text-brand-300' : 'text-brand-500',
      )}
    >
      <span className={cx('h-0.5 w-8', light ? 'bg-brand-300' : 'bg-brand-500')} />
      {children}
    </span>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  light,
  center,
  children,
}: {
  eyebrow: string
  title: ReactNode
  light?: boolean
  center?: boolean
  children?: ReactNode
}) {
  return (
    <div className={cx('max-w-3xl', center && 'mx-auto text-center')}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={cx('mt-3 text-5xl font-semibold sm:text-6xl', light && 'text-white')}>{title}</h2>
      {children && <p className={cx('mt-5 text-lg leading-relaxed', light ? 'text-white/75' : 'text-stone')}>{children}</p>}
    </div>
  )
}

/* ---------- styled photos ---------- */
type Shape = 'arch' | 'blob' | 'rounded' | 'circle'
const shapeCls: Record<Shape, string> = {
  arch: 'mask-arch',
  blob: 'mask-blob',
  rounded: 'rounded-3xl',
  circle: 'rounded-full',
}

/**
 * Every photo on the site goes through this so they all share one look:
 * a brand-orange colour wash, a soft shape mask and an offset outline.
 */
export function Photo({
  src,
  alt,
  shape = 'rounded',
  tint = 'soft',
  frame = true,
  className,
  imgClassName,
  position = 'center',
}: {
  src: string
  alt: string
  shape?: Shape
  tint?: 'none' | 'soft' | 'strong'
  frame?: boolean
  className?: string
  imgClassName?: string
  position?: string
}) {
  return (
    <div className={cx('relative', className)}>
      {frame && (
        <div
          aria-hidden
          className={cx('absolute inset-0 translate-x-3 translate-y-3 border-2 border-brand-500/60 sm:translate-x-4 sm:translate-y-4', shapeCls[shape])}
        />
      )}
      <div className={cx('relative h-full w-full overflow-hidden bg-brand-100', shapeCls[shape])}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: position }}
          className={cx('h-full w-full object-cover', tint === 'strong' && 'saturate-[0.85] contrast-105', imgClassName)}
        />
        {tint !== 'none' && (
          <>
            <div className="absolute inset-0 bg-brand-500 mix-blend-soft-light" style={{ opacity: tint === 'strong' ? 0.55 : 0.28 }} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
          </>
        )}
      </div>
    </div>
  )
}
