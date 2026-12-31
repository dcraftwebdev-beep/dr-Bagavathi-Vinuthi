// Vercel serverless function: emails an appointment enquiry through Resend.
// Environment variables: RESEND_API_KEY, APPOINTMENT_TO, APPOINTMENT_FROM (optional).

import { appointmentEmail } from './_email.js'

const clean = (value, max = 200) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false })

  const body = req.body && typeof req.body === 'object' ? req.body : {}
  // Honeypot: only bots fill this, so accept and drop.
  if (clean(body.botcheck)) return res.status(200).json({ ok: true })

  const name = clean(body.name, 100).replace(/\s+/g, ' ')
  const email = clean(body.email, 150)
  const phone = clean(body.phone, 30)
  const time = clean(body.time, 30)
  const message = clean(body.message, 2000)

  const valid =
    name.length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) &&
    /^\d{10,13}$/.test(phone.replace(/[\s()+-]/g, '')) &&
    time
  if (!valid) return res.status(400).json({ ok: false })

  const { RESEND_API_KEY, APPOINTMENT_TO, APPOINTMENT_FROM } = process.env
  if (!RESEND_API_KEY || !APPOINTMENT_TO) {
    console.error('Appointment email is not configured: set RESEND_API_KEY and APPOINTMENT_TO')
    return res.status(500).json({ ok: false })
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: APPOINTMENT_FROM || 'Website appointments <onboarding@resend.dev>',
      to: APPOINTMENT_TO.split(',').map((address) => address.trim()),
      reply_to: email,
      subject: `New appointment enquiry from ${name}`,
      html: appointmentEmail({ name, email, phone, time, message }),
      text: [
        `Full name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Preferred time: ${time}`,
        '',
        'Message:',
        message || 'No message',
      ].join('\n'),
    }),
  })

  if (!response.ok) {
    console.error('Resend rejected the email', response.status, await response.text())
    return res.status(502).json({ ok: false })
  }
  return res.status(200).json({ ok: true })
}
