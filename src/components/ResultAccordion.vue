<template>
  <div class="card rounded-2xl overflow-hidden" :class="$attrs.class">
	<button
  	type="button"
  	class="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
  	:aria-expanded="isOpen"
  	:aria-controls="panelId"
  	@click="toggle"
	>
  	<div class="flex items-center gap-3">
    	<div class="w-10 h-10 rounded-xl flex items-center justify-center bg-brand-100 dark:bg-brand-900/30">
      	<span class="material-icons text-brand-600 dark:text-brand-400">{{ icon }}</span>
    	</div>
    	<span class="text-lg font-bold text-gray-900 dark:text-white">{{ title }}</span>
  	</div>
  	<span
    	class="material-icons text-gray-400 dark:text-gray-500 transition-transform duration-300"
    	:class="{ 'rotate-180': isOpen }"
  	>
    	expand_more
  	</span>
	</button>

	<Transition
  	enter-active-class="transition-all duration-300 ease-out"
  	enter-from-class="opacity-0 max-h-0"
  	enter-to-class="opacity-100 max-h-[2000px]"
  	leave-active-class="transition-all duration-200 ease-in"
  	leave-from-class="opacity-100 max-h-[2000px]"
  	leave-to-class="opacity-0 max-h-0"
	>
  	<div
    	v-show="isOpen"
    	:id="panelId"
    	role="region"
    	:aria-labelledby="panelId + '-btn'"
    	class="px-6 pb-6"
  	>
    	<div class="border-t border-gray-100 dark:border-gray-800 pt-5">
      	<slot />
    	</div>
  	</div>
	</Transition>
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

defineProps<{
  title: string
  icon: string
}>()

const isOpen = ref(false)
const panelId = useId()

function toggle() {
  isOpen.value = !isOpen.value
}
</script>
