import type { Dimension, DimensionScore, MbtiType, Question } from '~/types'

const DIMENSION_LETTERS: Record<Dimension, [string, string]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
}

/**
* Calculates dimension scores from user answers.
*
* Scale: 1 = Strongly Disagree, 5 = Strongly Agree
* direction 'first':  high score → first letter strength  (E, S, T, J)
* direction 'second': high score → second letter strength (I, N, F, P)
*
* Contribution per answer = (answer - 3) for 'first', (3 - answer) for 'second'
* Range per question: -2 to +2
*/
export function calculateDimensionScores(
  questions: Question[],
  answers: Record<number, number>,
): DimensionScore[] {
  const dimensions: Dimension[] = ['EI', 'SN', 'TF', 'JP']

  return dimensions.map((dim) => {
	const [firstLetter, secondLetter] = DIMENSION_LETTERS[dim]
	const dimQuestions = questions.filter((q) => q.dimension === dim && q.active)

	let firstRaw = 0

	for (const q of dimQuestions) {
  	const answer = answers[q.id]
  	if (answer === undefined) continue
  	const contribution =
    	q.direction === 'first' ? answer - 3 : 3 - answer
  	firstRaw += contribution
	}

	const maxRaw = dimQuestions.length * 2 // max contribution per question is 2

	// Normalize to 0-100 range where 50 = dead center
	const normalized = maxRaw > 0 ? (firstRaw / maxRaw) * 50 + 50 : 50
	const clampedFirst = Math.max(0, Math.min(100, normalized))
	const clampedSecond = 100 - clampedFirst

	const winner = clampedFirst >= 50 ? firstLetter : secondLetter
	const strength = Math.abs(clampedFirst - 50) * 2 // 0-100 dominance

	return {
  	dimension: dim,
  	firstLetter,
  	secondLetter,
  	firstScore: Math.round(clampedFirst),
  	secondScore: Math.round(clampedSecond),
  	winner,
  	strength: Math.round(strength),
	}
  })
}

export function deriveType(scores: DimensionScore[]): MbtiType {
  return scores.map((s) => s.winner).join('') as MbtiType
}

export function getStrengthLabel(strength: number): string {
  if (strength >= 75) return 'Very Strong'
  if (strength >= 50) return 'Strong'
  if (strength >= 25) return 'Moderate'
  return 'Slight'
}
