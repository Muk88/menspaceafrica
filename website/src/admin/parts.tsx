import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, ImagePlus, Loader2, Plus, Trash2, Upload, X } from 'lucide-react'
import { api, uid } from '../lib/api'
import { cx, iconNames, Icon } from '../components/ui'

export type FieldDef = {
  key: string
  label: string
  type?: 'text' | 'textarea' | 'date' | 'image' | 'checkbox' | 'icon' | 'url' | 'email'
  hint?: string
  rows?: number
}

const inputCls =
  'w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 text-sm text-ink placeholder:text-stone/50 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20'

/* ---- dotted-path helpers: "contact.email", "whoWeAre.1" ---- */
export function getPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o == null ? o : (o as Record<string, unknown>)[k]), obj)
}
export function setPath<T>(obj: T, path: string, value: unknown): T {
  const [head, ...rest] = path.split('.')
  const clone: unknown = Array.isArray(obj) ? [...obj] : { ...(obj as object) }
  const rec = clone as Record<string, unknown>
  rec[head] = rest.length ? setPath(rec[head] ?? (/^\d+$/.test(rest[0]) ? [] : {}), rest.join('.'), value) : value
  return clone as T
}

/* ---- a single field ---- */
export function Field({ def, value, onChange }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  const v = (value ?? '') as string
  const id = useRef(uid()).current
  return (
    <div className={def.type === 'checkbox' ? 'flex items-center gap-2' : ''}>
      <label htmlFor={id} className={cx('text-sm font-semibold text-ink', def.type !== 'checkbox' && 'mb-1 block')}>
        {def.label}
      </label>
      {def.type === 'textarea' ? (
        <textarea id={id} rows={def.rows ?? 4} value={v} onChange={(e) => onChange(e.target.value)} className={inputCls} />
      ) : def.type === 'image' ? (
        <ImageField value={v} onChange={onChange} />
      ) : def.type === 'icon' ? (
        <div className="flex flex-wrap gap-2">
          {iconNames.filter((n) => n !== 'give').map((n) => (
            <button
              type="button"
              key={n}
              title={n}
              onClick={() => onChange(n)}
              className={cx('grid h-10 w-10 place-items-center rounded-lg border', v === n ? 'border-brand-500 bg-brand-500 text-white' : 'border-charcoal/20 hover:border-brand-400')}
            >
              <Icon name={n} size={18} />
            </button>
          ))}
        </div>
      ) : def.type === 'checkbox' ? (
        <input id={id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-brand-500" />
      ) : (
        <input
          id={id}
          type={def.type === 'date' ? 'date' : def.type === 'email' ? 'email' : 'text'}
          value={v}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}
      {def.hint && <p className="mt-1 text-xs text-stone">{def.hint}</p>}
    </div>
  )
}

/* ---- image upload / picker ---- */
const builtIn = ['/images/man-smile.webp', '/images/man-portrait.webp', '/images/man-tears.webp', '/images/man-thinking.webp']

export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [pick, setPick] = useState(false)
  const file = useRef<HTMLInputElement>(null)

  async function upload(f?: File) {
    if (!f) return
    setBusy(true)
    setErr('')
    try {
      const fd = new FormData()
      fd.append('file', f)
      const r = await api<{ url: string }>('/api/upload', { method: 'POST', body: fd })
      onChange(r.url)
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setBusy(false)
      if (file.current) file.current.value = ''
    }
  }

  return (
    <div className="flex gap-3">
      <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-charcoal/30 bg-mist">
        {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="text-stone/50" />}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Image URL or upload…" className={inputCls} />
        <div className="flex flex-wrap items-center gap-2">
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => upload(e.target.files?.[0])} />
          <button type="button" onClick={() => file.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg bg-charcoal px-3 py-1.5 text-xs font-semibold text-white hover:bg-ink">
            {busy ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />} Upload
          </button>
          <button type="button" onClick={() => setPick(true)} className="rounded-lg border border-charcoal/20 px-3 py-1.5 text-xs font-semibold hover:border-brand-500">
            Choose from library
          </button>
          {value && (
            <button type="button" onClick={() => onChange('')} className="text-xs font-semibold text-red-600 hover:underline">
              Remove
            </button>
          )}
        </div>
        {err && <p className="text-xs font-semibold text-red-600">{err}</p>}
      </div>
      {pick && <Library onClose={() => setPick(false)} onPick={(u) => (onChange(u), setPick(false))} />}
    </div>
  )
}

function Library({ onClose, onPick }: { onClose: () => void; onPick: (u: string) => void }) {
  const [files, setFiles] = useState<string[]>([])
  useEffect(() => {
    api<string[]>('/api/uploads').then(setFiles).catch(() => {})
  }, [])
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/60 p-4" onClick={onClose}>
      <div className="max-h-[80vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-5" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-3xl">Image library</h3>
          <button onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {[...files, ...builtIn].map((u) => (
            <button key={u} onClick={() => onPick(u)} className="aspect-square overflow-hidden rounded-xl border-2 border-transparent hover:border-brand-500">
              <img src={u} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---- repeatable list (programs, stories, events, …) ---- */
export function ListEditor<T extends { id: string }>({
  items,
  onChange,
  fields,
  titleOf,
  blank,
  noun,
  empty,
}: {
  items: T[]
  onChange: (items: T[]) => void
  fields: FieldDef[]
  titleOf: (item: T) => string
  blank: () => Omit<T, 'id'>
  noun: string
  empty?: ReactNode
}) {
  const [open, setOpen] = useState<string | null>(null)
  const update = (i: number, patch: Partial<T>) => onChange(items.map((it, x) => (x === i ? { ...it, ...patch } : it)))
  const move = (i: number, d: number) => {
    const next = [...items]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    onChange(next)
  }

  return (
    <div className="space-y-3">
      {!items.length && <div className="rounded-xl border border-dashed border-charcoal/25 p-8 text-center text-sm text-stone">{empty ?? `No ${noun}s yet.`}</div>}
      {items.map((it, i) => (
        <div key={it.id} className="overflow-hidden rounded-xl border border-charcoal/15 bg-white">
          <div className="flex items-center gap-2 p-3">
            <button className="flex flex-1 items-center gap-2 text-left" onClick={() => setOpen(open === it.id ? null : it.id)} aria-expanded={open === it.id}>
              <ChevronDown size={18} className={cx('transition-transform', open === it.id && 'rotate-180')} />
              <span className="truncate font-semibold text-ink">{titleOf(it) || `Untitled ${noun}`}</span>
            </button>
            <button disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" className="rounded p-1.5 hover:bg-mist disabled:opacity-30"><ArrowUp size={16} /></button>
            <button disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down" className="rounded p-1.5 hover:bg-mist disabled:opacity-30"><ArrowDown size={16} /></button>
            <button
              onClick={() => confirm(`Delete this ${noun}?`) && onChange(items.filter((_, x) => x !== i))}
              aria-label="Delete"
              className="rounded p-1.5 text-red-600 hover:bg-red-50"
            >
              <Trash2 size={16} />
            </button>
          </div>
          {open === it.id && (
            <div className="grid gap-4 border-t border-charcoal/10 bg-cream/50 p-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.key} className={cx((f.type === 'textarea' || f.type === 'image' || f.type === 'icon') && 'sm:col-span-2')}>
                  <Field def={f} value={(it as Record<string, unknown>)[f.key]} onChange={(v) => update(i, { [f.key]: v } as Partial<T>)} />
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <button
        onClick={() => {
          const item = { ...blank(), id: uid() } as T
          onChange([...items, item])
          setOpen(item.id)
        }}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
      >
        <Plus size={16} /> Add {noun}
      </button>
    </div>
  )
}
