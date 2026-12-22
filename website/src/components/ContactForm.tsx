import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { api } from '../lib/api'
import { cx } from './ui'

const topics = ['General', 'Partnership', 'Volunteering', 'Gathering', 'Donation', 'Media']

const input =
  'w-full rounded-xl border-2 border-charcoal/10 bg-white px-4 py-3 text-ink placeholder:text-stone/60 transition-colors focus:border-brand-500 focus:outline-none'

export function ContactForm({ topic, onTopic }: { topic: string; onTopic: (t: string) => void }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setState('sending')
    setError('')
    try {
      await api('/api/messages', { method: 'POST', body: JSON.stringify({ ...data, topic }) })
      setState('done')
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setState('idle')
    }
  }

  if (state === 'done') {
    return (
      <div className="grid place-items-center rounded-3xl bg-white p-10 text-center shadow-xl shadow-brand-500/10">
        <CheckCircle2 className="text-brand-500" size={56} />
        <h3 className="mt-4 text-4xl">Thank you</h3>
        <p className="mt-2 max-w-sm text-stone">Your message has reached us. A member of the Men Space Africa team will get back to you soon.</p>
        <button className="mt-6 text-sm font-semibold text-brand-600 underline" onClick={() => setState('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-6 shadow-xl shadow-brand-500/10 sm:p-8">
      <div>
        <span className="mb-2 block text-sm font-semibold text-ink">I'd like to…</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
          {topics.map((t) => (
            <button
              type="button"
              key={t}
              role="radio"
              aria-checked={topic === t}
              onClick={() => onTopic(t)}
              className={cx(
                'rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-colors',
                topic === t ? 'border-brand-500 bg-brand-500 text-white' : 'border-charcoal/15 text-charcoal hover:border-brand-400',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          Your name
          <input name="name" required maxLength={120} autoComplete="name" className={cx(input, 'mt-1.5 font-normal')} placeholder="Jane Doe" />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Email
          <input name="email" type="email" required maxLength={160} autoComplete="email" className={cx(input, 'mt-1.5 font-normal')} placeholder="you@example.com" />
        </label>
      </div>
      {/* honeypot – hidden from people, bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="block text-sm font-semibold text-ink">
        Message
        <textarea name="message" required rows={5} maxLength={4000} className={cx(input, 'mt-1.5 resize-y font-normal')} placeholder="Tell us how you'd like to be involved…" />
      </label>
      {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
      <button
        disabled={state === 'sending'}
        className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 disabled:opacity-60"
      >
        {state === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        Send message
      </button>
    </form>
  )
}
