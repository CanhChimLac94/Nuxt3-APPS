import { questions } from '../../data/questions'

export default defineEventHandler(() => {
  return questions.filter((q) => q.active)
})
