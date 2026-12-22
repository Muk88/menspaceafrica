import { cx } from './ui'

type Platform = {
  name: string
  url: (h: string) => string
  path: string
}

const platforms: Platform[] = [
  {
    name: 'Instagram',
    url: (h) => `https://instagram.com/${h}`,
    path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm4.5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z',
  },
  {
    name: 'Facebook',
    url: (h) => `https://facebook.com/${h}`,
    path: 'M13.5 22v-8.5h2.85l.45-3.3H13.5V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.55A23.3 23.3 0 0 0 14.33 3.4c-2.52 0-4.24 1.54-4.24 4.36v2.44H7.25v3.3h2.84V22h3.41Z',
  },
  {
    name: 'X',
    url: (h) => `https://x.com/${h}`,
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z',
  },
  {
    name: 'TikTok',
    url: (h) => `https://tiktok.com/@${h}`,
    path: 'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.82-2.47V9.77a5.73 5.73 0 1 0 4.91 5.66V9.02a7.35 7.35 0 0 0 4.3 1.38V7.31a4.28 4.28 0 0 1-3.24-1.49Z',
  },
  {
    name: 'YouTube',
    url: (h) => `https://youtube.com/@${h}`,
    path: 'M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z',
  },
  {
    name: 'LinkedIn',
    url: (h) => `https://linkedin.com/company/${h}`,
    path: 'M6.94 8.5H3.56V19h3.38V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42a1.96 1.96 0 0 0 0-3.92ZM20.44 12.88c0-3.17-1.69-4.64-3.95-4.64a3.42 3.42 0 0 0-3.09 1.7v-1.44H10.02c.04.95 0 10.5 0 10.5h3.38v-5.86c0-.31.02-.63.11-.85.25-.63.82-1.27 1.78-1.27 1.25 0 1.76.96 1.76 2.36V19h3.39v-6.12Z',
  },
]

export function SocialIcons({
  handle,
  variant = 'light',
  className,
}: {
  handle: string
  variant?: 'light' | 'dark'
  className?: string
}) {
  const clean = handle.replace(/^@/, '').trim()
  if (!clean) return null
  return (
    <div className={cx('flex flex-wrap items-center gap-2.5', className)}>
      {platforms.map((p) => (
        <a
          key={p.name}
          href={p.url(clean)}
          target="_blank"
          rel="noreferrer"
          title={`${p.name}: @${clean}`}
          aria-label={`${p.name} @${clean}`}
          className={cx(
            'grid h-10 w-10 place-items-center rounded-full transition-all duration-200 hover:-translate-y-0.5',
            variant === 'light'
              ? 'bg-white text-charcoal shadow-sm ring-1 ring-charcoal/10 hover:bg-brand-500 hover:text-white hover:ring-brand-500'
              : 'bg-white/10 text-white/85 hover:bg-brand-500 hover:text-white',
          )}
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
            <path d={p.path} />
          </svg>
        </a>
      ))}
    </div>
  )
}
