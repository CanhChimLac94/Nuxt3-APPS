import { results } from '@/server/utils/storage'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Result ID is required.' })
  }

  const result = results.get(id)

  if (!result) {
    throw createError({ statusCode: 404, statusMessage: 'Result not found. It may have expired.' })
  }

  return result
})
