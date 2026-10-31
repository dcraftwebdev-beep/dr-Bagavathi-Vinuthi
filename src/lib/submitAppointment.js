// Set VITE_APPOINTMENT_ENDPOINT to a form backend (Formspree, Getform, own API).
// Without it the form validates and shows success but sends nothing.
const endpoint = import.meta.env.VITE_APPOINTMENT_ENDPOINT

export async function submitAppointment(values) {
  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 700))
    return { ok: true }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  })
  if (!response.ok) throw new Error('Request failed')
  return { ok: true }
}
