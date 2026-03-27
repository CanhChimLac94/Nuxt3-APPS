export type Dimension = 'EI' | 'SN' | 'TF' | 'JP'

export type MbtiType =
  | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
  | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP'

export interface Question {
  id: number
  content: string
  contentVi: string
  dimension: Dimension
  /** 'first' = the first letter of the dimension (E, S, T, J)
   *  'second' = the second letter (I, N, F, P) */
  direction: 'first' | 'second'
  active: boolean
}

export interface DimensionScore {
  dimension: Dimension
  firstLetter: string   // E, S, T, J
  secondLetter: string  // I, N, F, P
  firstScore: number
  secondScore: number
  winner: string
  strength: number  	// 0–100 (how dominant the winner is)
}

export interface TestSession {
  id: string
  userId: string | null
  startedAt: string
  completedAt: string | null
  answers: Record<number, number> // questionId → 1-5 Likert
}

export interface MbtiTypeData {
  type: MbtiType
  nickname: string
  emoji: string
  color: string
  summary: string
  detail: string
  strengths: string[]
  weaknesses: string[]
  dos: string[]
  donts: string[]
  careers: string[]
  relationships: string
  famousExamples: string[]
  compatibleTypes: MbtiType[]
}

export interface MbtiResult {
  id: string
  sessionId: string
  type: MbtiType
  scoresByDimension: DimensionScore[]
  summary: string
  detail: string
  strengths: string[]
  weaknesses: string[]
  dos: string[]
  donts: string[]
  careers: string[]
  relationships: string
  famousExamples: string[]
  compatibleTypes: MbtiType[]
  completedAt: string
}
