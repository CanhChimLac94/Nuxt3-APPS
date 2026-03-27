import { defineStore } from 'pinia'
import type { MbtiResult, Question } from '~/types'
import { calculateDimensionScores, deriveType } from '~/utils/scoring'

const STORAGE_KEY = 'mbti_test_session'
const QUESTIONS_PER_PAGE = 6

export const useTestStore = defineStore('test', {
  state: () => ({
	questions: [] as Question[],
	answers: {} as Record<number, number>,
	currentPage: 0,
	sessionId: null as string | null,
	result: null as MbtiResult | null,
	isLoading: false,
	isSubmitting: false,
	error: null as string | null,
  }),

  getters: {
	activeQuestions: (state): Question[] =>
  	state.questions.filter((q) => q.active),

	totalPages: (state): number => {
  	const active = state.questions.filter((q) => q.active)
  	return Math.ceil(active.length / QUESTIONS_PER_PAGE)
	},

	currentPageQuestions: (state): Question[] => {
  	const active = state.questions.filter((q) => q.active)
  	const start = state.currentPage * QUESTIONS_PER_PAGE
  	return active.slice(start, start + QUESTIONS_PER_PAGE)
	},

	answeredCount: (state): number => Object.keys(state.answers).length,

	totalQuestions: (state): number =>
  	state.questions.filter((q) => q.active).length,

	progress: (state): number => {
  	const total = state.questions.filter((q) => q.active).length
  	if (total === 0) return 0
  	return Math.round((Object.keys(state.answers).length / total) * 100)
	},

	isCurrentPageComplete: (state): boolean => {
  	const active = state.questions.filter((q) => q.active)
  	const start = state.currentPage * QUESTIONS_PER_PAGE
  	const pageQs = active.slice(start, start + QUESTIONS_PER_PAGE)
  	return pageQs.every((q) => state.answers[q.id] !== undefined)
	},

	isAllAnswered: (state): boolean => {
  	const active = state.questions.filter((q) => q.active)
  	return active.every((q) => state.answers[q.id] !== undefined)
	},

	isFirstPage: (state): boolean => state.currentPage === 0,

	isLastPage: (state): boolean => {
  	const active = state.questions.filter((q) => q.active)
  	const total = Math.ceil(active.length / QUESTIONS_PER_PAGE)
  	return state.currentPage >= total - 1
	},
  },

  actions: {
	setQuestions(questions: Question[]) {
  	this.questions = questions
	},

	setAnswer(questionId: number, score: number) {
  	this.answers[questionId] = score
  	this.saveToStorage()
	},

	nextPage() {
  	if (!this.isLastPage) this.currentPage++
	},

	prevPage() {
  	if (!this.isFirstPage) this.currentPage--
	},

	goToPage(page: number) {
  	this.currentPage = page
	},

	async submitTest() {
  	if (!this.isAllAnswered) {
    	this.error = 'Please answer all questions before submitting.'
    	return null
  	}

  	this.isSubmitting = true
  	this.error = null

  	try {
    	const data = await $fetch<MbtiResult>('/api/test/submit', {
      	method: 'POST',
      	body: {
        	answers: this.answers,
      	},
    	})
    	this.result = data
    	this.sessionId = data.sessionId
    	this.clearStorage()
    	return data
  	}
  	catch (err: unknown) {
    	const message = err instanceof Error ? err.message : 'Submission failed. Please try again.'
    	this.error = message
    	return null
  	}
  	finally {
    	this.isSubmitting = false
  	}
	},

	async fetchResult(id: string) {
  	this.isLoading = true
  	this.error = null
  	try {
    	const data = await $fetch<MbtiResult>(`/api/result/${id}`)
    	this.result = data
    	return data
  	}
  	catch {
    	this.error = 'Result not found. It may have expired.'
    	return null
  	}
  	finally {
    	this.isLoading = false
  	}
	},

	// Client-side only scoring (used as preview / offline fallback)
	calculatePreview(): MbtiResult | null {
  	if (Object.keys(this.answers).length === 0) return null
  	const active = this.questions.filter((q) => q.active)
  	const scores = calculateDimensionScores(active, this.answers)
  	const type = deriveType(scores)

  	return {
    	id: 'preview',
    	sessionId: 'preview',
    	type,
    	scoresByDimension: scores,
    	summary: '',
    	detail: '',
    	strengths: [],
    	weaknesses: [],
    	dos: [],
    	donts: [],
    	careers: [],
    	relationships: '',
    	famousExamples: [],
    	compatibleTypes: [],
    	completedAt: new Date().toISOString(),
  	}
	},

	saveToStorage() {
  	if (import.meta.client) {
    	try {
      	localStorage.setItem(
        	STORAGE_KEY,
        	JSON.stringify({
          	answers: this.answers,
          	currentPage: this.currentPage,
          	sessionId: this.sessionId,
        	}),
      	)
    	}
    	catch {}
  	}
	},

	loadFromStorage() {
  	if (import.meta.client) {
    	try {
      	const raw = localStorage.getItem(STORAGE_KEY)
      	if (!raw) return
      	const saved = JSON.parse(raw)
      	if (saved.answers) this.answers = saved.answers
      	if (typeof saved.currentPage === 'number') this.currentPage = saved.currentPage
      	if (saved.sessionId) this.sessionId = saved.sessionId
    	}
    	catch {}
  	}
	},

	clearStorage() {
  	if (import.meta.client) {
    	try {
      	localStorage.removeItem(STORAGE_KEY)
    	}
    	catch {}
  	}
	},

	reset() {
  	this.answers = {}
  	this.currentPage = 0
  	this.sessionId = null
  	this.result = null
  	this.error = null
  	this.clearStorage()
	},
  },
})
