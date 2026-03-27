import type { MbtiResult, TestSession } from '@/types'

// In-memory store for demo purposes.
// For production: replace with PostgreSQL via drizzle-orm or prisma.
export const sessions = new Map<string, TestSession>()
export const results = new Map<string, MbtiResult>()
