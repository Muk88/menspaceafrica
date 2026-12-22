import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  CalendarDays,
  Check,
  Globe,
  HandHeart,
  Heart,
  Images,
  Inbox,
  Loader2,
  LogOut,
  Newspaper,
  Save,
  Sparkles,
  Trash2,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { api, ApiError, formatDate, getToken, setToken } from '../lib/api'
import { defaultContent, type Content, type Message } from '../lib/types'
import { cx } from '../components/ui'
import { Field, ImageField, ListEditor, getPath, setPath, type FieldDef } from './parts'

type TabKey = 'site' | 'programs' | 'values' | 'support' | 'stories' | 'events' | 'team' | 'messages' | 'media'
const tabs: { key: TabKey; label: string; Icon: LucideIcon }[] = [
  { key: 'site', label: 'Site & text', Icon: Globe },
  { key: 'programs', label: 'Focus areas', Icon: Heart },
  { key: 'values', label: 'Core values', Icon: Sparkles },
  { key: 'support', label: 'Get involved', Icon: HandHeart },
  { key: 'stories', label: 'Stories', Icon: Newspaper },
  { key: 'events', label: 'Events', Icon: CalendarDays },
  { key: 'team', label: 'Team', Icon: Users },
  { key: 'messages', label: 'Messages', Icon: Inbox },
  { key: 'media', label: 'Images', Icon: Images },
]

export default function Admin() {
  const [authed, setAuthed] = useState(!!getToken())
  return authed ? <Dashboard onLogout={() => (setToken(null), setAuthed(false))} /> : <Login onDone={() => setAuthed(true)} />
}

/* -------------------------------------------------------------- login */
function Login({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function go(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    try {
      const r = await api<{ token: string }>('/api/login', { method: 'POST', body: JSON.stringify({ password: pw }) })
      setToken(r.token)
      onDone()
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Cannot reach the server. Is the API running?')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-cream px-4">
      <form onSubmit={go} className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl shadow-brand-500/10">
        <img src="/images/logo.png" alt="Men Space Africa" className="mx-auto h-14 w-auto" />
        <h1 className="mt-6 text-center text-4xl">Admin sign in</h1>
        <label className="mt-6 block text-sm font-semibold text-ink">
          Password
          <input
            type="password"
            autoFocus
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            className="mt-1.5 w-full rounded-xl border-2 border-charcoal/10 px-4 py-3 font-normal focus:border-brand-500 focus:outline-none"
          />
        </label>
        {err && <p role="alert" className="mt-3 text-sm font-semibold text-red-600">{err}</p>}
        <button disabled={busy || !pw} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-3 font-semibold text-white hover:bg-brand-600 disabled:opacity-60">
          {busy && <Loader2 size={16} className="animate-spin" />} Sign in
        </button>
        <Link to="/" className="mt-5 block text-center text-sm text-stone hover:text-brand-600">← Back to website</Link>
      </form>
    </div>
  )
}

/* ---------------------------------------------------------- dashboard */
const siteGroups: { title: string; fields: FieldDef[] }[] = [
  {
    title: 'Homepage hero',
    fields: [
      { key: 'heroEyebrow', label: 'Small label above headline (optional)', hint: 'Leave blank to hide it.' },
      { key: 'heroTitle', label: 'Headline', type: 'textarea', rows: 2, hint: 'Wrap words in *asterisks* to colour them in brand orange.' },
      { key: 'heroText', label: 'Intro paragraph', type: 'textarea', rows: 3 },
      { key: 'heroImage', label: 'Hero picture', type: 'image', hint: 'Works best with a cut-out (transparent background) photo of a person.' },
    ],
  },
  {
    title: 'About us',
    fields: [
      { key: 'whoWeAre.0', label: 'Who we are – paragraph 1', type: 'textarea', rows: 5 },
      { key: 'whoWeAre.1', label: 'Who we are – paragraph 2', type: 'textarea', rows: 5 },
      { key: 'vision', label: 'Vision', type: 'textarea', rows: 3 },
      { key: 'mission', label: 'Mission', type: 'textarea', rows: 3 },
      { key: 'whyItMatters', label: 'Why our work matters', type: 'textarea', rows: 6 },
      { key: 'approach', label: 'Our approach', type: 'textarea', rows: 4 },
      { key: 'partners', label: 'Who we work with', type: 'textarea', rows: 4 },
    ],
  },
  {
    title: 'Quote banner',
    fields: [
      { key: 'quote', label: 'Quote', type: 'textarea', rows: 2 },
      { key: 'quoteImage', label: 'Background picture', type: 'image' },
    ],
  },
  {
    title: 'Contact details',
    fields: [
      { key: 'tagline', label: 'Tagline' },
      { key: 'contact.address', label: 'Postal address' },
      { key: 'contact.phone', label: 'Phone' },
      { key: 'contact.email', label: 'Email', type: 'email' },
      { key: 'contact.social', label: 'Social media handle' },
    ],
  },
]

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<TabKey>('site')
  const [draft, setDraft] = useState<Content | null>(null)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [unread, setUnread] = useState(0)

  useEffect(() => {
    api<Content>('/api/content')
      .then((c) => setDraft({ ...defaultContent, ...c, site: { ...defaultContent.site, ...c.site } }))
      .catch(() => setError('Could not load content. Is the API server running?'))
    api<Message[]>('/api/messages').then((m) => setUnread(m.filter((x) => !x.read).length)).catch(() => {})
  }, [])

  useEffect(() => {
    if (!dirty) return
    const h = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const edit = useCallback(<K extends keyof Content>(key: K, value: Content[K]) => {
    setDraft((d) => (d ? { ...d, [key]: value } : d))
    setDirty(true)
    setSaved(false)
  }, [])

  async function save() {
    if (!draft) return
    setSaving(true)
    setError('')
    try {
      await api('/api/content', { method: 'PUT', body: JSON.stringify(draft) })
      setDirty(false)
      setSaved(true)
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return onLogout()
      setError(e instanceof Error ? e.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const showSave = !['messages', 'media'].includes(tab)

  return (
    <div className="min-h-screen bg-mist/60 lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-charcoal/10 bg-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between p-4 lg:block">
          <img src="/images/logo.png" alt="Men Space Africa" className="h-10 w-auto lg:h-12" />
          <button onClick={onLogout} className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone hover:text-brand-600 lg:mt-3">
            <LogOut size={15} /> Sign out
          </button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3" aria-label="Admin sections">
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cx(
                'flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors',
                tab === key ? 'bg-brand-500 text-white' : 'text-charcoal hover:bg-brand-50',
              )}
            >
              <Icon size={18} /> {label}
              {key === 'messages' && unread > 0 && <span className="ml-auto rounded-full bg-white px-2 text-xs text-brand-600">{unread}</span>}
            </button>
          ))}
          <Link to="/" className="mt-2 shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50 lg:mt-4">↗ View website</Link>
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-charcoal/10 bg-white/90 px-5 py-3 backdrop-blur sm:px-8">
          <h1 className="text-4xl">{tabs.find((t) => t.key === tab)?.label}</h1>
          {showSave && (
            <div className="flex items-center gap-3">
              {dirty && <span className="hidden text-sm font-semibold text-brand-600 sm:inline">Unsaved changes</span>}
              {saved && !dirty && <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-700"><Check size={16} /> Published</span>}
              <button
                onClick={save}
                disabled={!dirty || saving}
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600 disabled:opacity-40 disabled:shadow-none"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save & publish
              </button>
            </div>
          )}
        </header>

        <div className="mx-auto max-w-4xl space-y-6 p-5 sm:p-8">
          {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</p>}
          {tab === 'messages' ? (
            <Messages onUnread={setUnread} />
          ) : tab === 'media' ? (
            <Media />
          ) : !draft ? (
            !error && <Loader2 className="mx-auto animate-spin text-brand-500" />
          ) : (
            <>
              {tab === 'site' &&
                siteGroups.map((g) => (
                  <Card key={g.title} title={g.title}>
                    {g.fields.map((f) => (
                      <Field
                        key={f.key}
                        def={f}
                        value={getPath(draft.site, f.key)}
                        onChange={(v) => edit('site', setPath(draft.site, f.key, v))}
                      />
                    ))}
                  </Card>
                ))}
              {tab === 'programs' && (
                <ListEditor
                  noun="focus area"
                  items={draft.programs}
                  onChange={(v) => edit('programs', v)}
                  titleOf={(p) => p.title}
                  blank={() => ({ icon: 'heart', title: '', text: '' })}
                  fields={[
                    { key: 'title', label: 'Title' },
                    { key: 'icon', label: 'Icon', type: 'icon' },
                    { key: 'text', label: 'Description', type: 'textarea' },
                  ]}
                />
              )}
              {tab === 'values' && (
                <ListEditor
                  noun="value"
                  items={draft.values}
                  onChange={(v) => edit('values', v)}
                  titleOf={(p) => p.title}
                  blank={() => ({ title: '', text: '' })}
                  fields={[
                    { key: 'title', label: 'Value' },
                    { key: 'text', label: 'Description', type: 'textarea', rows: 3 },
                  ]}
                />
              )}
              {tab === 'support' && (
                <ListEditor
                  noun="option"
                  items={draft.support}
                  onChange={(v) => edit('support', v)}
                  titleOf={(p) => p.title}
                  blank={() => ({ title: '', text: '', topic: 'General' })}
                  fields={[
                    { key: 'title', label: 'Title' },
                    { key: 'topic', label: 'Contact-form topic', hint: 'General, Partnership, Volunteering, Gathering, Donation or Media' },
                    { key: 'text', label: 'Description', type: 'textarea', rows: 3 },
                  ]}
                />
              )}
              {tab === 'stories' && (
                <ListEditor
                  noun="story"
                  items={draft.stories}
                  onChange={(v) => edit('stories', v)}
                  titleOf={(p) => `${p.published ? '' : '[Draft] '}${p.title}`}
                  blank={() => ({ title: '', date: new Date().toISOString().slice(0, 10), image: '', excerpt: '', body: '', published: false })}
                  fields={[
                    { key: 'title', label: 'Title' },
                    { key: 'date', label: 'Date', type: 'date' },
                    { key: 'image', label: 'Cover image', type: 'image' },
                    { key: 'excerpt', label: 'Short summary (shown on cards)', type: 'textarea', rows: 3 },
                    { key: 'body', label: 'Full story', type: 'textarea', rows: 10, hint: 'Leave a blank line between paragraphs.' },
                    { key: 'published', label: 'Published (visible on the website)', type: 'checkbox' },
                  ]}
                />
              )}
              {tab === 'events' && (
                <ListEditor
                  noun="event"
                  items={draft.events}
                  onChange={(v) => edit('events', v)}
                  titleOf={(p) => p.title}
                  empty="No events yet. The Events section stays hidden on the website until you add one."
                  blank={() => ({ title: '', date: new Date().toISOString().slice(0, 10), location: '', text: '', link: '' })}
                  fields={[
                    { key: 'title', label: 'Event name' },
                    { key: 'date', label: 'Date', type: 'date', hint: 'Past events are hidden automatically.' },
                    { key: 'location', label: 'Location' },
                    { key: 'link', label: 'Link (optional)', type: 'url' },
                    { key: 'text', label: 'Description', type: 'textarea', rows: 3 },
                  ]}
                />
              )}
              {tab === 'team' && (
                <ListEditor
                  noun="team member"
                  items={draft.team}
                  onChange={(v) => edit('team', v)}
                  titleOf={(p) => p.name}
                  empty="No team members yet. The Team section stays hidden on the website until you add one."
                  blank={() => ({ name: '', role: '', bio: '', image: '' })}
                  fields={[
                    { key: 'name', label: 'Name' },
                    { key: 'role', label: 'Role' },
                    { key: 'image', label: 'Photo', type: 'image' },
                    { key: 'bio', label: 'Short bio', type: 'textarea', rows: 3 },
                  ]}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 rounded-2xl border border-charcoal/10 bg-white p-5 sm:p-6">
      <h2 className="border-b-2 border-brand-500/30 pb-2 text-3xl text-brand-600">{title}</h2>
      {children}
    </section>
  )
}

/* ----------------------------------------------------------- messages */
function Messages({ onUnread }: { onUnread: (n: number) => void }) {
  const [list, setList] = useState<Message[] | null>(null)
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    api<Message[]>('/api/messages').then((m) => (setList(m), onUnread(m.filter((x) => !x.read).length)))
  }, [onUnread])

  const apply = (next: Message[]) => (setList(next), onUnread(next.filter((x) => !x.read).length))

  async function toggle(m: Message, read: boolean) {
    await api(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ read }) })
    apply(list!.map((x) => (x.id === m.id ? { ...x, read } : x)))
  }
  async function remove(m: Message) {
    if (!confirm('Delete this message?')) return
    await api(`/api/messages/${m.id}`, { method: 'DELETE' })
    apply(list!.filter((x) => x.id !== m.id))
  }

  if (!list) return <Loader2 className="mx-auto animate-spin text-brand-500" />
  if (!list.length) return <p className="rounded-xl border border-dashed border-charcoal/25 p-10 text-center text-stone">No messages yet. Enquiries from the website contact form will appear here.</p>

  return (
    <div className="space-y-2">
      {list.map((m) => (
        <div key={m.id} className={cx('rounded-xl border bg-white', m.read ? 'border-charcoal/10' : 'border-brand-500')}>
          <button
            className="flex w-full items-center gap-3 p-4 text-left"
            onClick={() => {
              setOpen(open === m.id ? null : m.id)
              if (!m.read) toggle(m, true)
            }}
          >
            <UserRound className={m.read ? 'text-stone/50' : 'text-brand-500'} size={20} />
            <div className="min-w-0 flex-1">
              <p className={cx('truncate', !m.read && 'font-bold')}>{m.name} <span className="font-normal text-stone">· {m.topic}</span></p>
              <p className="truncate text-sm text-stone">{m.message}</p>
            </div>
            <span className="shrink-0 text-xs text-stone">{formatDate(m.date)}</span>
          </button>
          {open === m.id && (
            <div className="space-y-3 border-t border-charcoal/10 p-4">
              <p className="whitespace-pre-wrap">{m.message}</p>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <a href={`mailto:${m.email}?subject=Re: ${m.topic} – Men Space Africa`} className="rounded-full bg-brand-500 px-4 py-1.5 font-semibold text-white hover:bg-brand-600">Reply to {m.email}</a>
                <button onClick={() => toggle(m, false)} className="font-semibold text-stone hover:text-ink">Mark unread</button>
                <button onClick={() => remove(m)} className="ml-auto inline-flex items-center gap-1 font-semibold text-red-600"><Trash2 size={14} /> Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------- media */
function Media() {
  const [files, setFiles] = useState<string[] | null>(null)
  const [url, setUrl] = useState('')
  const load = () => api<string[]>('/api/uploads').then(setFiles)
  useEffect(() => {
    load()
  }, [])

  async function remove(u: string) {
    if (!confirm('Delete this image? Pages using it will show a blank space.')) return
    await api(`/api/uploads/${u.split('/').pop()}`, { method: 'DELETE' })
    load()
  }

  return (
    <div className="space-y-6">
      <Card title="Upload a new image">
        <ImageField value={url} onChange={(v) => (setUrl(v), load())} />
        <p className="text-xs text-stone">JPG, PNG, WebP or GIF up to 8 MB. Copy the picture's link, or pick it later from any "Choose from library" button.</p>
      </Card>
      <Card title="Uploaded images">
        {!files ? (
          <Loader2 className="animate-spin text-brand-500" />
        ) : !files.length ? (
          <p className="text-sm text-stone">Nothing uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {files.map((u) => (
              <figure key={u} className="group relative overflow-hidden rounded-xl border border-charcoal/10">
                <img src={u} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                <button onClick={() => remove(u)} aria-label="Delete image" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-red-600 opacity-0 shadow transition group-hover:opacity-100 focus:opacity-100">
                  <Trash2 size={15} />
                </button>
              </figure>
            ))}
          </div>
        )}
      </Card>
      <p className="flex items-center gap-2 text-xs text-stone"><BookOpen size={14} /> Tip: resize very large photos to ~1600 px wide before uploading so pages load fast.</p>
    </div>
  )
}
