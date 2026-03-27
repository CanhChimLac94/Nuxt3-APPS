import { z } from 'zod'
import { randomUUID } from 'node:crypto'
import { questions } from '../../../data/questions'
import { mbtiTypes } from '../../../data/mbti-types'
import { calculateDimensionScores, deriveType } from '../../../utils/scoring'
import { sessions, results } from '../../utils/storage'
import type { MbtiResult, TestSession } from '../../../types'

const submitSchema = z.object({
	answers: z
		.record(
			z.coerce.number().int().positive(),
			z.number().int().min(1).max(5),
		)
		.refine((obj) => Object.keys(obj).length >= 1, {
			message: 'At least one answer is required.',
		}),
})

export default defineEventHandler(async (event) => {
	const body = await readBody(event)

	const parsed = submitSchema.safeParse(body)
	if (!parsed.success) {
		throw createError({
			statusCode: 400,
			statusMessage: 'Invalid request body.',
			data: parsed.error.flatten(),
		})
	}

	const { answers } = parsed.data
	const activeQuestions = questions.filter((q) => q.active)

	const scores = calculateDimensionScores(activeQuestions, answers as Record<number, number>)
	const type = deriveType(scores)
	const typeData = mbtiTypes[type]

	if (!typeData) {
		throw createError({ statusCode: 500, statusMessage: 'Scoring error: unknown type.' })
	}

	const sessionId = randomUUID()
	const resultId = randomUUID()
	const now = new Date().toISOString()

	const session: TestSession = {
		id: sessionId,
		userId: null,
		startedAt: now,
		completedAt: now,
		answers: answers as Record<number, number>,
	}

	const result: MbtiResult = {
		id: resultId,
		sessionId,
		type,
		scoresByDimension: scores,
		summary: typeData.summary,
		detail: typeData.detail,
		strengths: typeData.strengths,
		weaknesses: typeData.weaknesses,
		dos: typeData.dos,
		donts: typeData.donts,
		careers: typeData.careers,
		relationships: typeData.relationships,
		famousExamples: typeData.famousExamples,
		compatibleTypes: typeData.compatibleTypes,
		completedAt: now,
	}

	sessions.set(sessionId, session)
	results.set(resultId, result)

	return result
})
