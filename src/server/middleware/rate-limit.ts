interface RateEntry {
  count: number
  resetAt: number
}

const store = new Map<string, RateEntry>()
const MAX_REQUESTS = 10
const WINDOW_MS = 60_000 // 1 minute

export default defineEventHandler((event) => {
  if (!event.path.startsWith('/api/test/submit')) return

  const ip =
	getRequestIP(event, { xForwardedFor: true }) ??
	event.node.req.socket?.remoteAddress ??
	'unknown'

  const now = Date.now()
  const entry = store.get(ip)

  if (!entry || now > entry.resetAt) {
	store.set(ip, { count: 1, resetAt: now + WINDOW_MS })
	return
  }

  if (entry.count >= MAX_REQUESTS) {
	throw createError({
  	statusCode: 429,
  	statusMessage: 'Too many requests. Please wait a minute before submitting again.',
	})
  }

  entry.count++
})
