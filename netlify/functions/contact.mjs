// Netlify Function: POST /api/contact  (same logic as server/index.js, secrets come from Netlify env vars)
import nodemailer from 'nodemailer'

const { SMTP_HOST, SMTP_PORT = 587, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM, TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM, SMS_TO } = process.env
const mailConfigured = () => Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && CONTACT_TO)
const smsConfigured = () => Boolean(TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_FROM && SMS_TO)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const clean = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

// best-effort rate limit (per warm function instance): 30 per 15 min per IP
const hits = new Map()
const limited = (ip) => {
  const now = Date.now(), win = 15 * 60 * 1000
  const arr = (hits.get(ip) || []).filter((t) => now - t < win)
  arr.push(now); hits.set(ip, arr)
  return arr.length > 30
}

export default async (req, context) => {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'Method not allowed' })
  if (limited(context?.ip || 'unknown')) return json(429, { ok: false, error: 'Too many messages. Please try again in a few minutes.' })
  let b
  try { b = await req.json() } catch { return json(400, { ok: false, error: 'Invalid request.' }) }
  b ??= {}
  if (b.website) return json(400, { ok: false, error: 'Submission rejected.' })

  const name = clean(b.name, 100) || 'Anonymous', email = clean(b.email, 200).toLowerCase(), subject = clean(b.subject, 150) || 'New message from portfolio'
  const message = String(b.message ?? '').trim().slice(0, 4000)
  const fields = {}
  if (email && !EMAIL_RE.test(email)) fields.email = 'Enter a valid email address.'
  if (!message) fields.message = 'Please type a message.'
  if (Object.keys(fields).length) return json(422, { ok: false, error: 'Please fix the highlighted fields.', fields })
  if (!mailConfigured() && !smsConfigured()) return json(503, { ok: false, error: 'The contact service is not configured yet. Please email me directly.' })

  const sendMail = async () => {
    const t = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } })
    const info = await t.sendMail({
      from: CONTACT_FROM || SMTP_USER, to: CONTACT_TO, ...(email ? { replyTo: `"${name.replace(/"/g, '')}" <${email}>` } : {}),
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><b>From:</b> ${esc(name)} &lt;${esc(email)}&gt;</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    })
    if (!info.accepted?.length) throw new Error('No recipient accepted the message')
  }
  const sendSms = async () => {
    const body = new URLSearchParams({ To: SMS_TO, From: TWILIO_FROM, Body: `Portfolio msg from ${name} (${email || 'no email'}): ${message}`.slice(0, 600) })
    const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`, {
      method: 'POST', body, headers: { Authorization: 'Basic ' + Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64') },
    })
    if (!r.ok) throw new Error('Twilio ' + r.status)
  }
  const jobs = []
  if (mailConfigured()) jobs.push(sendMail())
  if (smsConfigured()) jobs.push(sendSms())
  const res = await Promise.allSettled(jobs)
  res.filter((r) => r.status === 'rejected').forEach((r) => console.error('Delivery failed:', r.reason?.message))
  if (res.some((r) => r.status === 'fulfilled')) return json(200, { ok: true })
  return json(502, { ok: false, error: 'Message could not be delivered. Please try again later or email me directly.' })
}

export const config = { path: '/api/contact' }
