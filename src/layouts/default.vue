<template>
  <div class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
	<AppHeader />
	<main class="flex-1">
  	<slot />
	</main>
	<AppFooter />
  </div>
</template>

<script setup lang="ts">
const { initTheme } = useTheme()
onMounted(() => initTheme())
</script>
