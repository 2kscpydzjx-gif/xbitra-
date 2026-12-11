const maxBodyLength = 2048
const defaultOrigin = 'https://2kscpydzjx-gif.github.io'

function applicationFrom(body: unknown) {
  if (!body || typeof body !== 'object') return

  const data = body as Record<string, unknown>
  const { age } = data
  const lastName = cleanText(data.lastName, 100)
  const firstName = cleanText(data.firstName, 100)
  const phone = cleanText(data.phone, 32)
  const email = cleanText(data.email, 254)

  if (!lastName || !firstName || !phone || !email) return
  if (typeof age !== 'number' || !Number.isInteger(age) || age < 1 || age > 130) return
  if (!/^\+?[\d .()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) return
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) return

  return { lastName, firstName, age, phone, email }
}

function cleanText(value: unknown, limit: number) {
  if (typeof value !== 'string') return
  const text = value.trim()
  if (text && text.length <= limit && !/[\r\n]/.test(text)) return text
}

export default {
  async fetch(request: Request) {
    const origin = process.env.APPLICATION_ORIGIN || defaultOrigin
    if (request.headers.get('origin') !== origin) return new Response(null, { status: 403 })

    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    }
    const reply = (status: number) => new Response(null, { status, headers })

    if (request.method === 'OPTIONS') return reply(204)
    if (request.method !== 'POST') return reply(405)
    if (request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
      return reply(415)
    }

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim()
    if (!token || !chatId) return reply(503)

    let application: ReturnType<typeof applicationFrom>
    try {
      if (Number(request.headers.get('content-length')) > maxBodyLength) return reply(413)
      const body = await request.text()
      if (body.length > maxBodyLength) return reply(413)
      application = applicationFrom(JSON.parse(body))
    } catch {
      return reply(400)
    }
    if (!application) return reply(400)

    const { lastName, firstName, age, phone, email } = application
    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: [
            'Nová přihláška do kurzu Xbitra',
            '',
            `Příjmení a jméno: ${lastName} ${firstName}`,
            `Věk: ${age}`,
            `Telefon: ${phone}`,
            `E-mail: ${email}`,
          ].join('\n'),
          link_preview_options: { is_disabled: true },
        }),
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      })
      if (response.ok && (await response.json()).ok === true) return reply(204)
      console.error('Telegram rejected an Xbitra application', response.status)
    } catch {
      console.error('Telegram delivery failed for an Xbitra application')
    }
    return reply(502)
  },
}
