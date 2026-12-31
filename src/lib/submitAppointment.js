// The server function in api/appointment.js sends the email, so no key reaches the browser.
export async function submitAppointment(values) {
  const response = await fetch('/api/appointment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.ok) throw new Error('Request failed')
}
