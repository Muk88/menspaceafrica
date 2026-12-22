import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Share2, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { useContent } from '../lib/content'
import { Button, cx } from './ui'

const nav = [
  { label: 'About', to: '/#about' },
  { label: 'Our Work', to: '/#work' },
  { label: 'Reach', to: '/#reach' },
  { label: 'Stories', to: '/#stories' },
  { label: 'Contact', to: '/#contact' },
]

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait a tick so lazy sections are mounted
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

export function Layout() {
  const { site } = useContent()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <ScrollToHash />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled || open ? 'bg-cream/90 shadow-[0_1px_0_0_rgb(255_107_53/0.35)] backdrop-blur-lg' : 'bg-transparent',
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between">
          <Link to="/" aria-label={`${site.name} home`} className="shrink-0">
            <img src="/images/logo.png" alt={site.name} className="h-12 w-auto sm:h-14" width={767} height={373} />
          </Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="font-display text-xl font-semibold uppercase tracking-wide text-charcoal transition-colors hover:text-brand-500">
                {n.label}
              </Link>
            ))}
            <Button to="/#get-involved">Get involved</Button>
          </nav>
          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden lg:hidden"
              aria-label="Mobile"
            >
              <div className="container-x flex flex-col gap-1 pb-6 pt-2">
                {[...nav, { label: 'Get involved', to: '/#get-involved' }].map((n) => (
                  <Link key={n.to} to={n.to} className="flex items-center justify-between border-b border-charcoal/10 py-3 font-display text-3xl font-semibold uppercase text-ink">
                    {n.label}
                    <ArrowUpRight className="text-brand-500" />
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function Footer() {
  const { site } = useContent()
  const c = site.contact
  return (
    <footer className="relative overflow-hidden bg-ink text-white/80">
      <img aria-hidden src="/images/logo-mark.png" alt="" className="pointer-events-none absolute -right-16 -top-10 h-[120%] opacity-[0.05] grayscale invert" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white px-4 py-3">
            <img src="/images/logo.png" alt={site.name} className="h-12 w-auto" />
          </div>
          <p className="mt-5 max-w-sm font-display text-2xl font-medium uppercase leading-tight tracking-wide text-brand-300">{site.tagline}</p>
        </div>
        <div>
          <h3 className="font-display text-xl text-white">Explore</h3>
          <ul className="mt-4 space-y-2">
            {[...nav, { label: 'Get involved', to: '/#get-involved' }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-brand-300">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brand-400" />{c.address}</li>
            <li><a className="flex gap-3 hover:text-brand-300" href={`tel:${c.phone.replace(/\s/g, '')}`}><Phone size={18} className="shrink-0 text-brand-400" />{c.phone}</a></li>
            <li><a className="flex gap-3 hover:text-brand-300" href={`mailto:${c.email}`}><Mail size={18} className="shrink-0 text-brand-400" />{c.email}</a></li>
            <li className="flex items-center gap-3">
              <Share2 size={18} className="shrink-0 text-brand-400" />
              {c.social} <span className="text-white/40">(all platforms)</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <Link to="/admin" className="hover:text-brand-300">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
