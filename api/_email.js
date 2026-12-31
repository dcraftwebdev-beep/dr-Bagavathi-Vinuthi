// HTML for the appointment email. Tables and inline styles, because email apps ignore most CSS.
const SITE = 'https://www.drbagavathivinuthiuro.com'
const FONT = "Inter,'Segoe UI',Helvetica,Arial,sans-serif"

const escape = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const row = (label, value) => `
<tr>
  <td width="110" valign="top" style="padding:9px 10px 9px 0;border-bottom:1px solid #e3edf5;font-family:${FONT};font-size:13px;line-height:22px;color:#5b6b7d">${label}</td>
  <td valign="top" style="padding:9px 0;border-bottom:1px solid #e3edf5;font-family:${FONT};font-size:15px;line-height:22px;color:#0a1824;word-break:break-word">${value}</td>
</tr>`

const button = (href, label, filled) => `
<a href="${href}" style="display:block;padding:10px 6px;text-align:center;white-space:nowrap;border-radius:40px;border:1px solid #0b66b2;font-family:${FONT};font-size:15px;font-weight:600;text-decoration:none;background:${filled ? '#0b66b2' : '#ffffff'};color:${filled ? '#ffffff' : '#0b66b2'}">${label}</a>`

export function appointmentEmail({ name, email, phone, time, message }) {
  const safe = {
    name: escape(name),
    email: escape(email),
    phone: escape(phone),
    time: escape(time),
    message: escape(message || 'No message').replace(/\r?\n/g, '<br>'),
  }
  const tel = phone.replace(/[^\d+]/g, '')

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#e8f1f8">
<div style="display:none;max-height:0;overflow:hidden">${safe.name} would like an appointment (${safe.time}). Phone ${safe.phone}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e8f1f8">
<tr><td align="center" style="padding:8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:760px;background:#ffffff;border-radius:16px;overflow:hidden">
    <tr><td bgcolor="#0a4a82" style="padding:16px 18px;background:#0a4a82;background-image:linear-gradient(135deg,#0c5da3,#031c34)">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="padding-right:12px"><img src="${SITE}/images/email-avatar.png" width="44" height="44" alt="" style="display:block;border-radius:50%;border:2px solid #ffffff"></td>
        <td style="font-family:${FONT};color:#ffffff">
          <div style="font-size:18px;font-weight:600">Dr. M. Bagavathi Vinuthi</div>
          <div style="margin-top:2px;font-size:13px;color:#c3d3e2">MS, MCh (Urology) | MG Hospital, Thanjavur</div>
        </td>
      </tr></table>
      <div style="margin-top:14px;font-family:${FONT};font-size:21px;line-height:28px;font-weight:600;color:#ffffff">New appointment enquiry</div>
    </td></tr>
    <tr><td style="padding:6px 18px 0">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row('Name', safe.name)}
        ${row('Phone', `<a href="tel:${tel}" style="color:#0b66b2;text-decoration:none">${safe.phone}</a>`)}
        ${row('Email', `<a href="mailto:${safe.email}" style="color:#0b66b2;text-decoration:none">${safe.email}</a>`)}
        ${row('Preferred time', safe.time)}
        ${row('Message', safe.message)}
      </table>
    </td></tr>
    <tr><td style="padding:14px 18px 6px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:360px"><tr>
        <td width="50%" style="padding:0 5px 8px 0">${button(`tel:${tel}`, 'Call patient', true)}</td>
        <td width="50%" style="padding:0 0 8px 5px">${button(`mailto:${safe.email}?subject=${encodeURIComponent('Your appointment enquiry')}`, 'Reply by email', false)}</td>
      </tr></table>
    </td></tr>
    <tr><td style="padding:10px 18px 14px;border-top:1px solid #e3edf5;font-family:${FONT};font-size:12px;line-height:18px;color:#5b6b7d">
      Sent from the appointment form at <a href="${SITE}" style="color:#0b66b2">drbagavathivinuthiuro.com</a>. Contains patient information.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`
}
