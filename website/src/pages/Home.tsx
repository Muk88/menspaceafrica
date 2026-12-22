import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Mail, MapPin, MessageCircleHeart, Phone, Quote } from 'lucide-react'
import { useContent } from '../lib/content'
import { formatDate } from '../lib/api'
import { AfricaMap } from '../components/AfricaMap'
import { ContactForm } from '../components/ContactForm'
import { Tubes } from '../components/Tubes'
import { Button, Eyebrow, Icon, Photo, Reveal, Rich, SectionTitle, cx } from '../components/ui'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Why />
      <Work />
      <Reach />
      <Values />
      <QuoteBanner />
      <Stories />
      <Events />
      <Team />
      <Involved />
    </>
  )
}

/* ------------------------------------------------------------------ HERO */
function Hero() {
  const { site } = useContent()
  return (
    <section className="relative overflow-hidden bg-white pt-24 lg:pt-28">
      <Tubes variant="hero" />
      <div className="container-x relative grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="pb-10 pt-6 lg:pb-24">
          {site.heroEyebrow.trim() && (
            <Reveal>
              <Eyebrow>{site.heroEyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={0.08}>
            <h1 className={cx('text-[3.4rem] font-bold leading-[0.94] sm:text-7xl xl:text-[5.5rem]', site.heroEyebrow.trim() && 'mt-4')}>
              <Rich text={site.heroTitle} />
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">{site.heroText}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
            <Button to="/#get-involved" size="lg">
              Get involved <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button to="/#about" variant="ghost" size="lg">Our story</Button>
          </Reveal>
          <Reveal delay={0.32} className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 font-display text-xl font-semibold uppercase tracking-wide text-charcoal">
            {['Mentorship', 'Mental health', 'Fatherhood', 'Leadership'].map((t) => (
              <span key={t} className="flex items-center gap-2.5">
                <span className="h-1 w-4 rounded-full bg-brand-500" /> {t}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Africa map + the face of a man standing in front of it */}
        <div className="relative mx-auto h-[420px] w-full max-w-[560px] sm:h-[560px] lg:h-[680px] lg:max-w-none">
          <Reveal y={0} x={40} className="absolute inset-0">
            <AfricaMap className="absolute inset-x-0 bottom-0 top-4 mx-auto h-full opacity-95" />
          </Reveal>
          <div className="absolute inset-x-0 bottom-0 mx-auto flex h-[88%] w-full justify-center">
            <img
              src={site.heroImage}
              alt="A smiling African man with arms crossed"
              className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]"
              fetchPriority="high"
            />
          </div>
          <div className="absolute left-0 top-[18%] animate-float rounded-2xl bg-white p-3.5 pr-5 shadow-xl shadow-ink/10 sm:left-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-500 text-white"><MapPin size={20} /></span>
              <div>
                <p className="font-display text-xl font-semibold uppercase leading-none text-ink">Nairobi, Kenya</p>
                <p className="text-xs text-stone">Where we call home</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[14%] right-0 animate-float rounded-2xl bg-charcoal p-3.5 px-5 text-white shadow-xl [animation-delay:-3s] sm:right-2">
            <p className="font-display text-2xl font-semibold uppercase leading-none">Boys · Families · Africa</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const { values } = useContent()
  const items = values.length ? values.map((v) => v.title) : ['Integrity', 'Inclusion', 'Partnership', 'Compassion', 'Purpose']
  const track = [...items, ...items, ...items, ...items]
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-white py-4" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap font-display text-2xl font-semibold uppercase tracking-wider">
        {[...track, ...track].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={i % 2 === 0 ? 'text-ink' : 'text-brand-500'}>{t}</span>
            <span className="h-1 w-8 rounded-full bg-brand-500/35" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- ABOUT */
function About() {
  const { site } = useContent()
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <Tubes variant="about" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal x={-30} y={0} className="mx-auto w-full max-w-md">
          <Photo src="/images/man-portrait.webp" alt="Portrait of a young African man in an orange polo shirt" shape="arch" className="aspect-[4/5] w-full" position="50% 22%" />
        </Reveal>
        <div>
          <Reveal>
            <SectionTitle eyebrow="Who we are" title={<>A space where boys are <span className="text-brand-500">seen</span> and heard</>} />
          </Reveal>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone">
            {site.whoWeAre.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}><p>{p}</p></Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="h-full rounded-3xl border-t-4 border-brand-500 bg-white p-6 shadow-lg shadow-ink/5">
                <h3 className="text-3xl text-brand-600">Our Vision</h3>
                <p className="mt-3 text-stone">{site.vision}</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="h-full rounded-3xl border-t-4 border-charcoal bg-white p-6 shadow-lg shadow-ink/5">
                <h3 className="text-3xl">Our Mission</h3>
                <p className="mt-3 text-stone">{site.mission}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------- WHY */
function Why() {
  const { site } = useContent()
  const gaps = ['No consistent mentorship', 'No safe space to talk about mental health', 'No positive models of masculinity']
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <Tubes variant="dark" />
      <div aria-hidden className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand-500/15 blur-[120px]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <SectionTitle light eyebrow="Why our work matters" title={<>Too many boys grow up <span className="text-brand-400">alone</span> with it</>} />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-white/75">{site.whyItMatters}</p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {gaps.map((g, i) => (
              <Reveal key={g} delay={0.1 * i}>
                <li className="h-full rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                  <span className="font-display text-4xl font-bold text-brand-400">0{i + 1}</span>
                  <p className="mt-1 font-medium leading-snug">{g}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal x={30} y={0} className="mx-auto w-full max-w-md">
          <Photo src="/images/man-thinking.webp" alt="A pensive young man resting his head in his hand" shape="blob" tint="strong" className="aspect-[4/5] w-full" position="50% 28%" />
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ WORK */
function Work() {
  const { programs, site } = useContent()
  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="Our focus areas" title={<>Seven ways we <span className="text-brand-500">show up</span></>}>
            {site.approach}
          </SectionTitle>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.07}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-charcoal/10 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand-400 hover:shadow-2xl hover:shadow-brand-500/15">
                <span className="absolute right-4 top-3 font-display text-6xl font-bold text-brand-100 transition-colors group-hover:text-brand-200">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={p.icon} size={28} strokeWidth={1.8} />
                </span>
                <h3 className="relative mt-5 text-[1.7rem] leading-[1.02]">{p.title}</h3>
                <p className="relative mt-3 text-[0.95rem] leading-relaxed text-stone">{p.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.21}>
            <Link to="/#get-involved" className="group flex h-full min-h-56 flex-col justify-between rounded-3xl bg-ink p-6 text-white transition hover:bg-brand-500">
              <MessageCircleHeart size={36} />
              <div>
                <h3 className="text-4xl text-white">Walk with us</h3>
                <p className="mt-2 text-white/85">Partner, volunteer, host or give.</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold">
                  Get involved <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- REACH */
function Reach() {
  const { site } = useContent()
  return (
    <section id="reach" className="relative overflow-hidden border-y border-charcoal/10 bg-white py-24 lg:py-32">
      <Tubes variant="reach" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal y={0} x={-30} className="order-2 mx-auto h-[480px] w-full max-w-[460px] sm:h-[600px] lg:order-1 lg:h-[680px]">
          <AfricaMap interactive className="h-full w-full" />
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionTitle eyebrow="Across the continent" title={<>Rooted in Nairobi. <span className="text-brand-500">Built for Africa.</span></>}>
              {site.partners}
            </SectionTitle>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Families', 'Schools & educators', 'Community & faith leaders', 'Government agencies', 'Fellow non-profits', "Women's & girls' empowerment groups"].map((p, i) => (
              <Reveal key={p} delay={i * 0.05}>
                <div className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-white px-4 py-3 shadow-sm">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">{i + 1}</span>
                  <span className="font-medium text-ink">{p}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-stone">Hover over the map to explore the continent.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- VALUES */
function Values() {
  const { values } = useContent()
  return (
    <section className="py-24 lg:py-32">
      <div className="container-x">
        <Reveal>
          <SectionTitle center eyebrow="What guides us" title={<>Our core <span className="text-brand-500">values</span></>} />
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.06}>
              <div className="group h-full bg-white p-7 transition-colors duration-300 hover:bg-brand-500">
                <span className="font-display text-5xl font-bold text-brand-500 transition-colors group-hover:text-white/70">0{i + 1}</span>
                <h3 className="mt-6 text-3xl transition-colors group-hover:text-white">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone transition-colors group-hover:text-white/90">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- QUOTE */
function QuoteBanner() {
  const { site } = useContent()
  return (
    <section className="relative isolate overflow-hidden py-28 text-white lg:py-40">
      <img src={site.quoteImage} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-brand-700/60" />
      <div className="container-x">
        <Reveal>
          <Quote size={56} className="text-brand-400" />
          <p className="mt-4 max-w-4xl font-display text-5xl font-semibold uppercase leading-[0.98] sm:text-7xl">{site.quote}</p>
          <div className="mt-8 flex items-center gap-4">
            <img src="/images/logo-mark.png" alt="" className="h-12 w-auto" />
            <span className="font-display text-2xl uppercase tracking-wider text-brand-300">{site.name}</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- STORIES */
function Stories() {
  const { stories } = useContent()
  const list = stories.filter((s) => s.published).sort((a, b) => b.date.localeCompare(a.date))
  if (!list.length) return null
  return (
    <section id="stories" className="py-24 lg:py-32">
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="News & stories" title={<>From the <span className="text-brand-500">field</span></>} />
        </Reveal>
        <div className={cx('mt-12 grid gap-6', list.length > 1 && 'md:grid-cols-2 lg:grid-cols-3')}>
          {list.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.07}>
              <Link to={`/stories/${s.id}`} className={cx('group overflow-hidden rounded-3xl bg-white shadow-lg shadow-ink/5 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/15', list.length === 1 ? 'grid md:grid-cols-2' : 'block')}>
                <div className={cx('overflow-hidden bg-brand-100', list.length === 1 ? 'aspect-[16/10] md:aspect-[4/3] md:max-h-[420px]' : 'aspect-[16/10]')}>
                  {s.image && <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_25%] transition duration-700 group-hover:scale-105" />}
                </div>
                <div className={cx('p-6', list.length === 1 && 'flex flex-col justify-center md:p-10')}>
                  <p className="text-sm font-semibold text-brand-600">{formatDate(s.date)}</p>
                  <h3 className="mt-2 text-3xl leading-[1.02]">{s.title}</h3>
                  <p className="mt-3 line-clamp-3 text-stone">{s.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-600">
                    Read story <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Events() {
  const { events } = useContent()
  const today = new Date().toISOString().slice(0, 10)
  const list = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  if (!list.length) return null
  return (
    <section id="events" className="border-t border-charcoal/10 bg-white py-20">
      <div className="container-x">
        <Reveal><SectionTitle eyebrow="Join us" title={<>Upcoming <span className="text-brand-500">events</span></>} /></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {list.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.06}>
              <div className="flex gap-5 rounded-3xl bg-white p-5 shadow">
                <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-brand-500 text-center text-white">
                  <div>
                    <p className="font-display text-4xl font-bold leading-none">{new Date(e.date).getDate()}</p>
                    <p className="font-display text-lg uppercase">{new Date(e.date).toLocaleString('en', { month: 'short' })}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl">{e.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-brand-600"><CalendarDays size={15} />{e.location}</p>
                  <p className="mt-2 text-stone">{e.text}</p>
                  {e.link && <a href={e.link} className="mt-2 inline-block font-semibold text-brand-600 underline">More details</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  const { team } = useContent()
  if (!team.length) return null
  return (
    <section id="team" className="py-24">
      <div className="container-x">
        <Reveal><SectionTitle eyebrow="The people" title={<>Meet the <span className="text-brand-500">team</span></>} /></Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.06}>
              <div>
                <Photo src={m.image} alt={m.name} shape="arch" className="aspect-[4/5] w-full" position="50% 20%" />
                <h3 className="mt-6 text-3xl">{m.name}</h3>
                <p className="font-semibold text-brand-600">{m.role}</p>
                <p className="mt-2 text-sm text-stone">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- INVOLVED */
function Involved() {
  const { support, site } = useContent()
  const [topic, setTopic] = useState('General')
  const c = site.contact
  const pick = (t: string) => {
    setTopic(t)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <>
      <section id="get-involved" className="relative overflow-hidden bg-charcoal py-24 text-white lg:py-32">
        <Tubes variant="dark" inner="#484848" />
        <div className="container-x relative">
          <Reveal>
            <SectionTitle light center eyebrow="How you can support us" title={<>Be part of the <span className="text-brand-400">change</span></>}>
              Our work is only possible in partnership. Here is how you can stand with Africa's boys and families.
            </SectionTitle>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {support.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.07}>
                <button
                  onClick={() => pick(s.topic)}
                  className="group flex h-full w-full flex-col rounded-3xl border border-white/15 bg-white/5 p-6 text-left backdrop-blur transition hover:-translate-y-1 hover:border-brand-400 hover:bg-brand-500"
                >
                  <span className="font-display text-5xl font-bold text-brand-400 transition-colors group-hover:text-white">0{i + 1}</span>
                  <h3 className="mt-6 text-3xl text-white">{s.title}</h3>
                  <p className="mt-2 flex-1 text-white/70 transition-colors group-hover:text-white">{s.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-300 transition-colors group-hover:text-white">
                    Reach out <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-white py-24 lg:py-32">
        <Tubes variant="contact" />
        <div className="container-x relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Reveal>
              <SectionTitle eyebrow="Get in touch" title={<>Let's <span className="text-brand-500">talk</span></>}>
                Whether you want to partner, volunteer, or simply learn more, we would love to hear from you.
              </SectionTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-8 divide-y divide-charcoal/10 overflow-hidden rounded-3xl bg-mist">
                {[
                  { Icon: MapPin, label: 'Postal address', value: c.address, href: undefined },
                  { Icon: Phone, label: 'Phone', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
                  { Icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
                ].map(({ Icon: I, label, value, href }) => (
                  <li key={label} className="flex items-center gap-4 p-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-500 text-white"><I size={20} /></span>
                    <div>
                      <p className="text-sm font-bold text-brand-600">{label}</p>
                      {href ? <a href={href} className={cx('font-medium text-ink hover:text-brand-600')}>{value}</a> : <p className="font-medium text-ink">{value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-stone">Social media: <strong className="text-brand-600">{c.social}</strong> (all platforms)</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ContactForm topic={topic} onTopic={setTopic} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
