export function buildWhatsAppLink({ phoneE164, message }) {
  const normalized = String(phoneE164 || '').replace(/[^\d]/g, '')
  const text = encodeURIComponent(message || '')
  return `https://wa.me/${normalized}?text=${text}`
}

export function buildMailtoLink({ to, subject, body }) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const qs = params.toString()
  return `mailto:${to || ''}${qs ? `?${qs}` : ''}`
}

