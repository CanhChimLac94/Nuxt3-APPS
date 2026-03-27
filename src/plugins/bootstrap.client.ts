export default defineNuxtPlugin(async () => {
  // Load Bootstrap JS only on client-side
  if (import.meta.client) {
	await import('bootstrap/dist/js/bootstrap.bundle.min.js')
  }
})
