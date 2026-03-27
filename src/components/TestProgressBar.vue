<template>
  <div>
	<div class="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
  	<span>{{ $t('progress.answered', { answered, total }) }}</span>
  	<span class="font-medium text-brand-600 dark:text-brand-400">{{ progress }}%</span>
	</div>
	<div
  	class="w-full h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden"
  	role="progressbar"
  	:aria-valuenow="progress"
  	aria-valuemin="0"
  	aria-valuemax="100"
  	:aria-label="$t('test.progressAria', { progress })"
	>
  	<div
    	class="h-full rounded-full transition-all duration-500 ease-out progress-bar-fill"
    	:style="{ width: progress + '%' }"
  	/>
	</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  progress: number
  answered: number
  total: number
}>()
</script>

<style scoped>
.progress-bar-fill {
  background: linear-gradient(90deg, #2f4ff5, #7c3aed);
}
</style>
