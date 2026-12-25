import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { contact, social } from '../config/portfolio'
import { GithubGlyph, LinkedinGlyph } from '../lib/icons'
import { Reveal, Section } from './ui'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const empty = { name: '', email: '', subject: '', message: '', website: '' } // `website` = honeypot

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Subject must be at least 3 characters.'
  if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
  return e
}

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', msg: '' })
  const openedAt = useRef(Date.now())
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }) }

  async function submit(e) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus({ state: 'loading', msg: '' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, elapsedMs: Date.now() - openedAt.current }),
      })
      const data = await res.json().catch(() => ({}))
      // Success is shown ONLY when the server confirms the mail was accepted.
      if (res.ok && data.ok === true) {
        setStatus({ state: 'success', msg: 'Message sent. I will get back to you soon.' })
        setV(empty); openedAt.current = Date.now()
      } else {
        setStatus({ state: 'error', msg: data.error || 'Could not send your message. Please try again or email me directly.' })
        if (data.fields) setErrors(data.fields)
      }
    } catch {
      setStatus({ state: 'error', msg: 'Network error — the message was NOT sent. Please try again or email me directly.' })
    }
  }

  const field = 'w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white placeholder-zinc-600 outline-none transition focus:border-neon/70 focus:bg-white/[0.07] aria-[invalid=true]:border-red-400/70'
  const Field = ({ id, label, type = 'text', area }) => {
    const P = area ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={id} className="mb-2 block text-sm text-zinc-400">{label}</label>
        <P id={id} name={id} type={area ? undefined : type} rows={area ? 6 : undefined} value={v[id]} onChange={set(id)} className={field}
          aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} autoComplete={id === 'name' ? 'name' : id === 'email' ? 'email' : 'off'} maxLength={area ? 4000 : 200} />
        {errors[id] && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-red-400">{errors[id]}</p>}
      </div>
    )
  }

  return (
    <Section id="contact" tone="dark" eyebrow="Contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.98]">
            Have a Project in Mind? <span className="text-neon">Let's Build It Together.</span>
          </h2>
          <div className="mt-10 space-y-3">
            <a href={social.email} className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-neon/50"><Mail className="text-neon" /><span><span className="block text-xs text-zinc-500">Email</span>{contact.email}</span></a>
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-neon/50"><span className="text-neon"><GithubGlyph size={24} /></span><span><span className="block text-xs text-zinc-500">GitHub</span>github.com/sanjay-purty</span></a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-neon/50"><span className="text-neon"><LinkedinGlyph size={24} /></span><span><span className="block text-xs text-zinc-500">LinkedIn</span>linkedin.com/in/sanjay-purty05</span></a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2"><Field id="name" label="Name" /><Field id="email" label="Email" type="email" /></div>
            <Field id="subject" label="Subject" />
            <Field id="message" label="Message" area />
            {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={v.website} onChange={set('website')} /></label>
            </div>
            <button type="submit" disabled={status.state === 'loading'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-neon px-6 py-4 font-medium text-black transition hover:shadow-[0_0_32px_rgba(57,255,136,0.45)] disabled:opacity-60 sm:w-auto">
              {status.state === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={17} /> Send Message</>}
            </button>
            <div aria-live="polite" className="min-h-6">
              {status.state === 'success' && <p className="flex items-center gap-2 text-neon"><CheckCircle2 size={18} />{status.msg}</p>}
              {status.state === 'error' && <p className="flex items-start gap-2 text-red-400"><AlertCircle size={18} className="mt-0.5 shrink-0" />{status.msg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
