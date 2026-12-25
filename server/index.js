import 'dotenv/config'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const { PORT = 3001, SMTP_HOST, SMTP_PORT = 587, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM, CORS_ORIGIN, TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM, SMS_TO } = process.env
const smsConfigured = Boolean(TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_FROM && SMS_TO)
const mailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && CONTACT_TO)

const app = express()
app.set('trust proxy', 1)
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({ origin: CORS_ORIGIN ? CORS_ORIGIN.split(',') : false }))
app.use(express.json({ limit: '20kb' }))

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const clean = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false,
  message: { ok: false, error: 'Too many messages. Please try again in a few minutes.' },
})

let transporter
const getTransport = () =>
  (transporter ??= nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } }))

app.get('/api/health', (_req, res) => res.json({ ok: true, mailConfigured, smsConfigured }))

app.post('/api/contact', limiter, async (req, res) => {
  const b = req.body ?? {}
  // Spam protection: honeypot filled, or submitted impossibly fast. Silently accept-looking would
  // be a false success, so we return a generic rejection instead.
  if (b.website) {
    return res.status(400).json({ ok: false, error: 'Submission rejected.' })
  }
  const name = clean(b.name, 100) || 'Anonymous', email = clean(b.email, 200).toLowerCase(), subject = clean(b.subject, 150) || 'New message from portfolio'
  const message = String(b.message ?? '').trim().slice(0, 4000)
  const fields = {}
    if (email && !EMAIL_RE.test(email)) fields.email = 'Enter a valid email address.'
    if (!message) fields.message = 'Please type a message.'
  if (Object.keys(fields).length) return res.status(422).json({ ok: false, error: 'Please fix the highlighted fields.', fields })

  if (!mailConfigured && !smsConfigured) {
    console.error('Contact form used but neither SMTP nor Twilio SMS is configured (see server/.env.example).')
    return res.status(503).json({ ok: false, error: 'The contact service is not configured yet. Please email me directly.' })
  }
  const sendMail = async () => {
    const info = await getTransport().sendMail({
      from: CONTACT_FROM || SMTP_USER, to: CONTACT_TO, ...(email ? { replyTo: `"${name.replace(/"/g, '')}" <${email}>` } : {}),
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><b>From:</b> ${esc(name)} &lt;${esc(email)}&gt;</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    })
    if (!info.accepted?.length) throw new Error('No recipient accepted the message')
  }
  const sendSms = async () => {
    const body = new URLSearchParams({ To: SMS_TO, From: TWILIO_FROM, Body: `Portfolio msg from ${name} (${email || "no email"}): ${message}`.slice(0, 600) })
    const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`, {
      method: 'POST', body,
      headers: { Authorization: 'Basic ' + Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64') },
    })
    if (!r.ok) throw new Error('Twilio ' + r.status + ' ' + (await r.text()).slice(0, 200))
  }
  const jobs = []
  if (mailConfigured) jobs.push(sendMail())
  if (smsConfigured) jobs.push(sendSms())
  const res2 = await Promise.allSettled(jobs)
  res2.filter((r) => r.status === 'rejected').forEach((r) => console.error('Delivery failed:', r.reason?.message))
  if (res2.some((r) => r.status === 'fulfilled')) return res.json({ ok: true })
  return res.status(502).json({ ok: false, error: 'Message could not be delivered. Please try again later or email me directly.' })
})

// Serve the built frontend in production (single-service deploy).
const dist = path.resolve(__dirname, '../dist')
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { maxAge: '7d', index: false }))
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}
app.use('/api', (_req, res) => res.status(404).json({ ok: false, error: 'Not found' }))
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({ ok: false, error: err.type === 'entity.parse.failed' ? 'Invalid request.' : 'Server error.' })
})

app.listen(PORT, () => console.log(`API on :${PORT} — mail ${mailConfigured ? 'configured' : 'NOT configured'}`))
