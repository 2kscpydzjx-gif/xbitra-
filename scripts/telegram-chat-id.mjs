const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
const owner = process.argv[2]?.replace(/^@/, '').toLowerCase()

if (!token) {
  console.error('Nastavte TELEGRAM_BOT_TOKEN v místním souboru .env.local.')
  process.exit(1)
}

async function telegram(method, body) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  })
  const payload = await response.json()
  if (!response.ok || !payload.ok) throw new Error('Telegram API request failed')
  return payload.result
}

try {
  const bot = await telegram('getMe', {})
  if (bot.username?.toLowerCase() !== 'xbitra_bot') {
    console.error('Tento token nepatří botovi @Xbitra_bot.')
    process.exit(1)
  }

  const updates = await telegram('getUpdates', { allowed_updates: ['message'], timeout: 0 })
  const chats = new Map()
  for (const { message } of updates) {
    const chat = message?.chat
    if (chat?.type !== 'private' || !/^\/start(?:\s|$)/.test(message.text ?? '')) continue
    if (!owner || chat.username?.toLowerCase() === owner) chats.set(chat.id, chat)
  }

  if (!chats.size) {
    console.error('Ve svém soukromém chatu s @Xbitra_bot odešlete /start a spusťte příkaz znovu.')
    process.exitCode = 1
  } else {
    for (const chat of chats.values()) {
      console.log(`${chat.username ? '@' + chat.username : chat.first_name}\tTELEGRAM_CHAT_ID=${chat.id}`)
    }
  }
} catch {
  console.error('Telegram ID se nepodařilo načíst. Ověřte token a dostupnost Telegram Bot API.')
  process.exitCode = 1
}
